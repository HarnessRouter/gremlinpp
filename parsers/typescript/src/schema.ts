import type { ParserRuleContext } from "antlr4ng";
import type { EdgeLabelDefinitionContext, PropertyDefinitionContext, SchemaStatementContext, VertexLabelDefinitionContext } from "./generated/GremlinPPParser.js";
import { literalValue, numberValue, stringValue } from "./literal.js";
import { parseText } from "./parse.js";
import { refusal, type Refusal } from "./refusal.js";

/** The canonical JSON form of a Gremlin++ schema (spec/03-schema.md, spec/schema.json). */
export type DataType = "string" | "integer" | "double" | "boolean" | "datetime" | "json" | "file" | "vector";
/** A semantic index names its dimensions and, optionally, the embedding model; the model string is opaque here. */
export type Index = "fulltext" | { semantic: number; model?: string };

export interface PropertyDef {
  type: DataType;
  /** Required for, and only for, type "vector". */
  dimensions?: number;
  required?: boolean;
  default?: unknown;
  indexes?: Index[];
}

export interface VertexLabel {
  description?: string;
  properties: Record<string, PropertyDef>;
}

export interface EdgeLabel extends VertexLabel {
  /** Each pair is [from vertex label, to vertex label]. */
  connect: [string, string][];
}

export interface Schema {
  gremlinpp: "0.1";
  vertexLabels: Record<string, VertexLabel>;
  edgeLabels: Record<string, EdgeLabel>;
}

export const DATA_TYPES: readonly DataType[] = ["string", "integer", "double", "boolean", "datetime", "json", "file", "vector"];
export const RESERVED_KEYS: readonly string[] = ["id", "label"];

const ISO_DATETIME = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2})(\.\d+)?)?(Z|[+-](\d{2}):?(\d{2}))?)?$/;
const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

/**
 * An ISO 8601 date or date-time naming a real moment: a day its month has, a time of day (24:00 only as the end of a
 * day) and an offset under 24 hours. Checked here rather than with Date.parse, which some engines let roll 2024-02-30
 * over to March 1.
 */
function isDatetime(text: string): boolean {
  const m = ISO_DATETIME.exec(text);
  if (!m) return false;
  const [, y, mo, d, h, mi, s, frac, , oh, om] = m;
  const year = Number(y);
  const month = Number(mo);
  const day = Number(d);
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  if (month < 1 || month > 12 || day < 1 || day > (month === 2 && leap ? 29 : DAYS[month - 1])) return false;
  if (h !== undefined) {
    const hour = Number(h);
    const minute = Number(mi);
    const second = s === undefined ? 0 : Number(s);
    if (minute > 59 || second > 59 || hour > 24) return false;
    if (hour === 24 && (minute || second || (frac && /[1-9]/.test(frac)))) return false;
  }
  if (oh !== undefined && (Number(oh) > 23 || Number(om) > 59)) return false;
  return true;
}

/** Whether `key` is one of the object's own keys (so 'constructor' or '__proto__' is not found on every object). */
export function own(obj: object, key: string): boolean {
  return Object.hasOwn(obj, key);
}

/** Set an own key, even '__proto__', which a plain assignment would take as the object's prototype. */
function put<T>(obj: Record<string, T>, key: string, value: T): void {
  Object.defineProperty(obj, key, { value, enumerable: true, writable: true, configurable: true });
}

/** Whether a plain value fits a property's declared type. */
export function valueFits(value: unknown, prop: PropertyDef): boolean {
  switch (prop.type) {
    case "string":
      return typeof value === "string";
    case "integer":
      return typeof value === "number" && Number.isInteger(value);
    case "double":
      return typeof value === "number" && Number.isFinite(value);
    case "boolean":
      return typeof value === "boolean";
    case "datetime":
      return typeof value === "string" && isDatetime(value);
    case "json":
      return value !== undefined;
    case "file":
      // A file property refers to a stored file; how one is written is implementation-defined, so no plain value
      // is a file reference here.
      return false;
    case "vector":
      return Array.isArray(value) && value.length === prop.dimensions && value.every((x) => typeof x === "number" && Number.isFinite(x));
  }
}

export function describeType(prop: PropertyDef): string {
  return prop.type === "vector" ? `vector(${prop.dimensions})` : prop.type;
}

function at(ctx: ParserRuleContext): { line: number; column: number } {
  return { line: ctx.start?.line ?? 1, column: (ctx.start?.column ?? 0) + 1 };
}

/** Compile schema statements (text DDL) into the canonical JSON form, then check it. */
export function compileSchema(text: string): { schema?: Schema; refusals: Refusal[] } {
  const parsed = parseText(text);
  if (parsed.refusals.length) return { refusals: parsed.refusals };
  const schema: Schema = { gremlinpp: "0.1", vertexLabels: {}, edgeLabels: {} };
  const refusals: Refusal[] = [];
  for (const q of parsed.tree.query()) {
    const s = q.schemaStatement();
    if (!s) {
      if (q.emptyQuery()) continue;
      refusals.push(refusal("schema_error", "Only schema statements can define a schema; this is a query.", at(q), "Send queries to the validator, and schema statements here."));
      continue;
    }
    addStatement(schema, s, refusals);
  }
  if (refusals.length) return { refusals };
  const checked = checkSchema(schema);
  return checked.length ? { refusals: checked } : { schema, refusals: [] };
}

function addStatement(schema: Schema, s: SchemaStatementContext, refusals: Refusal[]): void {
  const v = s.vertexLabelDefinition();
  const e = s.edgeLabelDefinition();
  const def = (v ?? e) as VertexLabelDefinitionContext | EdgeLabelDefinitionContext;
  const name = stringValue(def.stringLiteral().getText());
  if (own(schema.vertexLabels, name) || own(schema.edgeLabels, name)) {
    refusals.push(refusal("schema_error", `Label '${name}' is declared more than once.`, at(def), `Declare '${name}' in one statement, with all of its properties.`));
    return;
  }
  const label: VertexLabel = { properties: {} };
  for (const m of def.labelMember()) {
    const d = m.descriptionClause();
    if (d) label.description = stringValue(d.stringLiteral().getText());
    const p = m.propertyDefinition();
    if (p) addProperty(name, label, p, refusals);
  }
  if (e) {
    const edge = label as EdgeLabel;
    edge.connect = e.connectClause().map((c) => [stringValue(c.stringLiteral(0)!.getText()), stringValue(c.stringLiteral(1)!.getText())]);
    put(schema.edgeLabels, name, { ...(edge.description !== undefined ? { description: edge.description } : {}), connect: edge.connect, properties: edge.properties });
  } else {
    put(schema.vertexLabels, name, label);
  }
}

function addProperty(labelName: string, label: VertexLabel, p: PropertyDefinitionContext, refusals: Refusal[]): void {
  const key = stringValue(p.stringLiteral().getText());
  if (own(label.properties, key)) {
    refusals.push(refusal("schema_error", `Property '${key}' is declared twice on '${labelName}'.`, at(p), `Declare '${key}' once and chain its .required(), .default() and .index() after it.`));
    return;
  }
  const dt = p.dataType();
  const type = (dt.K_VECTOR() ? "vector" : dt.getText()) as DataType;
  const prop: PropertyDef = { type };
  if (type === "vector") prop.dimensions = numberValue(dt.integerLiteral()!.getText());
  for (const m of p.propertyModifier()) {
    if (m.K_REQUIRED()) prop.required = true;
    else if (m.K_DEFAULT()) {
      const lit = literalValue(m.genericLiteral());
      if (!lit.ok) {
        refusals.push(refusal("schema_error", `The default of '${labelName}.${key}' is not a plain value.`, at(m), "A default is a string, number, boolean, null, datetime('...') or a list of those."));
        continue;
      }
      prop.default = lit.value;
    } else if (m.K_INDEX()) {
      const k = m.indexKind()!;
      let idx: Index = "fulltext";
      if (!k.K_FULLTEXT()) {
        idx = { semantic: numberValue(k.integerLiteral()!.getText()) };
        const model = k.stringLiteral();
        if (model) idx.model = stringValue(model.getText());
      }
      (prop.indexes ??= []).push(idx);
    }
  }
  put(label.properties, key, prop);
}

/** Check a schema in its canonical JSON form; every problem is a schema_error naming its path. */
export function checkSchema(input: unknown): Refusal[] {
  const out: Refusal[] = [];
  const bad = (path: string, msg: string, hint?: string) => out.push(refusal("schema_error", `${path}: ${msg}`, undefined, hint));
  if (!isObj(input)) {
    bad("schema", "is not an object");
    return out;
  }
  if (input.gremlinpp !== undefined && input.gremlinpp !== "0.1") bad("gremlinpp", `version ${JSON.stringify(input.gremlinpp)} is not one this validator knows`, 'Use "0.1".');
  const vl = input.vertexLabels ?? {};
  const el = input.edgeLabels ?? {};
  if (!isObj(vl)) bad("vertexLabels", "is not an object");
  if (!isObj(el)) bad("edgeLabels", "is not an object");
  if (!isObj(vl) || !isObj(el)) return out;
  for (const name of Object.keys(vl)) if (own(el, name)) bad(`edgeLabels.${name}`, "is also a vertex label", "A label names either vertices or edges, not both.");
  for (const [kind, labels] of [["vertexLabels", vl], ["edgeLabels", el]] as const) {
    for (const [name, def] of Object.entries(labels)) {
      const path = `${kind}.${name}`;
      if (!name) bad(path, "a label name is empty");
      if (!isObj(def)) {
        bad(path, "is not an object");
        continue;
      }
      if (def.description !== undefined && typeof def.description !== "string") bad(`${path}.description`, "is not a string");
      const props = def.properties ?? {};
      if (!isObj(props)) bad(`${path}.properties`, "is not an object");
      else for (const [key, p] of Object.entries(props)) checkProperty(`${path}.properties.${key}`, key, p, bad);
      if (kind === "edgeLabels") {
        const c = def.connect;
        if (!Array.isArray(c) || c.length === 0) {
          bad(`${path}.connect`, "an edge label must connect at least one pair of vertex labels", `Add .connect('from', 'to') to '${name}'.`);
          continue;
        }
        c.forEach((pair, i) => {
          if (!Array.isArray(pair) || pair.length !== 2 || pair.some((x) => typeof x !== "string")) {
            bad(`${path}.connect[${i}]`, "is not a [from, to] pair of label names");
            return;
          }
          for (const end of pair as string[]) if (!own(vl, end)) bad(`${path}.connect[${i}]`, `'${end}' is not a declared vertex label`, `Declare schema.vertexLabel('${end}') or connect a declared one.`);
        });
      }
    }
  }
  return out;
}

function checkProperty(path: string, key: string, p: unknown, bad: (path: string, msg: string, hint?: string) => void): void {
  if (RESERVED_KEYS.includes(key)) bad(path, `'${key}' is reserved for the element's own ${key}`, "Pick another property name.");
  if (!isObj(p)) {
    bad(path, "is not an object");
    return;
  }
  if (!DATA_TYPES.includes(p.type as DataType)) {
    bad(`${path}.type`, `${JSON.stringify(p.type)} is not a type`, `Use one of: ${DATA_TYPES.join(", ")}.`);
    return;
  }
  const prop = p as unknown as PropertyDef;
  if (prop.type === "vector") {
    if (!Number.isInteger(prop.dimensions) || (prop.dimensions as number) < 1) bad(`${path}.dimensions`, "a vector needs a positive whole number of dimensions", "Write vector(n), for example vector(768).");
  } else if (prop.dimensions !== undefined) bad(`${path}.dimensions`, "only a vector has dimensions");
  if (prop.required !== undefined && typeof prop.required !== "boolean") bad(`${path}.required`, "is not true or false");
  if (prop.default !== undefined && prop.type === "file") bad(`${path}.default`, "a file property cannot have a default");
  else if (prop.default !== undefined && !valueFits(prop.default, prop)) bad(`${path}.default`, `${JSON.stringify(prop.default)} is not ${/^[aeiou]/i.test(describeType(prop)) ? "an" : "a"} ${describeType(prop)}`);
  if (prop.indexes !== undefined) {
    if (!Array.isArray(prop.indexes)) {
      bad(`${path}.indexes`, "is not a list");
      return;
    }
    const seen = new Set<string>();
    prop.indexes.forEach((idx, i) => {
      const ip = `${path}.indexes[${i}]`;
      let tag: string;
      if (idx === "fulltext") tag = "fulltext";
      else if (isObj(idx) && "semantic" in idx && Object.keys(idx).every((k) => k === "semantic" || k === "model")) {
        tag = "semantic";
        if (!Number.isInteger(idx.semantic) || (idx.semantic as number) < 1) bad(ip, "a semantic index needs a positive whole number of dimensions", "Write .index(semantic, n), for example .index(semantic, 768).");
        if (idx.model !== undefined && (typeof idx.model !== "string" || !idx.model)) bad(`${ip}.model`, "is not a model name", "Name the embedding model as a non-empty string, or leave it out.");
      } else {
        bad(ip, `${JSON.stringify(idx)} is not an index`, 'Use "fulltext" or {"semantic": n, "model": "name"} (model optional).');
        return;
      }
      if (seen.has(tag)) bad(ip, `the ${tag} index is declared twice`);
      seen.add(tag);
      if (prop.type !== "string") bad(ip, `a ${tag} index needs a string property, and this one is ${describeType(prop)}`, prop.type === "vector" ? "A vector property is searched with vectorSearch and needs no index." : undefined);
    });
  }
}

function isObj(x: unknown): x is Record<string, unknown> {
  return typeof x === "object" && x !== null && !Array.isArray(x);
}
