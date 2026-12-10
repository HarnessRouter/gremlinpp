import { ParserRuleContext, TerminalNode, type ParseTree } from "antlr4ng";
import { GremlinPPParser as P, type ChainedTraversalContext } from "./generated/GremlinPPParser.js";
import { literalValue } from "./literal.js";
import { parseText } from "./parse.js";
import { closest, refusal, type Refusal } from "./refusal.js";
import { checkSchema, compileSchema, describeType, own, RESERVED_KEYS, valueFits, type PropertyDef, type Schema } from "./schema.js";

/** What a parameter's value must be, from where it is used. */
export type Expect =
  | { kind: "string" | "string_or_null" | "integer" | "positive_integer" | "boolean" | "datetime" | "map" | "any" }
  | { kind: "vector"; dimensions?: number[] }
  | { kind: "property"; props: PropertyDef[]; list: boolean };

export interface Parameter {
  name: string;
  /** The type its value must have, in words (e.g. "string", "positive integer", "vector(768)"). */
  type: string;
  /** The same as a JSON Schema, ready to be an agent tool's input schema for this parameter. */
  schema: JsonSchema;
  line: number;
  column: number;
}

export interface ValidateOptions {
  /** The graph's schema, in canonical JSON form. Without it only syntax and parameter shapes are checked. */
  schema?: Schema;
  /** Values for the statement's $name parameters. Without it parameters are listed, not checked. */
  bindings?: Record<string, unknown>;
}

export interface ValidateResult {
  ok: boolean;
  refusals: Refusal[];
  /** Every $name the statement uses, once, with the type its value must have. */
  parameters: Parameter[];
}

export type JsonSchema = Record<string, unknown>;

type Kind = "vertex" | "edge" | "unknown";
interface Ctx {
  kind: Kind;
  /** The labels the current element can have; null means any label of its kind. */
  labels: Set<string> | null;
}
const UNKNOWN: Ctx = { kind: "unknown", labels: null };

interface Use {
  name: string;
  expect: Expect;
  line: number;
  column: number;
}

const EXPAND = new Set([
  P.RULE_stringNullableArgumentVarargs,
  P.RULE_stringNullableLiteralVarargs,
  P.RULE_genericArgumentVarargs,
  P.RULE_genericLiteralVarargs,
  P.RULE_genericLiteralExpr,
]);

const BASE_EXPECT: Record<number, Expect["kind"]> = {
  [P.RULE_integerArgument]: "integer",
  [P.RULE_stringArgument]: "string",
  [P.RULE_stringNullableArgument]: "string_or_null",
  [P.RULE_booleanArgument]: "boolean",
  [P.RULE_dateArgument]: "datetime",
  [P.RULE_genericMapArgument]: "map",
  [P.RULE_genericMapNullableArgument]: "map",
  [P.RULE_genericArgument]: "any",
};

/** Steps that keep the element a traverser is on, so the label context stays as it was. */
const KEEPS = new Set([
  "limit", "range", "tail", "skip", "dedup", "order", "by", "as", "where", "filter", "not", "and", "or", "sample",
  "simplePath", "cyclicPath", "barrier", "identity", "sideEffect", "aggregate", "emit", "times", "until", "coin",
  "timeLimit", "hasId", "with", "fail",
]);
const READS_KEYS = new Set(["values", "properties", "valueMap", "elementMap", "propertyMap"]);
/** The text predicates: they compare text, so the property they test must be a string. */
const TEXT_PREDICATES = new Set(["startingWith", "notStartingWith", "endingWith", "notEndingWith", "containing", "notContaining", "regex", "notRegex"]);
/** The T tokens that test a property, by its key or its value, and never an element. */
const PROPERTY_TOKENS = new Set(["key", "value"]);
/** Direction.from is OUT and Direction.to is IN. */
const DIRECTIONS: Record<string, "out" | "in" | "both"> = { out: "out", in: "in", both: "both", from: "out", to: "in" };

/** "a string", "an integer": the word with its article. */
export function article(word: string): string {
  return /^[aeiou]/i.test(word) ? `an ${word}` : `a ${word}`;
}

function at(ctx: ParserRuleContext): { line: number; column: number } {
  return { line: ctx.start?.line ?? 1, column: (ctx.start?.column ?? 0) + 1 };
}

function rules(node: ParseTree): ParserRuleContext[] {
  return node instanceof ParserRuleContext ? (node.children.filter((c) => c instanceof ParserRuleContext) as ParserRuleContext[]) : [];
}

function stepName(method: ParserRuleContext): string {
  const t = method.children.find((c) => c instanceof TerminalNode);
  return t ? t.getText() : "";
}

/** The arguments of a step: its rule children, with vararg lists spread out. */
function argsOf(method: ParserRuleContext): ParserRuleContext[] {
  const out: ParserRuleContext[] = [];
  const add = (c: ParserRuleContext) => {
    if (EXPAND.has(c.ruleIndex)) rules(c).forEach(add);
    else out.push(c);
  };
  rules(method).forEach(add);
  return out;
}

/** The variable (a $name) an argument consists of, if it is one. */
function variableOf(arg: ParserRuleContext | undefined): ParserRuleContext | undefined {
  let c: ParserRuleContext | undefined = arg;
  while (c) {
    if (c.ruleIndex === P.RULE_variable) return c;
    const kids = rules(c);
    if (kids.length !== 1) return undefined;
    c = kids[0];
  }
  return undefined;
}

function nestedOf(arg: ParserRuleContext | undefined): ParserRuleContext | undefined {
  let c: ParserRuleContext | undefined = arg;
  while (c) {
    if (c.ruleIndex === P.RULE_nestedTraversal) return c;
    const kids = rules(c);
    if (kids.length !== 1) return undefined;
    c = kids[0];
  }
  return undefined;
}

function strOf(arg: ParserRuleContext | undefined): string | undefined {
  const v = literalValue(arg ?? null);
  return v.ok && typeof v.value === "string" ? v.value : undefined;
}

function chainSteps(chain: ChainedTraversalContext | null): ParserRuleContext[] {
  const out: ParserRuleContext[] = [];
  let c = chain;
  while (c) {
    const m = c.traversalMethod();
    out.unshift(rules(m)[0]);
    c = c.chainedTraversal();
  }
  return out;
}

/** The name of a predicate, from its rule: traversalPredicate_within is "within". */
function predicateName(leaf: ParserRuleContext): string {
  return P.ruleNames[leaf.ruleIndex].replace(/^traversalPredicate_/, "");
}

/** The predicates a P is made of, with and(), or(), negate() and not() taken apart. */
function predicateLeaves(p: ParserRuleContext): ParserRuleContext[] {
  const kids = rules(p);
  if (kids.length === 1 && kids[0].ruleIndex !== P.RULE_traversalPredicate) {
    const leaf = kids[0];
    return leaf.ruleIndex === P.RULE_traversalPredicate_not ? rules(leaf).flatMap(predicateLeaves) : [leaf];
  }
  return kids.filter((k) => k.ruleIndex === P.RULE_traversalPredicate).flatMap(predicateLeaves);
}

/** The labels a label predicate keeps, when it is one within() or eq() of literal names; otherwise undefined. */
function labelNamesOf(p: ParserRuleContext): string[] | undefined {
  const kids = rules(p);
  if (kids.length !== 1 || kids[0].ruleIndex === P.RULE_traversalPredicate) return undefined;
  const name = predicateName(kids[0]);
  if (name !== "within" && name !== "eq") return undefined;
  const names = argsOf(kids[0]).map(strOf);
  return names.length && names.every((n) => n !== undefined) ? (names as string[]) : undefined;
}

function allVariables(node: ParseTree, out: ParserRuleContext[] = []): ParserRuleContext[] {
  if (node instanceof ParserRuleContext) {
    if (node.ruleIndex === P.RULE_variable) out.push(node);
    for (const c of node.children) allVariables(c, out);
  }
  return out;
}

class Checker {
  readonly uses = new Map<ParserRuleContext, Use>();

  constructor(readonly schema: Schema | undefined, readonly out: Refusal[], root: ParseTree) {
    for (const v of allVariables(root)) {
      const parent = v.parent as ParserRuleContext | null;
      const base = parent?.ruleIndex === P.RULE_vectorArgument ? "vector" : (BASE_EXPECT[parent?.ruleIndex ?? -1] ?? "any");
      this.uses.set(v, { name: v.getText().slice(1), expect: { kind: base } as Expect, ...at(v) });
    }
  }

  private refine(v: ParserRuleContext | undefined, expect: Expect): void {
    const u = v && this.uses.get(v);
    if (u) u.expect = expect;
  }

  private labelsOf(kind: Kind): string[] {
    if (!this.schema) return [];
    if (kind === "vertex") return Object.keys(this.schema.vertexLabels);
    if (kind === "edge") return Object.keys(this.schema.edgeLabels);
    return [...Object.keys(this.schema.vertexLabels), ...Object.keys(this.schema.edgeLabels)];
  }

  private propsOf(label: string): Record<string, PropertyDef> {
    return this.schema?.vertexLabels[label]?.properties ?? this.schema?.edgeLabels[label]?.properties ?? {};
  }

  /** Check a label name; true when it is declared (or there is no schema to check against). */
  checkLabel(kind: Kind, name: string, node: ParserRuleContext): boolean {
    if (!this.schema) return true;
    const names = this.labelsOf(kind);
    if (names.includes(name)) return true;
    const near = closest(name, names);
    const what = kind === "unknown" ? "label" : `${kind} label`;
    this.out.push(refusal("unknown_label", `'${name}' is not a declared ${what}.`, at(node),
      near ? `Did you mean '${near}'?` : names.length ? `Declared ${what}s: ${names.join(", ")}.` : "The schema declares none yet."));
    return false;
  }

  /** The declarations of a property key on the labels in context; undefined when unchecked, [] after a refusal. */
  checkKey(ctx: Ctx, key: string, node: ParserRuleContext): PropertyDef[] | undefined {
    if (!this.schema || ctx.kind === "unknown" || RESERVED_KEYS.includes(key)) return undefined;
    const labels = ctx.labels ? [...ctx.labels] : this.labelsOf(ctx.kind);
    const found = labels.filter((l) => own(this.propsOf(l), key)).map((l) => this.propsOf(l)[key]);
    if (found.length) return found;
    const keys = [...new Set(labels.flatMap((l) => Object.keys(this.propsOf(l))))];
    const near = closest(key, keys);
    const where = ctx.labels ? labels.map((l) => `'${l}'`).join(" or ") : `any ${ctx.kind} label`;
    this.out.push(refusal("unknown_property", `'${key}' is not a property of ${where}.`, at(node),
      near ? `Did you mean '${near}'?` : keys.length ? `Its properties: ${keys.join(", ")}.` : "It declares no properties."));
    return [];
  }

  private checkValue(props: PropertyDef[] | undefined, arg: ParserRuleContext | undefined, key: string, list = false): void {
    if (!props?.length || !arg) return;
    const v = variableOf(arg);
    if (v) {
      this.refine(v, { kind: "property", props, list });
      return;
    }
    const lit = literalValue(arg);
    if (lit.ok) this.checkLiteral(props, lit.value, arg, key);
  }

  private checkLiteral(props: PropertyDef[], value: unknown, node: ParserRuleContext, key: string): void {
    if (value === null || props.some((p) => valueFits(value, p))) return;
    this.out.push(refusal("type_mismatch", `${JSON.stringify(value)} is not ${article(props.map(describeType).join(" or "))}, the type of '${key}'.`, at(node),
      `Give '${key}' ${article(describeType(props[0]))} value.`));
  }

  /** Check a predicate on a property: each value it compares with fits the property's type, and a text predicate tests a string. */
  private checkPredicate(props: PropertyDef[] | undefined, pred: ParserRuleContext, key: string): void {
    for (const leaf of predicateLeaves(pred)) {
      const name = predicateName(leaf);
      if (TEXT_PREDICATES.has(name)) {
        // Its argument is text whatever the property is, so a parameter here stays a string.
        if (props?.length && !props.some((p) => p.type === "string")) {
          this.out.push(refusal("type_mismatch", `${name}() compares text, and '${key}' is ${article(props.map(describeType).join(" or "))}.`, at(leaf),
            `Compare '${key}' with eq(), gt(), between() or within(), or use ${name}() on a string property.`));
        }
        continue;
      }
      if (name === "typeOf") continue;
      for (const v of allVariables(leaf)) this.refine(v, { kind: "property", props: props ?? [], list: true });
      if (!props?.length) continue;
      for (const a of argsOf(leaf)) {
        const lit = variableOf(a) ? undefined : literalValue(a);
        if (!lit?.ok) continue;
        // within(['a', 'b']) takes its values from one list.
        const values = Array.isArray(lit.value) && (name === "within" || name === "without") ? lit.value : [lit.value];
        for (const value of values) this.checkLiteral(props, value, a, key);
      }
    }
  }

  private narrow(ctx: Ctx, names: string[], node: ParserRuleContext): Ctx {
    const kind: Kind = ctx.kind !== "unknown" ? ctx.kind
      : this.schema && names.every((n) => own(this.schema!.vertexLabels, n)) ? "vertex"
      : this.schema && names.every((n) => own(this.schema!.edgeLabels, n)) ? "edge" : "unknown";
    const known = names.filter((n) => this.checkLabel(kind, n, node));
    if (kind === "unknown" || !known.length) return { kind, labels: null };
    const inter = ctx.labels ? known.filter((n) => ctx.labels!.has(n)) : known;
    return { kind, labels: new Set(inter.length ? inter : known) };
  }

  /** The vertex labels an edge step can reach: `side` is the end the traverser arrives at. */
  private endpoints(edges: Set<string> | null, from: Set<string> | null, dir: "out" | "in" | "both"): Set<string> | null {
    if (!this.schema) return null;
    const out = new Set<string>();
    for (const e of edges ?? Object.keys(this.schema.edgeLabels)) {
      for (const [f, t] of this.schema.edgeLabels[e]?.connect ?? []) {
        if ((dir === "out" || dir === "both") && (!from || from.has(f))) out.add(t);
        if ((dir === "in" || dir === "both") && (!from || from.has(t))) out.add(f);
      }
    }
    return out;
  }

  private edgeLabelsArg(args: ParserRuleContext[]): Set<string> | null {
    const names = args.map(strOf);
    if (!names.length || names.some((n) => n === undefined)) return null;
    const known = (names as string[]).filter((n, i) => this.checkLabel("edge", n, args[i]));
    return known.length ? new Set(known) : null;
  }

  private hop(ctx: Ctx, dir: "out" | "in" | "both", args: ParserRuleContext[], node: ParserRuleContext, toEdge: boolean): Ctx {
    const edges = this.edgeLabelsArg(args);
    if (ctx.kind !== "vertex" || !this.schema) return toEdge ? { kind: "edge", labels: edges } : { kind: "vertex", labels: null };
    const usable = new Set<string>();
    for (const e of edges ?? Object.keys(this.schema.edgeLabels)) {
      for (const [f, t] of this.schema.edgeLabels[e]?.connect ?? []) {
        if (((dir !== "in") && (!ctx.labels || ctx.labels.has(f))) || ((dir !== "out") && (!ctx.labels || ctx.labels.has(t)))) usable.add(e);
      }
    }
    if (edges && ctx.labels && !usable.size) {
      const words = { out: "goes out of", in: "comes into", both: "touches" }[dir];
      this.out.push(refusal("invalid_connection", `No ${[...edges].map((e) => `'${e}'`).join(" or ")} edge ${words} ${[...ctx.labels].map((l) => `'${l}'`).join(" or ")}.`, at(node),
        `The schema connects ${[...edges].map((e) => `'${e}' ${this.schema!.edgeLabels[e].connect.map(([f, t]) => `${f} -> ${t}`).join(", ")}`).join("; ")}.`));
      return toEdge ? { kind: "edge", labels: edges } : { kind: "vertex", labels: null };
    }
    if (toEdge) return { kind: "edge", labels: edges ?? (ctx.labels ? usable : null) };
    return { kind: "vertex", labels: ctx.labels || edges ? this.endpoints(edges, ctx.labels, dir) : null };
  }

  private search(name: string, ctx: Ctx, args: ParserRuleContext[], node: ParserRuleContext): void {
    const key = strOf(args[0]);
    const kArg = args[2];
    if (kArg) {
      const v = variableOf(kArg);
      if (v) this.refine(v, { kind: "positive_integer" });
      else {
        const k = literalValue(kArg);
        if (k.ok && (typeof k.value !== "number" || !Number.isInteger(k.value) || k.value < 1)) {
          this.out.push(refusal("type_mismatch", `${name}'s k must be a positive whole number, not ${JSON.stringify(k.value)}.`, at(kArg), "Ask for at least 1 result."));
        }
      }
    }
    let props: PropertyDef[] | undefined;
    if (key !== undefined) props = this.checkKey(ctx, key, args[0]);
    if (name === "vectorSearch") {
      const dims = props?.filter((p) => p.type === "vector").map((p) => p.dimensions as number);
      if (props?.length && !dims?.length) {
        this.out.push(refusal("type_mismatch", `vectorSearch needs a vector property, and '${key}' is ${props.map(describeType).join(" or ")}.`, at(args[0]),
          props.some((p) => p.indexes?.some((i) => typeof i === "object")) ? `'${key}' has a semantic index: use semanticSearch('${key}', text, k).` : "Search a property declared vector(n)."));
      }
      const v = variableOf(args[1]);
      if (v) this.refine(v, { kind: "vector", dimensions: dims?.length ? dims : undefined });
      else {
        const lit = literalValue(args[1]);
        if (lit.ok && Array.isArray(lit.value)) {
          if (!lit.value.length) this.out.push(refusal("type_mismatch", "vectorSearch was given an empty vector.", at(args[1]), "Pass the query vector's numbers."));
          else if (dims?.length && !dims.includes(lit.value.length)) {
            this.out.push(refusal("type_mismatch", `The vector has ${lit.value.length} numbers; '${key}' is ${dims.map((d) => `vector(${d})`).join(" or ")}.`, at(args[1]), `Pass ${dims[0]} numbers.`));
          }
        }
      }
      return;
    }
    if (!props?.length) return;
    const want = name === "textSearch" ? "fulltext" : "semantic";
    const has = props.some((p) => p.indexes?.some((i) => (want === "fulltext" ? i === "fulltext" : typeof i === "object")));
    if (!has) {
      this.out.push(refusal("not_indexed", `${name} needs a ${want} index on '${key}', and the schema declares none.`, at(args[0]),
        want === "fulltext" ? `Declare .property('${key}', string).index(fulltext).` : `Declare .property('${key}', string).index(semantic, <dimensions>).`));
    }
  }

  /** Walk one chain of steps from a starting context; returns the context after the last step. */
  walk(steps: ParserRuleContext[], start: Ctx): Ctx {
    let ctx = start;
    let edge: { label?: string; from?: Set<string> | null; to?: Set<string> | null; base: Ctx; node: ParserRuleContext } | undefined;
    let write: { label: string; kind: Kind; keys: Set<string> | null; node: ParserRuleContext } | undefined;
    const closeEdge = () => {
      if (edge && this.schema && edge.label && own(this.schema.edgeLabels, edge.label)) {
        const from = edge.from === undefined ? (edge.base.kind === "vertex" ? edge.base.labels : null) : edge.from;
        const to = edge.to === undefined ? null : edge.to;
        const pairs = this.schema.edgeLabels[edge.label].connect;
        if (from && to && from.size && to.size && ![...from].some((f) => [...to].some((t) => pairs.some(([a, b]) => a === f && b === t)))) {
          this.out.push(refusal("invalid_connection", `'${edge.label}' does not connect ${[...from].join(" or ")} to ${[...to].join(" or ")}.`, at(edge.node),
            `'${edge.label}' connects ${pairs.map(([a, b]) => `${a} -> ${b}`).join(", ")}.`));
        }
      }
      edge = undefined;
    };
    const closeWrite = () => {
      if (write && write.keys && this.schema) {
        const props = this.propsOf(write.label);
        const missing = Object.entries(props).filter(([k, p]) => p.required && p.default === undefined && !write!.keys!.has(k)).map(([k]) => k);
        if (missing.length) {
          this.out.push(refusal("missing_property", `A new '${write.label}' needs ${missing.map((m) => `'${m}'`).join(", ")}, which the schema requires.`, at(write.node),
            `Add ${missing.map((m) => `.property('${m}', <${describeType(props[m])}>)`).join("")}.`));
        }
      }
      write = undefined;
    };
    for (const step of steps) {
      const name = stepName(step);
      const args = argsOf(step);
      if (edge && name !== "from" && name !== "to" && name !== "property") closeEdge();
      if (write && name !== "property" && name !== "from" && name !== "to") closeWrite();
      // Every nested traversal is checked from the element the traverser is on.
      if (name !== "from" && name !== "to") for (const a of args) {
        const n = nestedOf(a);
        if (n) this.walkNested(n, ctx);
      }
      switch (name) {
        case "V":
          ctx = { kind: "vertex", labels: null };
          break;
        case "E":
          ctx = { kind: "edge", labels: null };
          break;
        case "addV":
        case "addE": {
          const kind: Kind = name === "addV" ? "vertex" : "edge";
          const label = strOf(args[0]);
          const base = ctx;
          if (!args.length && this.schema) {
            this.out.push(refusal("unknown_label", "addV() needs a label: every element of a schemaful graph has a declared label.", at(step), `Write addV('${this.labelsOf("vertex")[0] ?? "label"}').`));
          }
          const ok = label !== undefined && this.checkLabel(kind, label, args[0]);
          ctx = { kind, labels: ok ? new Set([label!]) : null };
          if (ok) write = { label: label!, kind, keys: new Set(), node: step };
          if (name === "addE") edge = { label: ok ? label : undefined, base, node: step };
          break;
        }
        case "from":
        case "to": {
          const first = args[0];
          if (name === "to" && first?.ruleIndex === P.RULE_traversalDirection) {
            const d = DIRECTIONS[first.getText().replace(/^Direction\./, "").toLowerCase()];
            ctx = this.hop(ctx, d, args.slice(1), step, false);
            break;
          }
          if (!edge) {
            const n = nestedOf(first);
            if (n) this.walkNested(n, ctx);
            break;
          }
          const n = nestedOf(first);
          const end = n ? this.walkNested(n, edge.base) : UNKNOWN;
          const labels = end.kind === "vertex" ? end.labels : null;
          if (name === "from") edge.from = labels;
          else edge.to = labels;
          break;
        }
        case "hasLabel": {
          const names = args[0]?.ruleIndex === P.RULE_traversalPredicate ? labelNamesOf(args[0]) : args.map(strOf);
          if (names?.length && names.every((n) => n !== undefined)) ctx = this.narrow(ctx, names as string[], step);
          break;
        }
        case "has": {
          if (args[0]?.ruleIndex === P.RULE_traversalT) {
            const token = args[0].getText().replace(/^T\./, "");
            if (token === "label") {
              const val = args[1];
              const label = strOf(val);
              const names = val?.ruleIndex === P.RULE_traversalPredicate ? labelNamesOf(val) : label !== undefined ? [label] : undefined;
              if (names) ctx = this.narrow(ctx, names, step);
            } else if (PROPERTY_TOKENS.has(token) && ctx.kind !== "unknown") {
              this.out.push(refusal("type_mismatch", `has(${token}, ...) tests a property's ${token}, and the traverser is on ${article(ctx.kind)}.`, at(args[0]),
                `To filter ${ctx.kind === "vertex" ? "vertices" : "edges"} by a property, use has('<key>', <value>). To filter their properties, step to them first: properties().has(${token}, ...).`));
            }
            break;
          }
          let rest = args;
          if (args.length === 3) {
            const label = strOf(args[0]);
            if (label !== undefined) ctx = this.narrow(ctx, [label], step);
            rest = args.slice(1);
          }
          const key = strOf(rest[0]);
          if (key === undefined) break;
          const props = this.checkKey(ctx, key, rest[0]);
          const val = rest[1];
          if (val?.ruleIndex === P.RULE_traversalPredicate) this.checkPredicate(props, val, key);
          else this.checkValue(props, val, key);
          break;
        }
        case "hasNot":
        case "hasKey": {
          for (const a of args) {
            const key = strOf(a);
            if (key !== undefined) this.checkKey(ctx, key, a);
          }
          break;
        }
        case "property": {
          let rest = args;
          if (rest[0]?.ruleIndex === P.RULE_traversalCardinality) rest = rest.slice(1);
          const key = strOf(rest[0]);
          if (key === undefined) {
            if (write) write.keys = null;
            break;
          }
          if (write) write.keys?.add(key);
          this.checkValue(this.checkKey(ctx, key, rest[0]), rest[1], key);
          break;
        }
        case "textSearch":
        case "vectorSearch":
        case "semanticSearch":
          this.search(name, ctx, args, step);
          break;
        case "file": {
          const key = strOf(args[0]);
          const props = key !== undefined ? this.checkKey(ctx, key, args[0]) : undefined;
          if (props?.length && !props.some((p) => p.type === "file")) {
            this.out.push(refusal("type_mismatch", `file() reads a file property, and '${key}' is ${props.map(describeType).join(" or ")}.`, at(args[0]), "Use values() for other properties."));
          }
          ctx = UNKNOWN;
          break;
        }
        case "out":
        case "in":
        case "both":
          ctx = this.hop(ctx, name, args, step, false);
          break;
        case "outE":
        case "inE":
        case "bothE":
          ctx = this.hop(ctx, name.slice(0, -1) as "out" | "in" | "both", args, step, true);
          break;
        case "inV":
        case "outV":
        case "otherV":
        case "bothV": {
          if (ctx.kind !== "edge") {
            ctx = { kind: "vertex", labels: null };
            break;
          }
          const dir = name === "inV" ? "out" : name === "outV" ? "in" : "both";
          ctx = { kind: "vertex", labels: ctx.labels ? this.endpoints(ctx.labels, null, dir) : null };
          break;
        }
        default:
          if (READS_KEYS.has(name)) {
            for (const a of args) {
              const key = strOf(a);
              if (key !== undefined) this.checkKey(ctx, key, a);
            }
            ctx = UNKNOWN;
          } else if (!KEEPS.has(name) && name !== "score" && name !== "drop") ctx = UNKNOWN;
      }
    }
    closeEdge();
    closeWrite();
    return ctx;
  }

  walkNested(nested: ParserRuleContext, start: Ctx): Ctx {
    const chain = rules(nested).find((c) => c.ruleIndex === P.RULE_chainedTraversal) as ChainedTraversalContext | undefined;
    return chain ? this.walk(chainSteps(chain), start) : start;
  }
}

function describeExpect(e: Expect): string {
  switch (e.kind) {
    case "string_or_null":
      return "string or null";
    case "positive_integer":
      return "positive integer";
    case "vector":
      return e.dimensions?.length ? e.dimensions.map((d) => `vector(${d})`).join(" or ") : "vector";
    case "property": {
      const t = [...new Set(e.props.map(describeType))].join(" or ") || "any";
      return e.list ? `${t} (or a list of them)` : t;
    }
    default:
      return e.kind;
  }
}

function propSchema(p: PropertyDef): JsonSchema {
  switch (p.type) {
    case "string":
      return { type: "string" };
    case "integer":
      return { type: "integer" };
    case "double":
      return { type: "number" };
    case "boolean":
      return { type: "boolean" };
    case "datetime":
      return { type: "string", format: "date-time" };
    case "vector":
      return { type: "array", items: { type: "number" }, minItems: p.dimensions, maxItems: p.dimensions };
    default:
      return {};
  }
}

function anyOf(list: JsonSchema[]): JsonSchema {
  const seen = new Map<string, JsonSchema>();
  for (const s of list) seen.set(JSON.stringify(s, Object.keys(s).sort()), s);
  const unique = [...seen.values()];
  if (unique.some((s) => !Object.keys(s).length)) return {};
  return unique.length === 1 ? unique[0] : { anyOf: unique };
}

/** An expectation as a JSON Schema. */
export function expectSchema(e: Expect): JsonSchema {
  switch (e.kind) {
    case "string":
      return { type: "string" };
    case "string_or_null":
      return { type: ["string", "null"] };
    case "integer":
      return { type: "integer" };
    case "positive_integer":
      return { type: "integer", minimum: 1 };
    case "boolean":
      return { type: "boolean" };
    case "datetime":
      return { type: "string", format: "date-time" };
    case "map":
      return { type: "object" };
    case "any":
      return {};
    case "vector":
      if (!e.dimensions?.length) return { type: "array", items: { type: "number" }, minItems: 1 };
      return anyOf(e.dimensions.map((d) => ({ type: "array", items: { type: "number" }, minItems: d, maxItems: d })));
    case "property": {
      const one = e.props.length ? anyOf(e.props.map(propSchema)) : {};
      if (!e.list || !Object.keys(one).length) return one;
      return { anyOf: [one, { type: "array", items: one }] };
    }
  }
}

function fits(value: unknown, e: Expect): boolean {
  switch (e.kind) {
    case "string":
      return typeof value === "string";
    case "string_or_null":
      return typeof value === "string" || value === null;
    case "integer":
      return typeof value === "number" && Number.isInteger(value);
    case "positive_integer":
      return typeof value === "number" && Number.isInteger(value) && value >= 1;
    case "boolean":
      return typeof value === "boolean";
    case "datetime":
      return valueFits(value, { type: "datetime" });
    case "map":
      return typeof value === "object" && value !== null && !Array.isArray(value);
    case "any":
      return value !== undefined;
    case "vector":
      return Array.isArray(value) && value.length > 0 && value.every((x) => typeof x === "number" && Number.isFinite(x)) &&
        (!e.dimensions?.length || e.dimensions.includes(value.length));
    case "property":
      if (!e.props.length) return value !== undefined;
      if (e.props.some((p) => valueFits(value, p))) return true;
      return e.list && Array.isArray(value) && value.every((x) => e.props.some((p) => valueFits(x, p)));
  }
}

/**
 * Validate one Gremlin++ statement: its syntax, its parameters and, given a schema, its labels, properties, value types,
 * search indexes and edge connections. A schema statement is checked as schema.
 */
export function validate(text: string, options: ValidateOptions = {}): ValidateResult {
  const parsed = parseText(text);
  if (parsed.refusals.length) return { ok: false, refusals: parsed.refusals, parameters: [] };
  const queries = parsed.tree.query().filter((q) => !q.emptyQuery());
  if (queries.length !== 1) {
    const r = refusal("syntax_error", queries.length ? `This text holds ${queries.length} statements; a request carries one.` : "There is no statement here.",
      queries[1] ? at(queries[1]) : undefined, queries.length ? "Send each statement as its own request." : undefined);
    return { ok: false, refusals: [r], parameters: [] };
  }
  const q = queries[0];
  if (q.schemaStatement()) {
    const { refusals } = compileSchema(text);
    return { ok: !refusals.length, refusals, parameters: [] };
  }
  const refusals: Refusal[] = [];
  if (options.schema) refusals.push(...checkSchema(options.schema));
  // A canonical schema may leave out vertexLabels or edgeLabels; the checker reads both.
  const schema = refusals.length || !options.schema ? undefined
    : { ...options.schema, vertexLabels: options.schema.vertexLabels ?? {}, edgeLabels: options.schema.edgeLabels ?? {} };
  const checker = new Checker(schema, refusals, q);
  let node: typeof q | null = q;
  while (node && !node.rootTraversal() && node.query()) node = node.query();
  const root = node?.rootTraversal();
  if (root) {
    const spawn = rules(root.traversalSourceSpawnMethod())[0];
    checker.walk([spawn, ...chainSteps(root.chainedTraversal())], UNKNOWN);
  }
  const byName = new Map<string, Use[]>();
  for (const u of checker.uses.values()) byName.set(u.name, [...(byName.get(u.name) ?? []), u]);
  const parameters: Parameter[] = [];
  for (const [name, uses] of byName) {
    const first = uses.sort((a, b) => a.line - b.line || a.column - b.column)[0];
    const schemas = new Map(uses.map((u) => [JSON.stringify(expectSchema(u.expect)), expectSchema(u.expect)]));
    const schema = schemas.size === 1 ? [...schemas.values()][0] : { allOf: [...schemas.values()] };
    parameters.push({ name, type: [...new Set(uses.map((u) => describeExpect(u.expect)))].join(" and "), schema, line: first.line, column: first.column });
    if (!options.bindings) continue;
    if (!own(options.bindings, name)) {
      refusals.push(refusal("unbound_parameter", `$${name} has no value in the bindings.`, first, `Add "${name}" to the bindings: ${article(describeExpect(first.expect))}.`));
      continue;
    }
    const value = options.bindings[name];
    const bad = uses.find((u) => !fits(value, u.expect));
    if (bad) {
      refusals.push(refusal("type_mismatch", `$${name} is bound to ${JSON.stringify(value)}, which is not ${article(describeExpect(bad.expect))}.`, bad,
        `Bind "${name}" to ${article(describeExpect(bad.expect))}.`));
    }
  }
  return { ok: !refusals.length, refusals, parameters };
}
