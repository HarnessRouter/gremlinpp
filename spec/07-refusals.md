# 7. Refusals

When a statement is not accepted, the answer is a **refusal**, never a generic failure. A refusal says:
- what kind of problem it is, from a closed set;
- where the problem is, when there is a place;
- what to change.

An agent decides by `kind` and acts on `hint`. It never needs to parse `message`.

## 7.1 The refusal object

```json
{
  "kind": "unknown_property",
  "message": "'titl' is not a property of 'person'.",
  "line": 1,
  "column": 34,
  "hint": "Its properties: name, email, bio, born."
}
```

| Field | |
|---|---|
| `kind` | One of the kinds below. Required. |
| `message` | A sentence for people. Required. Its wording is not part of the language. |
| `line`, `column` | 1-based position in the statement text of the token the refusal is about. Present when the refusal is about a place in the text. |
| `hint` | What to change so the statement is accepted, written for an agent to act on. Optional. |

A validator reports every static refusal it finds, except for syntax: after the first `syntax_error` there is
nothing reliable left to check.

## 7.2 Static kinds

A validator reports these from the statement, its bindings and the schema, before anything runs. A conforming
implementation reports them too, with the same kind.

| Kind | When |
|---|---|
| `syntax_error` | The text is not Gremlin++. This includes a bare word where a value goes, a text with no statement or more than one, and a misspelt type in a schema statement. |
| `unbound_parameter` | A `$name` has no binding. |
| `type_mismatch` | A value, literal or bound, does not fit where it is used. Examples: a string where an integer property is compared, a `k` below 1, a vector of the wrong length, `vectorSearch` or `file()` on a property of another type. |
| `unknown_label` | A label is not declared, or `addV()` has no label. |
| `unknown_property` | A key is not a property of any label the element can have. |
| `missing_property` | A new element would lack a required property that has no default. |
| `not_indexed` | A search step names a property without the index that kind of search needs. |
| `invalid_connection` | An edge would join, or a hop would follow, labels that the edge label does not connect. |
| `schema_error` | A schema breaks a rule of [3.3](03-schema.md#33-rules). |

## 7.3 Runtime kinds

An implementation reports these when a valid statement meets the data or the implementation.

| Kind | When |
|---|---|
| `not_found` | The element the statement addresses is not there, e.g. an update by id of a vertex that does not exist, or an edge to an endpoint that is gone. |
| `conflict` | A write collides with what is there, e.g. creating an id that exists, removing a required property, or a schema change that stored elements would not survive. |
| `unsupported` | The implementation does not support a step or an argument form the statement uses. It names the step. |
| `limit_exceeded` | The statement exceeds an implementation-defined limit, e.g. on length, nesting, results, time or the input to an embedding model. It names the limit in words. |

A fault inside the implementation, such as a crash, a lost connection or a timeout talking to itself, is not a
refusal. It is reported the way the implementation reports faults, and the statement may be retried. A refusal is
never retried unchanged: the same statement gets the same refusal.

## 7.4 Over HTTP (informative)

An implementation that answers over HTTP might use these statuses:
- 400 for every static kind;
- 404 for `not_found`;
- 409 for `conflict`;
- 501 for `unsupported`;
- 413 or 422 for `limit_exceeded`.

The refusal object goes in the body. The status is a convenience; `kind` is the contract.
