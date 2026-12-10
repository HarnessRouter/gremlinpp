// Runs the shared conformance suite (../../conformance) against this package's dist/ build.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { checkSchema, compileSchema, validate } from "../dist/index.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "conformance");

/** Sort anyOf/allOf members so two implementations that list them in another order still compare equal. */
function normalize(x) {
  if (Array.isArray(x)) return x.map(normalize);
  if (x && typeof x === "object") {
    // Object.fromEntries makes own keys, so a key named "__proto__" stays a key.
    return Object.fromEntries(Object.keys(x).sort().map((k) => {
      let v = normalize(x[k]);
      if ((k === "anyOf" || k === "allOf") && Array.isArray(v)) v = [...v].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
      return [k, v];
    }));
  }
  return x;
}

function schemaText(name) {
  return readFileSync(join(ROOT, "schemas", `${name}.gpp`), "utf8");
}

/** The refusal kinds an implementation reports while running a statement (7.3); a validator cannot report these. */
const RUNTIME_KINDS = new Set(["not_found", "conflict", "unsupported", "limit_exceeded"]);

/** The static refusals an expectation names: all a validator can check of a results case. */
function staticKinds(e) {
  return [...new Set((e.refusals ?? []).filter((k) => !RUNTIME_KINDS.has(k)))].sort();
}

/** Statements that would write a graph file's elements, so the validator can check the graph fits its schema. */
function graphStatements(graph) {
  const props = (p) => Object.entries(p ?? {}).map(([k, v]) => `.property(${JSON.stringify(k)}, ${JSON.stringify(v)})`).join("");
  const labelOf = new Map(graph.vertices.map((v) => [v.id, v.label]));
  return [
    ...graph.vertices.map((v) => `g.addV(${JSON.stringify(v.label)})${props(v.properties)}`),
    ...graph.edges.map((e) => `g.V().hasLabel(${JSON.stringify(labelOf.get(e.from))}).addE(${JSON.stringify(e.label)})` +
      `.to(__.V().hasLabel(${JSON.stringify(labelOf.get(e.to))}))${props(e.properties)}`),
  ];
}

for (const file of readdirSync(join(ROOT, "cases")).filter((f) => f.endsWith(".json")).sort()) {
  const suite = JSON.parse(readFileSync(join(ROOT, "cases", file), "utf8"));
  let schema;
  if (suite.schema) {
    const compiled = compileSchema(schemaText(suite.schema));
    assert.deepEqual(compiled.refusals, [], `${file}: schema ${suite.schema} must compile`);
    schema = compiled.schema;
  }
  // A results file names a graph its cases run on. This package does not run statements, so it checks the graph fits
  // the schema, and of each case only the static refusals.
  const runs = suite.graph !== undefined;
  if (runs) {
    test(`${file}: graph ${suite.graph} fits schema ${suite.schema}`, () => {
      const graph = JSON.parse(readFileSync(join(ROOT, "graphs", `${suite.graph}.json`), "utf8"));
      assert.equal(graph.schema, suite.schema);
      const ids = [...graph.vertices, ...graph.edges].map((x) => x.id);
      assert.equal(new Set(ids).size, ids.length, "every id is unique");
      const vertexIds = new Set(graph.vertices.map((v) => v.id));
      for (const e of graph.edges) assert.ok(vertexIds.has(e.from) && vertexIds.has(e.to), `edge ${e.id} joins two vertices of the graph`);
      for (const statement of graphStatements(graph)) {
        assert.deepEqual(validate(statement, { schema }).refusals, [], statement);
      }
    });
  }
  for (const c of suite.cases) {
    test(`${c.id}: ${c.about}`, () => {
      let refusals;
      let compiled;
      let parameters;
      if (c.ddl !== undefined || c.ddlFile !== undefined) {
        compiled = compileSchema(c.ddl ?? schemaText(c.ddlFile));
        refusals = compiled.refusals;
      } else if (c.schemaJson !== undefined) {
        refusals = checkSchema(c.schemaJson);
      } else {
        const r = validate(c.query, { schema, bindings: c.bindings });
        refusals = r.refusals;
        parameters = r.parameters;
      }
      const kinds = [...new Set(refusals.map((r) => r.kind))].sort();
      const e = c.expect;
      if (runs) {
        const choices = (e.anyOf ?? [e]).map(staticKinds);
        assert.ok(choices.some((k) => JSON.stringify(k) === JSON.stringify(kinds)), `refusals: ${JSON.stringify(refusals)}, expected one of ${JSON.stringify(choices)}`);
      } else {
        if (e.ok) assert.deepEqual(kinds, [], `expected no refusal, got ${JSON.stringify(refusals)}`);
        if (e.refusals) assert.deepEqual(kinds, [...new Set(e.refusals)].sort(), `refusals: ${JSON.stringify(refusals)}`);
      }
      if (e.at) assert.deepEqual({ line: refusals[0]?.line, column: refusals[0]?.column }, e.at, `position of ${JSON.stringify(refusals[0])}`);
      if (e.schema) assert.deepEqual(normalize(compiled.schema), normalize(e.schema));
      if (e.parameters) {
        const got = Object.fromEntries((parameters ?? []).map((p) => [p.name, normalize(p.schema)]));
        assert.deepEqual(got, normalize(e.parameters));
      }
      for (const r of refusals) {
        assert.equal(typeof r.message, "string");
        assert.ok(r.message.length > 0, "every refusal has a message");
      }
    });
  }
}
