# 1. Overview

## 1.1 Why Gremlin++

Agents increasingly read and write graphs: memories, knowledge, plans, the people and things a task is about. Gremlin
is a good fit for that work. It is a mature, widely implemented traversal language that composes step by step, which
is how an agent reasons about a graph. Three things are missing when an agent is the one writing the query:

1. **Search where the agent needs it.** An agent asks for "documents this person wrote that are about agent memory".
   That is a hop followed by a relevance search over what the hop reached. Gremlin has no search step, so the
   question gets split across systems, and the agent loses the traversal.
2. **Values that cannot become code.** An agent fills a query template with values from a conversation. Splicing
   strings into query text lets a value rewrite the query. The language needs parameters that are bound after
   parsing and typed.
3. **Answers an agent can act on.** "Query failed" teaches an agent nothing. A rejection needs a kind from a closed
   set, a position and a hint, so the agent can correct the statement without a person.

A fourth addition follows from the third. An agent can only be told "that property does not exist" if the graph
declares its properties. Gremlin++ graphs are **schemaful**: the schema is part of the language and is declared
before data is written.

## 1.2 The four additions

| Addition | In short | Part |
|---|---|---|
| Search inside traversals | Full-text search (`textSearch`), semantic search (`semanticSearch`) and vector search (`vectorSearch`) are steps. Each is evaluated over the traversers that reach it, keeps the most relevant k, and gives each kept traverser a score that `score()` reads. | [5](05-search.md) |
| Typed parameters | `$name` stands for a value bound after parsing. Its type comes from where it is used and from the schema. A bare word is a syntax error. | [6](06-parameters.md) |
| Structured refusals | Every rejection has one kind from a closed set, a position when it has one, and a hint. | [7](07-refusals.md) |
| A schema in the language | `schema.vertexLabel(...)` and `schema.edgeLabel(...)` statements declare labels, typed properties, indexes and edge connections. They map one to one onto a canonical JSON form. | [3](03-schema.md) |

## 1.3 Relation to Gremlin

The Gremlin++ grammar is [Apache TinkerPop](https://tinkerpop.apache.org/) 3.8.3's `Gremlin.g4`, renamed `GremlinPP`,
with the additions marked in the file. Every traversal that grammar accepts, Gremlin++ accepts, with one exception.
A variable in an argument position is a `$name` parameter in Gremlin++, where in Gremlin it is a bare identifier
([6](06-parameters.md)). The meaning of every standard step is TinkerPop's, except where this specification says
otherwise:
- [4.4](04-traversal.md#44-has-is-a-filter) on `has()`;
- [5](05-search.md) on scores.

Gremlin++ is a language, not a server. It does not define a wire protocol, a client API, an id format or a storage
model. How an implementation stores a graph, evaluates a traversal or indexes properties is up to that
implementation. An implementation's limits are implementation-defined, and reaching one is refused with
`limit_exceeded` ([7](07-refusals.md)).

Apache TinkerPop and Gremlin are trademarks of the Apache Software Foundation. Gremlin++ is not affiliated with or
endorsed by the Apache Software Foundation.

## 1.4 Conformance

There are two levels.

- **A conforming validator** accepts and refuses statements exactly as the conformance suite says
  ([8](08-conformance.md)). It reports the same refusal kinds and positions, the same canonical schema and the same
  parameter types. The reference parsers in this repository (TypeScript and Python) are conforming validators.
- **A conforming implementation** additionally evaluates statements with the meaning this specification gives them,
  and refuses at run time with the runtime kinds. In particular:
  - it MUST refuse a statement that a conforming validator refuses, with the same kind;
  - it MUST refuse, with `unsupported`, any step or argument it does not implement. It MUST NOT ignore a step or
    an argument;
  - it MUST NOT replace an invalid value with a default.

## 1.5 Versions

This document is Gremlin++ **0.1**. A schema's canonical form names the version it was written for (`"gremlinpp":
"0.1"`). Until 1.0, a minor version may change the language. Each change will be listed with its conformance cases.
