# Contributing to Gremlin++

Thank you for helping. Gremlin++ is a language standard, so every change to it comes in three parts that move
together:

1. **The spec** (`spec/`): the words that say what the change means.
2. **The grammar** (`grammar/`), when the syntax changes. Edit `grammar/gremlinpp-rules.g4`,
   `grammar/gremlinpp-tokens.g4` or `scripts/build_grammar.py`, never `GremlinPP.g4` itself. Then run
   `python3 scripts/build_grammar.py` and regenerate both parsers.
3. **Conformance cases** (`conformance/cases/`) that pin the change. A case must fail before the change and pass
   after it, in both reference parsers.

## Working on the reference parsers

```sh
cd parsers/typescript && npm install && npm run generate && npm test
cd parsers/python && pip install -e . pytest && pytest
```

Both parsers must pass the whole conformance suite. If they disagree, the spec decides. If the spec is unclear, open
an issue first.

## Pull requests

- One change per pull request, with the spec text, the grammar and the cases together.
- Explain the change in plain words in the description: what an agent can do afterwards that it could not before.
- Never delete a conformance case to make a parser pass. Fix the case if it is wrong, and say why.

## Reporting a problem

Open an issue with:
- the statement;
- the schema, if any;
- what you expected;
- what you got.

Report security issues privately, as [SECURITY.md](SECURITY.md) describes.
