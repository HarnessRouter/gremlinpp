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

for (const file of readdirSync(join(ROOT, "cases")).filter((f) => f.endsWith(".json")).sort()) {
  const suite = JSON.parse(readFileSync(join(ROOT, "cases", file), "utf8"));
  let schema;
  if (suite.schema) {
    const compiled = compileSchema(schemaText(suite.schema));
    assert.deepEqual(compiled.refusals, [], `${file}: schema ${suite.schema} must compile`);
    schema = compiled.schema;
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
      if (e.ok) assert.deepEqual(kinds, [], `expected no refusal, got ${JSON.stringify(refusals)}`);
      if (e.refusals) assert.deepEqual(kinds, [...new Set(e.refusals)].sort(), `refusals: ${JSON.stringify(refusals)}`);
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
