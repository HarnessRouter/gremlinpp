# Gremlin++

**An agent-native graph vector query language.** Gremlin++ is [Apache TinkerPop](https://tinkerpop.apache.org/)'s [Gremlin](https://tinkerpop.apache.org/gremlin.html) with
four additions:
- search that runs inside a traversal;
- typed parameters;
- refusals an agent can act on;
- a schema that is part of the language.

```groovy
// The three documents Ana wrote that are most about agent memory, best first.
g.V().has('person', 'email', $email)
     .out('authored')
     .semanticSearch('content', $question, 3)
     .values('title')
```

- **Search inside traversals.** Full-text (`textSearch`), semantic (`semanticSearch`) and vector (`vectorSearch`) search are steps. Each one ranks the
  traversers that reach it and keeps the best k: here, the best of Ana's documents, not the best in the graph.
  `score()` reads the relevance.
- **Typed parameters.** `$email` and `$question` are bound after parsing, so a value can never become query text. The
  validator returns each parameter's JSON Schema, which turns a template into a typed agent tool.
- **Structured refusals.** A statement that cannot be accepted gets a refusal with:
  - a kind from a closed set (`unknown_property`, `not_indexed`, `invalid_connection`, ...);
  - the position;
  - a hint, such as "Did you mean 'title'?".
- **Schemaful.** Labels, typed properties, search indexes and edge connections are declared with
  `schema.vertexLabel(...)` and `schema.edgeLabel(...)`. A canonical JSON form maps one to one onto that text.

## What is in this repository

| Path | |
|---|---|
| [`spec/`](spec/) | The Gremlin++ 0.1 specification |
| [`grammar/`](grammar/) | The ANTLR grammar `GremlinPP.g4`, built from TinkerPop 3.8.3's grammar plus the Gremlin++ additions |
| [`conformance/`](conformance/) | The conformance suite: statements, schemas and the refusals or results each must produce |
| [`parsers/typescript/`](parsers/typescript/) | `@gremlinpp/parser`, the reference parser and validator for TypeScript and JavaScript |
| [`parsers/python/`](parsers/python/) | `gremlinpp`, the reference parser and validator for Python |
| [`site/`](site/) | The website, with an in-browser checker |

This repository defines the language and checks statements. It does not run them: that is the job of a graph
implementation that conforms to the spec.

## Try the validator

```ts
import { compileSchema, validate } from "@gremlinpp/parser";

const { schema } = compileSchema(`
  schema.vertexLabel('person').property('name', string).required().property('bio', string).index(semantic, 768);
`);

validate("g.V().hasLabel('person').semanticSearch('bio', $q, $k)", { schema });
// { ok: true, refusals: [],
//   parameters: [ { name: "q", schema: { type: "string" } },
//                 { name: "k", schema: { type: "integer", minimum: 1 } } ] }

validate("g.V().hasLabel('person').values('nmae')", { schema }).refusals;
// [ { kind: "unknown_property", message: "'nmae' is not a property of 'person'.",
//     line: 1, column: 33, hint: "Did you mean 'name'?" } ]
```

```python
from gremlinpp import compile_schema, validate

schema, _ = compile_schema("schema.vertexLabel('person').property('name', string).required()")
result = validate("g.V().has('person', 'name', $name)", schema=schema, bindings={"name": 42})
result.refusals[0].kind  # "type_mismatch"
```

## Status

Gremlin++ 0.1 is a draft. The grammar, the spec and the conformance suite move together, and every change to the
language comes with the cases that pin it. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Apache License 2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE).

Apache TinkerPop and Gremlin are trademarks of the Apache Software Foundation. Gremlin++ is not affiliated with or
endorsed by the Apache Software Foundation.
