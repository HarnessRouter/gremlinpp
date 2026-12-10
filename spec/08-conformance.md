# 8. Conformance

The conformance suite in [`conformance/`](../conformance/) is part of the specification. Where this text and a
conformance case disagree, the disagreement is a bug, and the case is what implementations test against until the
text or the case is fixed.

## 8.1 The suite

```
conformance/
  schemas/library.gpp          the schema most cases run against
  cases/01-syntax.json         one file per area
  cases/02-parameters.json
  cases/03-schema.json
  cases/04-labels-and-properties.json
  cases/05-search.json
  cases/06-writes.json
  cases/07-results.json        what statements return and leave behind on a graph
  graphs/library-small.json    the graph the results cases run on
```

Each case file looks like this:

```json
{
  "gremlinpp": "0.1",
  "area": "What the area covers",
  "schema": "library",
  "cases": [
    {
      "id": "search-006",
      "about": "A query vector of the wrong dimension",
      "query": "g.V().hasLabel('document').vectorSearch('embedding', [1, 2, 3], 5)",
      "expect": { "refusals": ["type_mismatch"] }
    }
  ]
}
```

- `"schema"` names a file in `schemas/`, compiled with the schema compiler. `null` means the cases run without a
  schema.
- A case gives one input:
  - `query`, a statement to validate, with optional `bindings`;
  - `ddl`, schema text to compile;
  - `ddlFile`, the name of a file in `schemas/` to compile;
  - `schemaJson`, a canonical schema to check.
- `expect` says what must come back:
  - `"ok": true`: no refusals.
  - `"refusals": [kinds]`: the set of refusal kinds, exactly. Order and repeats don't matter.
  - `"at": {"line", "column"}`: the position of the first refusal.
  - `"schema": {...}`: the canonical form the DDL compiles to, compared as JSON values.
  - `"parameters": {name: JSON Schema}`: every parameter of the statement, and the JSON Schema of each. The members
    of `anyOf` and `allOf` compare as sets.

### Results

A case file that also names a `"graph"`, a file in `graphs/`, holds results cases: statements run on that graph.

```json
{
  "gremlinpp": "0.1",
  "schema": "library",
  "vertices": [{ "id": "p1", "label": "person", "properties": { "name": "Ana Lima" } }],
  "edges": [{ "id": "e1", "label": "authored", "from": "p1", "to": "d1", "properties": { "role": "editor" } }]
}
```

- The graph fits its schema. Each case runs on a fresh copy of it, so a write in one case never reaches the next.
- Besides `refusals`, a results case's `expect` may say:
  - `"ids": [ids]`: the ids of the elements the statement returns, in any order.
  - `"after"`: the graph once the statement has run. `"vertices"` and `"edges"` are the ids left, in any order.
    `"properties"` gives, for each id it names, all of that element's properties, exactly.
  - `"anyOf": [expect, ...]`: any one of these passes. It is used where this specification leaves a choice, such as
    applying a text predicate to ids or refusing it.
- A validator that does not run statements reads results files too. Of each case it checks only the static refusals
  ([7.2](07-refusals.md#72-static-kinds)): the kinds it reports are the static kinds the case expects, or that one of
  its `anyOf` choices expects. A choice that expects `ids`, `after` or only runtime refusals expects none.

## 8.2 Running it

The reference parsers each run the whole suite:

```sh
cd parsers/typescript && npm install && npm test      # @gremlinpp/parser
cd parsers/python && pip install -e . pytest && pytest # gremlinpp
```

A new implementation reads the case files the same way. It passes when every case passes. An implementation that
runs statements loads each case's graph and checks `ids` and `after` too.

## 8.3 Adding cases

A change to the language comes with the cases that pin it. A bug in a reference parser is fixed with a case that
fails before the fix and passes after. Cases are never deleted to make an implementation pass. A wrong case is fixed,
and the fix says why.
