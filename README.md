<h1 align="center">
  <a href="https://gremlinpp.org">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/images/logo-dark.png">
      <img alt="Gremlin++" src=".github/images/logo-light.png" width="320">
    </picture>
  </a>
  <br>
  <sub>An agent-native graph vector query language.</sub>
</h1>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-Apache%202.0-285AFF?style=flat&amp;labelColor=444c56" alt="License: Apache 2.0"></a>
  <a href="spec/"><img src="https://img.shields.io/badge/Spec-0.1%20draft-285AFF?style=flat&amp;labelColor=444c56" alt="Specification: 0.1, draft"></a>
  <a href="grammar/GremlinPP.g4"><img src="https://img.shields.io/badge/Grammar-ANTLR%204-285AFF?style=flat&amp;labelColor=444c56" alt="Grammar: ANTLR 4"></a>
  <a href="parsers/typescript/"><img src="https://img.shields.io/badge/Parser-TypeScript-285AFF?style=flat&amp;logo=typescript&amp;logoColor=white&amp;labelColor=444c56" alt="Reference parser: TypeScript"></a>
  <a href="parsers/python/"><img src="https://img.shields.io/badge/Parser-Python%203.10%2B-285AFF?style=flat&amp;logo=python&amp;logoColor=white&amp;labelColor=444c56" alt="Reference parser: Python 3.10 or newer"></a>
  <a href="https://github.com/HarnessRouter/gremlinpp/actions/workflows/ci.yml"><img src="https://github.com/HarnessRouter/gremlinpp/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI status"></a>
</p>

<p align="center">
  <a href="https://gremlinpp.org"><img src=".github/images/cover.webp" width="100%" alt="The Gremlin++ mascot, a small black robot gremlin with plus signs for eyes, stands on one node of a glowing blue graph. A bright path runs from it across the graph, node to node, and ends in a ring of light where three nodes shine brightest: a traversal that finishes with a search."></a>
</p>

**One statement can walk the graph and run a vector search.** Gremlin++ is [Apache TinkerPop](https://tinkerpop.apache.org/)'s [Gremlin](https://tinkerpop.apache.org/gremlin.html) with four additions:
search that runs inside a traversal, typed parameters, refusals an agent can act on, and a schema that is part of the
language.

```groovy
// The three documents Ana wrote that are most about agent memory, best first.
g.V().has('person', 'email', $email)
     .out('authored')
     .semanticSearch('content', $question, 3)
     .values('title')
```

> [!TIP]
> **Start here:** [Try it in your browser](https://gremlinpp.org/playground.html) · [What Gremlin++ adds](#what-gremlin-adds-to-gremlin) · [Validate a statement](#quickstart) · [Read the spec](spec/) · [Build and test](#build-and-test)

## What Gremlin++ adds to Gremlin

| | In a statement | What it gives an agent |
|---|---|---|
| **Search inside traversals** | `.textSearch('title', $words, 5)`<br>`.semanticSearch('content', $q, 3)`<br>`.vectorSearch('embedding', $v, 5)` | Full-text, semantic and vector search are steps. Each one ranks the traversers that reach it and keeps the best k: in the example above, the best of Ana's documents, not the best in the graph. `score()` reads the relevance. |
| **Typed parameters** | `$email`, `$question` | Values are bound after parsing, so a value can never become query text. The validator returns each parameter's JSON Schema, which turns a template into a typed agent tool. |
| **Structured refusals** | `unknown_property`, `not_indexed`, `type_mismatch`, ... | A statement that cannot be accepted gets a refusal with a kind from a closed set, the position, and a hint such as "Did you mean 'title'?". An agent decides by `kind` and acts on `hint`. |
| **Schemaful** | `schema.vertexLabel(...)`<br>`schema.edgeLabel(...)` | Labels, typed properties, search indexes, files and edge connections are declared in the language. A canonical JSON form maps one to one onto that text. |

Everything else is Gremlin. The grammar is TinkerPop 3.8.3's `Gremlin.g4` with the additions marked, and every
traversal that grammar accepts, Gremlin++ accepts, with one exception: a variable in an argument position is a
`$name` parameter. See [Relation to Gremlin](spec/01-overview.md#13-relation-to-gremlin).

A schema reads like the rest of the language:

```groovy
schema.vertexLabel('person')
  .property('name', string).required()
  .property('email', string)
  .property('bio', string).index(fulltext).index(semantic, 768);

schema.vertexLabel('document')
  .property('title', string).required().index(fulltext)
  .property('content', string).index(fulltext).index(semantic, 768)
  .property('embedding', vector(4))
  .property('attachment', file);

schema.edgeLabel('authored').connect('person', 'document');
```

Shortened from [`conformance/schemas/library.gpp`](conformance/schemas/library.gpp), the schema most conformance
cases run against.

## Quickstart

### In your browser

The [playground](https://gremlinpp.org/playground.html) checks a statement against a schema as you type, with the
same parser this repository ships.

### TypeScript

The reference parsers are not on npm or PyPI yet. Build them from this repository:

```sh
git clone https://github.com/HarnessRouter/gremlinpp.git
cd gremlinpp/parsers/typescript
npm ci && npm run build
```

Save this as `try.mjs` in `parsers/typescript`, then run `node try.mjs`:

```js
import { compileSchema, validate } from "@gremlinpp/parser";

const { schema } = compileSchema(`
  schema.vertexLabel('person').property('name', string).required().property('bio', string).index(semantic, 768);
`);

validate("g.V().hasLabel('person').semanticSearch('bio', $q, $k)", { schema });
// { ok: true, refusals: [],
//   parameters: [ { name: "q", type: "string", schema: { type: "string" }, line: 1, column: 48 },
//                 { name: "k", type: "positive integer", schema: { type: "integer", minimum: 1 }, line: 1, column: 52 } ] }

validate("g.V().hasLabel('person').values('nmae')", { schema }).refusals;
// [ { kind: "unknown_property", message: "'nmae' is not a property of 'person'.",
//     line: 1, column: 33, hint: "Did you mean 'name'?" } ]
```

### Python

Python 3.10 or newer, from the root of your clone:

```sh
pip install ./parsers/python
```

```python
from gremlinpp import compile_schema, validate

schema, _ = compile_schema("schema.vertexLabel('person').property('name', string).required()")
result = validate("g.V().has('person', 'name', $name)", schema=schema, bindings={"name": 42})
result.refusals[0].kind  # "type_mismatch"
result.refusals[0].hint  # 'Bind "name" to a string.'
```

## Key resources

- **Website:** [gremlinpp.org](https://gremlinpp.org)
- **Playground:** [gremlinpp.org/playground.html](https://gremlinpp.org/playground.html)
- **Specification:** [`spec/`](spec/), in eight parts:
  [overview](spec/01-overview.md),
  [lexical structure](spec/02-lexical.md),
  [schema](spec/03-schema.md),
  [traversals](spec/04-traversal.md),
  [search](spec/05-search.md),
  [parameters](spec/06-parameters.md),
  [refusals](spec/07-refusals.md) and
  [conformance](spec/08-conformance.md)
- **Grammar:** [`grammar/GremlinPP.g4`](grammar/GremlinPP.g4), the normative ANTLR grammar
- **Conformance suite:** [`conformance/`](conformance/)
- **Gremlin itself:** [tinkerpop.apache.org/gremlin.html](https://tinkerpop.apache.org/gremlin.html)
- **Trademarks:** [gremlinpp.org/trademarks.html](https://gremlinpp.org/trademarks.html)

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

## Build and test

Each command runs from the root of the repository, and each is one of the checks every pull request must pass.

```sh
# grammar: GremlinPP.g4 is exactly what the build script makes from TinkerPop's grammar and the additions
python3 scripts/build_grammar.py && git diff --exit-code grammar/GremlinPP.g4

# typescript: the generated parser matches the grammar, then the conformance suite
(cd parsers/typescript && npm ci && npm run generate && npm test)

# python: the conformance suite
(cd parsers/python && pip install -e . pytest && pytest -q)

# site: the website and its checker build
(cd parsers/typescript && npm ci) && (cd site && npm ci && npm run build)
```

Both parsers must pass the whole conformance suite. If they disagree, the spec decides.

## Status

Gremlin++ 0.1 is a draft. The grammar, the spec and the conformance suite move together, and every change to the
language comes with the cases that pin it. See [CONTRIBUTING.md](CONTRIBUTING.md). Report security issues as
[SECURITY.md](SECURITY.md) describes.

## License

Apache License 2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE). Created by
[HarnessRouter Labs, Inc.](https://harnessrouter.ai)

Apache TinkerPop and Gremlin are trademarks of the Apache Software Foundation. Gremlin++ is not affiliated with or
endorsed by the Apache Software Foundation.
