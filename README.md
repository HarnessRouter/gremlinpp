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
  <a href="https://gremlinpp.org"><img src=".github/images/cover.webp" width="100%" alt="The Gremlin++ mascot, a small black robot gremlin with plus signs for eyes, stands on a person node labelled Ana. A bright path runs from it across the graph to a ring of light labelled Top 3 by meaning, where three nodes shine brightest, and each of those three links to a file: design.pdf, recall.png and review.m4a. The headline reads: Walk the graph. Search by meaning. Read the files. Beside it is the statement g.V().has('person', 'email', $email).out('authored').semanticSearch('content', $question, 3).file('attachment')."></a>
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

### A schema that is part of the language

Labels, typed properties, search indexes, files and edge connections are declared with `schema.vertexLabel(...)` and
`schema.edgeLabel(...)`. A canonical JSON form maps one to one onto that text, and statements are checked against
it.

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

schema.vertexLabel('topic').property('name', string).required();

schema.edgeLabel('authored').connect('person', 'document');
```

Shortened from [`conformance/schemas/library.gpp`](conformance/schemas/library.gpp), the schema most conformance
cases run against. The examples below use it.

### Search that runs inside a traversal

Full-text (`textSearch`), semantic (`semanticSearch`) and vector (`vectorSearch`) search are steps. Each one ranks
the traversers that reach it and keeps the best k: in the first example, the best of Ana's documents, not the best in
the graph. `score()` reads the relevance.

```groovy
g.V().hasLabel('document')
     .textSearch('title', $words, 5)
     .project('title', 'score')
       .by('title')
       .by(score())
```

### Files in the graph

A `file` property holds a file, and is declared in the schema like any other property:
`.property('attachment', file)`. `file('attachment')` maps each traverser to that file's metadata, with at least its
`name`, `mediaType` and `size` in bytes. How a file's contents are written or read is up to the implementation.

```groovy
// The file attached to each of Ana's documents.
g.V().has('person', 'email', $email)
     .out('authored')
     .file('attachment')
```

`file()` reads only `file` properties: `file('title')` is refused with `type_mismatch` and the hint "Use values() for
other properties."

### Typed parameters

`$words` is bound after parsing, so a value can never become query text. The validator returns each parameter's JSON
Schema, which turns a template into a typed agent tool. For the `textSearch` statement above:

```json
[{ "name": "words", "type": "string", "schema": { "type": "string" }, "line": 2, "column": 27 }]
```

### Refusals an agent can act on

A statement that cannot be accepted gets a refusal: a kind from a closed set, the position, and a hint. An agent
decides by `kind` and acts on `hint`. Here, a semantic search on a property with no semantic index:

```groovy
g.V().hasLabel('topic').semanticSearch('name', $q, 3)
```

```json
{
  "kind": "not_indexed",
  "message": "semanticSearch needs a semantic index on 'name', and the schema declares none.",
  "line": 1,
  "column": 40,
  "hint": "Declare .property('name', string).index(semantic, <dimensions>)."
}
```

### The rest is Gremlin

The grammar is TinkerPop 3.8.3's `Gremlin.g4` with the additions marked. Every traversal that grammar accepts,
Gremlin++ accepts, with one exception: a variable in an argument position is a `$name` parameter. See
[Relation to Gremlin](spec/01-overview.md#13-relation-to-gremlin).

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
//   parameters: [
//     { name: "q", type: "string", schema: { type: "string" },
//       line: 1, column: 48 },
//     { name: "k", type: "positive integer", schema: { type: "integer", minimum: 1 },
//       line: 1, column: 52 } ] }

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

- [`spec/`](spec/): the Gremlin++ 0.1 specification.
- [`grammar/`](grammar/): the ANTLR grammar `GremlinPP.g4`, built from TinkerPop 3.8.3's grammar plus the Gremlin++
  additions.
- [`conformance/`](conformance/): the conformance suite, with the statements, schemas and the refusals or results each
  must produce.
- [`parsers/typescript/`](parsers/typescript/): `@gremlinpp/parser`, the reference parser and validator for TypeScript
  and JavaScript.
- [`parsers/python/`](parsers/python/): `gremlinpp`, the reference parser and validator for Python.
- [`site/`](site/): the website, with an in-browser checker.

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
