# Gremlin++ 0.1 specification

**Status:** draft. The language, grammar and conformance suite can still change before 1.0.

Gremlin++ is an agent-native graph vector query language. It is [Apache TinkerPop](https://tinkerpop.apache.org/)'s [Gremlin](https://tinkerpop.apache.org/gremlin.html)
with four additions:

- search steps that run inside a traversal;
- typed parameters;
- structured refusals;
- a schema that is part of the language.

| Part | What it covers |
|---|---|
| [1. Overview](01-overview.md) | Goals, the four additions, how Gremlin++ relates to Gremlin, conformance, versions |
| [2. Lexical structure](02-lexical.md) | Statements, keywords, parameters, literals |
| [3. Schema](03-schema.md) | Schema statements, types, indexes, edge connections, the canonical JSON form |
| [4. Traversals](04-traversal.md) | The Gremlin base, what the schema checks, writes, `file()` |
| [5. Search](05-search.md) | `textSearch`, `semanticSearch`, `vectorSearch`, `score()` |
| [6. Parameters](06-parameters.md) | `$name`, binding, how a parameter gets its type, JSON Schema |
| [7. Refusals](07-refusals.md) | The refusal object and its kinds |
| [8. Conformance](08-conformance.md) | The conformance suite and what passing it means |

Also in this folder:
- [`schema.json`](schema.json): a JSON Schema for the canonical schema form.

Elsewhere in the repository:
- [`../grammar/GremlinPP.g4`](../grammar/GremlinPP.g4): the normative ANTLR grammar.
- [`../conformance/`](../conformance/): the conformance cases.

The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are to be read as described in
[RFC 2119](https://www.rfc-editor.org/rfc/rfc2119) when they appear in capitals.
