# 2. Lexical structure

Gremlin++ keeps Gremlin's lexical structure (TinkerPop 3.8.3, `Gremlin.g4`) and adds keywords and one token. The
grammar in [`grammar/GremlinPP.g4`](../grammar/GremlinPP.g4) is normative. This part explains it.

## 2.1 Statements

A **statement** is a traversal, for example `g.V().hasLabel('person')`, or a schema statement, for example
`schema.vertexLabel('person')`.
- A query text holds exactly one statement. A text with no statement, or with more than one, is refused with
  `syntax_error`.
- A schema text ([3](03-schema.md)) holds one or more schema statements separated by `;`.
- Whitespace and line breaks between tokens are insignificant. Comments follow Gremlin: `// to the end of the line`.

## 2.2 Keywords

Every keyword of Gremlin is a keyword of Gremlin++. Gremlin++ adds these:

| Keyword | Used in |
|---|---|
| `schema`, `vertexLabel`, `edgeLabel`, `connect`, `description`, `required`, `default` | schema statements |
| `integer`, `json`, `file`, `vector`, `fulltext`, `semantic` | schema types and indexes |
| `textSearch`, `semanticSearch`, `vectorSearch`, `score` | search steps |
| `file` | the `file()` step |

`string`, `double`, `boolean`, `datetime`, `property` and `index` are already Gremlin keywords. Every added keyword is
also listed in the grammar's `keyword` rule, so `[schema: 1, score: 2]` is still a valid map.

## 2.3 Parameters

A parameter is `$` followed by a letter or underscore, then letters, digits or underscores: `$email`, `$k`, `$_draft2`.

```
Parameter : '$' [a-zA-Z_] [a-zA-Z0-9_]* ;
```

A parameter may appear wherever the grammar's `variable` rule appears. That covers string, integer, boolean, date,
map and generic arguments, and the vector argument of `vectorSearch` ([6](06-parameters.md)). Anywhere else it is a
syntax error. For example, `coin()` takes a number literal.

An identifier is not a variable. In Gremlin, `g.V().has('name', marko)` reads `marko` as a variable. In Gremlin++
it is a `syntax_error` at `marko`, so a misspelt word cannot silently become a string.

## 2.4 Literals

Literals are Gremlin's. In brief:

- **Strings** take single or double quotes, with backslash escapes (`\'`, `\"`, `\\`, `\n`, `\t`, `\uXXXX`). Escapes
  apply in every string, the arguments of search steps included.
- **Numbers.** `42`, `-7`, `3.14` and `1e-3` are numbers. So are integer suffixes such as `10L`, hexadecimal such as
  `0x1F`, and floating suffixes such as `2.5d`. They are numbers, never strings.
- **Others:**
  - `true`, `false` and `null`;
  - `datetime('2026-01-31T09:00:00Z')`;
  - lists `[1, 2]`, maps `[name: 'Ana']` and sets `{1, 2}`;
  - enum tokens such as `desc`, `T.label` and `Direction.OUT`.
- **Vectors.** A vector argument of `vectorSearch` is a list of numbers: `[0.12, -0.5, 3]`.
