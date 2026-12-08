# @gremlinpp/parser

The reference parser and validator for [Gremlin++](../../spec/) 0.1, an agent-native graph vector query language.

```sh
npm install @gremlinpp/parser
```

```ts
import { compileSchema, checkSchema, validate } from "@gremlinpp/parser";

// Schema statements -> the canonical JSON form (or refusals).
const { schema, refusals } = compileSchema(`
  schema.vertexLabel('person').property('name', string).required().property('bio', string).index(semantic, 768);
  schema.vertexLabel('document').property('title', string).required().property('content', string).index(fulltext);
  schema.edgeLabel('authored').connect('person', 'document');
`);

// One statement, checked against the schema and the bindings.
const result = validate(
  "g.V().has('person', 'name', $name).out('authored').textSearch('content', $q, $k).values('title')",
  { schema, bindings: { name: "Ana", q: "agent memory", k: 3 } },
);
result.ok;          // true
result.parameters;  // [{ name: "name", type: "string", schema: { type: "string" }, ... }, ...]

// Without bindings, parameters are listed with their JSON Schema, ready to be a tool's input schema.
validate("g.V().semanticSearch('bio', $q, $k)", { schema }).parameters;
```

- `validate(text, { schema?, bindings? })` returns `{ ok, refusals, parameters }`.
- `compileSchema(text)` returns `{ schema?, refusals }`.
- `checkSchema(json)` returns refusals for a schema in canonical form.

Each refusal has `kind`, `message`, and optionally `line`, `column` and `hint`. See
[spec/07-refusals.md](../../spec/07-refusals.md).

## Development

```sh
npm install
npm run generate   # regenerate src/generated from ../../grammar/GremlinPP.g4 (antlr-ng; no Java needed)
npm test           # build, then run the shared conformance suite in ../../conformance
```

License: Apache-2.0.
