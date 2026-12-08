# gremlinpp

The reference parser and validator for [Gremlin++](../../spec/) 0.1, an agent-native graph vector query language, in Python.
It behaves like the TypeScript package in [../typescript](../typescript): the same refusal kinds, the same canonical
schema JSON and the same parameter JSON Schemas, checked by the same conformance suite.

```sh
pip install gremlinpp
```

Python 3.10 or later. The one dependency is `antlr4-python3-runtime`.

## compile_schema(text)

Schema statements to the canonical JSON form. Returns `(schema, refusals)`; `schema` is `None` when there are refusals.

```python
from gremlinpp import compile_schema

schema, refusals = compile_schema("""
  schema.vertexLabel('person').property('name', string).required().property('bio', string).index(semantic, 768);
  schema.vertexLabel('document').property('title', string).required().property('content', string).index(fulltext);
  schema.edgeLabel('authored').connect('person', 'document');
""")
schema["edgeLabels"]  # {'authored': {'connect': [['person', 'document']], 'properties': {}}}
```

## validate(text, schema=None, bindings=None)

One statement, checked against the schema and the bindings. Returns a result with `ok`, `refusals` and `parameters`;
each parameter has `name`, `type`, `schema` (a JSON Schema, ready to be a tool's input schema), `line` and `column`.

```python
from gremlinpp import validate

result = validate(
    "g.V().has('person', 'name', $name).out('authored').textSearch('content', $q, $k).values('title')",
    schema=schema,
    bindings={"name": "Ana", "q": "agent memory", "k": 3},
)
result.ok          # True
result.parameters  # [Parameter(name='name', type='string', schema={'type': 'string'}, line=1, column=29), ...]

# Without bindings, parameters are listed, not checked.
[p.schema for p in validate("g.V().semanticSearch('bio', $q, $k)", schema=schema).parameters]
# [{'type': 'string'}, {'type': 'integer', 'minimum': 1}]
```

## check_schema(obj)

Refusals for a schema already in canonical form, for example one loaded from JSON.

```python
from gremlinpp import check_schema

[r.message for r in check_schema({"vertexLabels": {"a": {"properties": {"x": {"type": "float"}}}}})]
# ['vertexLabels.a.properties.x.type: "float" is not a type']
```

Each refusal has `kind`, `message`, and optionally `line`, `column` and `hint`; `to_dict()` gives the fields it has.
A caller decides by `kind`. See [spec/07-refusals.md](../../spec/07-refusals.md).

## Development

```sh
python -m venv .venv && .venv/bin/pip install -e . pytest
.venv/bin/pytest   # the shared conformance suite in ../../conformance
```

The parser in `src/gremlinpp/generated` is generated from `../../grammar/GremlinPP.g4` with antlr-ng (no Java needed).
From `../typescript`:

```sh
npx antlr-ng -Dlanguage=Python3 -o ../python/src/gremlinpp/generated --generate-visitor true \
  --generate-listener false --exact-output-dir true ../../grammar/GremlinPP.g4
```

License: Apache-2.0.
