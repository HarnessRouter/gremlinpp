# Conformance suite

Statements, schemas, and the refusals or results each must produce. The format and the rules for running it are in
[spec/08-conformance.md](../spec/08-conformance.md).

| File | Area |
|---|---|
| `schemas/library.gpp` | The schema most cases run against: people, documents and topics |
| `cases/01-syntax.json` | Gremlin syntax, the added steps, bare words, statements |
| `cases/02-parameters.json` | `$name` parameters, binding and types |
| `cases/03-schema.json` | Schema statements, the canonical form, schema errors |
| `cases/04-labels-and-properties.json` | Labels, properties and values checked against the schema |
| `cases/05-search.json` | Search steps, indexes and `k` |
| `cases/06-writes.json` | New elements, required properties, edge connections |
| `cases/07-results.json` | What statements return and leave behind: ids, labels, predicates and drops, never widened |
| `graphs/library-small.json` | The graph the results cases run on: two people, two documents and a topic |
