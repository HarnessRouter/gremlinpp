# 3. Schema

A Gremlin++ graph is **schemaful**. Before data is written, its schema declares:
- every vertex label and edge label;
- every property of each label, with its type;
- which properties can be searched, and how;
- which vertex labels each edge label connects.

Every traversal and every write is checked against the schema ([4](04-traversal.md)). An agent learns what a graph
holds by reading its schema, and the schema is what lets a refusal say exactly what is wrong.

A schema has two equivalent forms:
- **schema statements**, text in Gremlin style;
- the **canonical JSON form**, which tools and agents can exchange as data.

They map one to one.

## 3.1 Schema statements

```groovy
schema.vertexLabel('person').description('Someone who writes or reads.')
  .property('name', string).required()
  .property('email', string)
  .property('bio', string).index(fulltext).index(semantic, 768, 'example-embedder')
  .property('born', datetime);

schema.vertexLabel('document')
  .property('title', string).required().index(fulltext)
  .property('content', string).index(fulltext).index(semantic, 768)
  .property('embedding', vector(4))
  .property('pages', integer).default(1)
  .property('attachment', file);

schema.edgeLabel('authored').connect('person', 'document')
  .property('role', string);
```

- `schema.vertexLabel(name)` declares a vertex label; `schema.edgeLabel(name)` declares an edge label. Each label is
  declared in exactly one statement.
- `.description(text)` describes a label for people and agents. It has no effect on evaluation.
- `.property(key, type)` declares a property. The modifiers that follow it apply to that property:
  - `.required()`: every element with the label has the property. A write that creates such an element without it is
    refused with `missing_property`, unless the property has a default.
  - `.default(value)`: the value a new element gets when the write does not set the property. It must fit the type.
  - `.index(fulltext)`: the property can be searched with `textSearch`.
  - `.index(semantic, dimensions[, model])`: the property can be searched with `semanticSearch`.
    - `dimensions` is the size of the vectors that represent the text.
    - `model` names the embedding model, as an opaque string. Without it the implementation chooses.
- `.connect(from, to)` (edge labels only) allows edges with this label from a `from` vertex to a `to` vertex.
  - An edge label declares at least one connection, and may declare several.
  - A write that would create an edge between labels that no connection allows is refused with
    `invalid_connection`.

## 3.2 Types

| Type | Values | In the canonical form |
|---|---|---|
| `string` | text | `"string"` |
| `integer` | whole numbers | `"integer"` |
| `double` | numbers, including decimals | `"double"` |
| `boolean` | `true`, `false` | `"boolean"` |
| `datetime` | an ISO 8601 date or date-time, e.g. `'2026-01-31'`, `'2026-01-31T09:00:00Z'`, or `datetime('...')` | `"datetime"` |
| `json` | any JSON value | `"json"` |
| `file` | a reference to a stored file ([4.6](04-traversal.md#46-file)) | `"file"` |
| `vector(n)` | a list of exactly `n` numbers | `"vector"` with `"dimensions": n` |

A property with no value on an element is absent. Absence is not `null`.

## 3.3 Rules

A schema is refused with `schema_error` when any of these hold:

1. A label is declared twice, or one name labels both vertices and edges.
2. A property is declared twice on one label.
3. A property is named `id` or `label`. Those are the element's own id and label, and every element has them.
4. A `default` does not fit its property's type, or is set on a `file` property.
5. A `fulltext` or `semantic` index is declared on a property that is not a `string`, or the same kind of index is
   declared twice on one property.
6. A `vector` has fewer than one dimension, a semantic index has fewer than one dimension, or `dimensions` appears on
   a type other than `vector`.
7. An edge label has no connection, or connects a label that is not a declared vertex label.

A misspelt type or keyword is a `syntax_error`, because the grammar admits only the types above.

## 3.4 The canonical JSON form

The schema in 3.1 is, in canonical form:

```json
{
  "gremlinpp": "0.1",
  "vertexLabels": {
    "person": {
      "description": "Someone who writes or reads.",
      "properties": {
        "name": { "type": "string", "required": true },
        "email": { "type": "string" },
        "bio": { "type": "string", "indexes": ["fulltext", { "semantic": 768, "model": "example-embedder" }] },
        "born": { "type": "datetime" }
      }
    },
    "document": {
      "properties": {
        "title": { "type": "string", "required": true, "indexes": ["fulltext"] },
        "content": { "type": "string", "indexes": ["fulltext", { "semantic": 768 }] },
        "embedding": { "type": "vector", "dimensions": 4 },
        "pages": { "type": "integer", "default": 1 },
        "attachment": { "type": "file" }
      }
    }
  },
  "edgeLabels": {
    "authored": {
      "connect": [["person", "document"]],
      "properties": { "role": { "type": "string" } }
    }
  }
}
```

| Schema statement | Canonical form |
|---|---|
| `schema.vertexLabel('L')` | `vertexLabels.L` |
| `schema.edgeLabel('L')` | `edgeLabels.L` |
| `.description(t)` | `"description": t` |
| `.property('k', T)` | `properties.k = {"type": T}` |
| `.property('k', vector(n))` | `properties.k = {"type": "vector", "dimensions": n}` |
| `.required()` | `"required": true` (an absent field means false) |
| `.default(v)` | `"default": v`; a `datetime('...')` default is its text |
| `.index(fulltext)` | `"indexes": [..., "fulltext"]` |
| `.index(semantic, n)` / `.index(semantic, n, 'm')` | `"indexes": [..., {"semantic": n}]` / `{"semantic": n, "model": "m"}` |
| `.connect('a', 'b')` | `"connect": [..., ["a", "b"]]` |

- Order is kept: properties in the order declared, indexes and connections in the order declared.
- `"gremlinpp"` names the language version.
- [`schema.json`](schema.json) is a JSON Schema for this form. A canonical schema that meets it can still break a rule
  in 3.3, such as connecting an undeclared label. A validator checks those rules too.

## 3.5 Changing a schema

Gremlin++ 0.1 defines how a schema is declared, not how a populated graph moves from one schema to another. An
implementation MAY accept schema changes. It MUST keep every stored element valid under the schema in force, or
refuse the change with `conflict`.
