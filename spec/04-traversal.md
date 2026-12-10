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
| `hasLabel(a, ...)`, `has(a, key, value)`, `has(T.label, a)`, and `hasLabel(p)` or `has(T.label, p)` where `p` is `within(a, ...)` or `eq(a)` | Each label is declared: `unknown_label`. The traverser narrows to those labels. |
| `has(key)`, `has(key, value)`, `has(key, predicate)`, `hasNot(key)`, `values(...)`, `properties(...)`, `valueMap(...)`, `elementMap(...)` | Each key is a property of at least one of the labels the traverser can be on: `unknown_property`. |
| `has(..., key, value)`, `has(..., key, predicate)` | The value, and each value the predicate compares with, fits the property's type: `type_mismatch`. A text predicate ([4.4](#44-has-is-a-filter)) needs a `string` property: `type_mismatch`. A parameter takes the property's type ([6](06-parameters.md)), except in a text predicate, where it is a string. |
| `has(T.key, ...)`, `has(T.value, ...)` | These test a property's key or value. On a vertex or an edge they are refused with `type_mismatch`. After `properties()` they are accepted. |
| `out(e, ...)`, `in(e, ...)`, `both(e, ...)` | Each edge label is declared. The traverser moves to the vertex labels the schema's connections allow. If no connection allows the hop from the current labels, the step is refused with `invalid_connection`, since it could never match. |
| `outE`, `inE`, `bothE`, then `inV`, `outV`, `otherV`, `bothV` | As above, through the edge. |
| search steps | See [5](05-search.md): the property must be declared for that kind of search. |

- `id` and `label` are always valid keys. `id`, `T.id`, `label` and `T.label` name the element's own id and label,
  never a property: `has(T.id, 'p1')` keeps the element whose id is `p1`, and never reads a property named `T.id`.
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

### Predicates

`has(key, predicate)`, `has(T.id, predicate)`, `has(T.label, predicate)`, `hasId(predicate)` and
`hasLabel(predicate)` keep the traversers whose value meets the predicate.
- An implementation applies every predicate it is given, combined with `and()`, `or()`, `not()` and `negate()` as
  written. A predicate it cannot apply, on a property, an id or a label, is refused with `unsupported`. It MUST NOT
  be dropped, ignored, or turned into a test that the key exists. A filter that loses its predicate keeps every
  element, and a `drop()` after it removes them all.
- An element without the property never meets a predicate on it, a negated one included:
  `has('email', notContaining('x'))` keeps only elements that have an `email`.
- The text predicates are `startingWith`, `endingWith`, `containing`, their negations `notStartingWith`,
  `notEndingWith` and `notContaining`, and `regex` and `notRegex`. They compare text, and case matters.
- `regex(p)` keeps a value in which the pattern `p` matches somewhere, as in Gremlin. Anchor it with `^` and `$` to
  match the whole value. Patterns made of plain characters, `.`, `[...]`, `*`, `+`, `?`, `|`, `(...)`, `^` and `$`
  mean the same in every implementation. The rest of the pattern syntax is implementation-defined.
- What an id is, such as text or a number, is implementation-defined. A comparison or `within()` on ids compares
  them as the implementation keeps them. A text predicate on ids is either applied to each id's text or refused
  with `unsupported`.
- No element has a null id or label, so `has(T.id, null)` keeps nothing. An implementation may refuse it with
  `type_mismatch` instead.

## 4.5 One statement per request

A request carries one statement ([2.1](02-lexical.md#21-statements)). Gremlin++ 0.1 does not define isolation between
concurrent statements or transactions across statements. An implementation documents what it guarantees.

## 4.6 file()

A `file` property refers to a stored file. `file(key)` maps the traverser to that file's metadata: a map with at
least `name` (text), `mediaType` (text) and `size` (bytes, a number).
- The key MUST name a `file` property. Any other type is refused with `type_mismatch`.
- How a file's contents are written or read is implementation-defined, and is not part of the language.
