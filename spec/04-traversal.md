# 4. Traversals

## 4.1 The Gremlin base

A Gremlin++ traversal is a Gremlin traversal: a traversal source `g`, a start step such as `V()`, `E()`, `addV()` or
`addE()`, and a chain of steps. Anonymous traversals start from `__`. Every step of TinkerPop 3.8.3's grammar is part
of the language, with TinkerPop's meaning, except where this part and [5](05-search.md) say otherwise.

- An implementation that does not support a step, or an argument form of a step, MUST refuse the statement with
  `unsupported`, naming the step. It MUST NOT drop the step or ignore the argument.
- Lambdas are not part of the language.

## 4.2 What the schema checks

Given a schema, a validator follows the labels a traverser can be on through the traversal. At each step that names a
label or a property, it checks the name against those labels.

| Step | What the schema checks |
|---|---|
| `V()`, `E()` | The traverser is on a vertex (or edge) of any label. |
| `hasLabel(a, ...)`, `has(a, key, value)`, `has(T.label, a)` | Each label is declared: `unknown_label`. The traverser narrows to those labels. |
| `has(key)`, `has(key, value)`, `has(key, predicate)`, `hasNot(key)`, `values(...)`, `properties(...)`, `valueMap(...)`, `elementMap(...)` | Each key is a property of at least one of the labels the traverser can be on: `unknown_property`. |
| `has(..., key, value)` | The value fits the property's type: `type_mismatch`. A parameter takes the property's type ([6](06-parameters.md)). |
| `out(e, ...)`, `in(e, ...)`, `both(e, ...)` | Each edge label is declared. The traverser moves to the vertex labels the schema's connections allow. If no connection allows the hop from the current labels, the step is refused with `invalid_connection`, since it could never match. |
| `outE`, `inE`, `bothE`, then `inV`, `outV`, `otherV`, `bothV` | As above, through the edge. |
| search steps | See [5](05-search.md): the property must be declared for that kind of search. |

- `id` and `label` are always valid keys.
- After a step that leaves elements behind, such as `values()`, `count()`, `select()`, `project()` or `path()`, there
  are no labels to follow. A validator checks nothing further until a step puts the traverser back on an element,
  for example `V()`.
- A nested traversal starts on the element its traverser is on.

A validator MUST NOT refuse a statement that could succeed on some graph valid under the schema. Every rule above
refuses only what the schema makes impossible.

## 4.3 Writes

| Write | What the schema checks |
|---|---|
| `addV(label)` | The label is a declared vertex label: `unknown_label`. `addV()` with no label is refused with `unknown_label`, because every element has a declared label. |
| `addE(label)` | The label is a declared edge label: `unknown_label`. |
| `addE(label)` with its two ends known | Some connection of the label allows the ends: `invalid_connection`. The ends come from the traverser (the out end, when `from()` is not given) and the traversals given to `from()` and `to()`. |
| `property(key, value)` | The key is a property of the element's label: `unknown_property`. The value fits its type: `type_mismatch`. |
| a new element | Every `required()` property without a default is set by the `property()` steps that follow `addV`/`addE`: `missing_property`. |
| `drop()` | Nothing. |

A required property without a default MUST NOT be removed from an element. An implementation refuses that with
`conflict`.

## 4.4 has() is a filter

`has()` keeps the traversers whose element has the property, or has the value or a value that meets the predicate.
That is all it does.

In `g.V(id).has('version', 3).property('version', 4)`, the `property()` step writes only if the element still has
`version` 3, because the other traversers have already been filtered out. No guard semantics beyond that are
implied.

## 4.5 One statement per request

A request carries one statement ([2.1](02-lexical.md#21-statements)). Gremlin++ 0.1 does not define isolation between
concurrent statements or transactions across statements. An implementation documents what it guarantees.

## 4.6 file()

A `file` property refers to a stored file. `file(key)` maps the traverser to that file's metadata: a map with at
least `name` (text), `mediaType` (text) and `size` (bytes, a number).
- The key MUST name a `file` property. Any other type is refused with `type_mismatch`.
- How a file's contents are written or read is implementation-defined, and is not part of the language.
