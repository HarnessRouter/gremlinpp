# 5. Search

Gremlin++ has three search steps: full-text search (`textSearch`), semantic search (`semanticSearch`) and vector search (`vectorSearch`). Each one is a traversal step like any other: it can come first, follow a hop or
sit inside an anonymous traversal, and it works on the traversers that reach it.

```groovy
// The three documents Ana wrote that are most about agent memory, best first.
g.V().has('person', 'name', 'Ana')
     .out('authored')
     .semanticSearch('content', 'agent memory', 3)
     .values('title')
```

## 5.1 The steps

| Step | Keeps | Needs |
|---|---|---|
| `textSearch(key, query)`<br>`textSearch(key, query, k)` | full-text search: elements whose `key` matches the words of `query` | `key` is a `string` property with `.index(fulltext)` |
| `semanticSearch(key, text, k)` | the `k` elements whose `key` is closest in meaning to `text` | `key` is a `string` property with `.index(semantic, ...)` |
| `vectorSearch(key, vector, k)` | the `k` elements whose `key` is closest to `vector` | `key` is a `vector(n)` property, and `vector` has `n` numbers |

- `key` is a string literal or a parameter.
- `query` and `text` are strings.
- `vector` is a list of numbers, or a parameter bound to one.
- `k` is a positive whole number, or a parameter bound to one. An argument that breaks these rules is refused with
  `type_mismatch`. It is never coerced or replaced with a default.

When `key` names a property that the labels in reach declare, but without the index the step needs, the statement is
refused with `not_indexed`. When `vectorSearch` names a property that is not a vector, the statement is refused with
`type_mismatch`.

## 5.2 What a search step does

A search step is evaluated over the traversers that reach it, and only over those.

1. It scores each traverser's element for relevance to the query. Higher is more relevant. Scores are comparable
   within one search step. Their scale is implementation-defined.
2. It keeps the traversers whose element matches. For `textSearch`, an element whose property matches none of the
   words is not kept. For `semanticSearch` and `vectorSearch`, every element that has the property can be ranked.
3. When `k` is given, it keeps at most the `k` most relevant. Ties at the cut are broken in an implementation-defined
   way.
4. It emits the kept traversers in order of relevance, most relevant first. Steps that only filter, such as `has()`,
   `limit()` and `dedup()`, keep that order.

`k` counts among the traversers that reached the step. In the example above, `k` = 3 means the three best of Ana's
documents. It never means the three best documents in the graph that happen to be Ana's.

`g.V().semanticSearch('bio', 'graph databases', 10)` searches every vertex, because every vertex reaches the step.

An element without the property is not kept.

For `semanticSearch`, the implementation turns `text` into a vector with the model the semantic index names, or with
its own model when the index names none.

## 5.3 The score

A search step gives each traverser it keeps a **score**: the relevance from step 1. The score belongs to the traverser.

- **It carries forward.** The score stays with the traverser through the steps that follow, hops included. After
  `semanticSearch(...).out('authored')`, each traverser still has the score of the person it came from.
- **A later search replaces it.** A second search step scores the traversers that reach it afresh.
- **Each traverser keeps its own.** `union()`, `coalesce()` and the other branching steps do not merge scores.
  Where branches reach the same element, each traverser keeps the score it has. `dedup()` keeps the first traverser
  of each element, which after a search is the most relevant one.
- **No search, no score.** A traverser that has passed no search step has no score.

`score()` maps a traverser to its score, as a number. A traverser with no score yields nothing, as `values()` does for
a missing property:

```groovy
g.V().semanticSearch('bio', 'likes graphs', 20)
     .order().by(score(), desc)
     .limit(5)
     .project('name', 'score').by('name').by(score())
```

## 5.4 Searching in nested traversals

A search step inside an anonymous traversal works on that traversal's traversers, which start on the element they
were given. This keeps the people who wrote at least one document about graphs:

```groovy
g.V().hasLabel('person').where(__.out('authored').textSearch('content', 'graphs'))
```
