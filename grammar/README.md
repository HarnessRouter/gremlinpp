# The Gremlin++ grammar

`GremlinPP.g4` is the normative grammar of Gremlin++ 0.1. Do not edit it by hand: it is generated.

| File | |
|---|---|
| `upstream/Gremlin-3.8.3.g4` | Apache TinkerPop 3.8.3's grammar, byte for byte |
| `gremlinpp-rules.g4` | The parser rules Gremlin++ adds: search steps, `score()`, `file()`, schema statements |
| `gremlinpp-tokens.g4` | The keywords Gremlin++ adds |
| `../scripts/build_grammar.py` | Applies the edits to the upstream grammar (each anchored, each checked) and writes `GremlinPP.g4` |
| `GremlinPP.g4` | The result |

```sh
python3 scripts/build_grammar.py
```

The edits to TinkerPop's grammar are few, and each is marked `Gremlin++` in the output:
- the grammar is renamed `GremlinPP`;
- a `variable` is a `$name` parameter instead of a bare identifier;
- the `Parameter` token is defined before `Identifier`;
- `query` gains `schemaStatement`;
- `traversalMethod` gains the new steps;
- `keyword` gains the new words.

Everything else is TinkerPop's, so every TinkerPop 3.8.3 traversal still parses.
