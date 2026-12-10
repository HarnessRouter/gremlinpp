# 6. Parameters

An agent fills query templates with values: an email address from a conversation, a question to search for, how many
results to return. In Gremlin++ those values are **parameters**. The statement names them as `$name`, and the values
arrive separately as **bindings**.

```groovy
g.V().has('person', 'email', $email)
     .out('authored')
     .semanticSearch('content', $question, $k)
```
```json
{ "email": "ana@example.com", "question": "agent memory", "k": 5 }
```

## 6.1 Binding happens after parsing

A statement is parsed with its parameters in it. Values are bound afterwards, as values. A binding is never parsed,
so no value can change what a statement does. `{"email": "x').drop().V('"}` is a string that will not match an
email; it can never become a `drop()`.

- A parameter with no binding is refused with `unbound_parameter`. It is never read as a string of its own name, or
  as `null`.
- A bound value that does not fit the parameter's type is refused with `type_mismatch`.
- Bindings the statement does not use are ignored.
- One parameter may be used several times. Its value must fit every use.

## 6.2 How a parameter gets its type

A parameter's type comes from where it stands. Given a schema, it can also come from the property it is compared
with or written to. When both apply, the schema's is the one checked.

| Where the parameter is | Its value must be | JSON Schema |
|---|---|---|
| a string argument, e.g. a search `query` or `text` | a string | `{"type": "string"}` |
| a nullable string argument, e.g. `hasLabel($l)` | a string or null | `{"type": ["string", "null"]}` |
| an integer argument, e.g. `limit($n)` | an integer | `{"type": "integer"}` |
| `k` of a search step | a positive integer | `{"type": "integer", "minimum": 1}` |
| a boolean argument | a boolean | `{"type": "boolean"}` |
| a date argument | an ISO 8601 date-time | `{"type": "string", "format": "date-time"}` |
| a map argument | an object | `{"type": "object"}` |
| the vector of `vectorSearch` | a non-empty list of numbers; with a schema, exactly the property's `n` | `{"type": "array", "items": {"type": "number"}, "minItems": n, "maxItems": n}` |
| a generic argument, e.g. `has('k', $v)` with no schema | anything | `{}` |
| compared with or written to a property: `has(..., 'k', $v)`, `property('k', $v)` | the property's type ([3.2](03-schema.md#32-types)) | per type, below |
| inside a predicate on a property: `has('k', gt($v))`, `has('k', within($vs))` | the property's type, or a list of it | `{"anyOf": [T, {"type": "array", "items": T}]}` |
| inside a text predicate: `has('k', startingWith($v))` | a string | `{"type": "string"}` |

Each property type maps to a JSON Schema:

| Type | JSON Schema |
|---|---|
| `string` | `{"type": "string"}` |
| `integer` | `{"type": "integer"}` |
| `double` | `{"type": "number"}` |
| `boolean` | `{"type": "boolean"}` |
| `datetime` | `{"type": "string", "format": "date-time"}` |
| `vector(n)` | `{"type": "array", "items": {"type": "number"}, "minItems": n, "maxItems": n}` |
| `json` | `{}` |

- A parameter compared with a key that several labels declare, with different types, may take any of those types:
  `{"anyOf": [...]}`.
- A parameter whose uses give different schemas must meet all of them: `{"allOf": [...]}`.

## 6.3 Templates become tools

A validator reports every parameter of a statement with its JSON Schema. It does so without bindings too. That makes
a Gremlin++ template a typed tool definition. An agent framework can publish the statement above as a tool whose
input schema is:

```json
{
  "type": "object",
  "properties": {
    "email": { "type": "string" },
    "question": { "type": "string" },
    "k": { "type": "integer", "minimum": 1 }
  },
  "required": ["email", "question", "k"]
}
```

The model then supplies only values, and the validator checks them before anything runs.
