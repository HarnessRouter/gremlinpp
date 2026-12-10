"""Runs the shared conformance suite (../../conformance) against this package, with the TypeScript runner's semantics:
kinds compare as sorted sets, `at` is the first refusal's position, `schema` is a deep-equal of the compiled canonical
form, and `parameters` maps name to JSON Schema, with anyOf/allOf members order-normalized."""

from __future__ import annotations

import functools
import json
from pathlib import Path
from typing import Any

import pytest

from gremlinpp import check_schema, compile_schema, validate

ROOT = Path(__file__).resolve().parents[3] / "conformance"


def normalize(x: Any) -> Any:
    """Sort anyOf/allOf members so two implementations that list them in another order still compare equal. A whole
    float becomes an int, since JSON (and the TypeScript runner) does not tell 4.0 from 4."""
    if isinstance(x, list):
        return [normalize(v) for v in x]
    if isinstance(x, dict):
        out = {}
        for k in sorted(x):
            v = normalize(x[k])
            if k in ("anyOf", "allOf") and isinstance(v, list):
                v = sorted(v, key=lambda m: json.dumps(m, sort_keys=True))
            out[k] = v
        return out
    if isinstance(x, float) and x.is_integer():
        return int(x)
    return x


def same(a: Any, b: Any) -> bool:
    """A strict deep-equal, like node's assert.deepStrictEqual on JSON values: true is not 1."""
    return json.dumps(normalize(a), sort_keys=True) == json.dumps(normalize(b), sort_keys=True)


def schema_text(name: str) -> str:
    return (ROOT / "schemas" / f"{name}.gpp").read_text(encoding="utf-8")


@functools.lru_cache(maxsize=None)
def suite_schema(name: str) -> Any:
    compiled = compile_schema(schema_text(name))
    assert compiled.refusals == [], f"schema {name} must compile: {[r.to_dict() for r in compiled.refusals]}"
    return compiled.schema


#: The refusal kinds an implementation reports while running a statement (7.3); a validator cannot report these.
RUNTIME_KINDS = {"not_found", "conflict", "unsupported", "limit_exceeded"}


def static_kinds(e: dict) -> list:
    """The static refusals an expectation names: all a validator can check of a results case."""
    return sorted({k for k in e.get("refusals") or [] if k not in RUNTIME_KINDS})


def graph_statements(graph: dict) -> list:
    """Statements that would write a graph file's elements, so the validator can check the graph fits its schema."""

    def props(p: Any) -> str:
        return "".join(f".property({json.dumps(k)}, {json.dumps(v, ensure_ascii=False)})" for k, v in (p or {}).items())

    label_of = {v["id"]: v["label"] for v in graph["vertices"]}
    return [f"g.addV({json.dumps(v['label'])}){props(v.get('properties'))}" for v in graph["vertices"]] + [
        f"g.V().hasLabel({json.dumps(label_of.get(e['from']))}).addE({json.dumps(e['label'])})"
        f".to(__.V().hasLabel({json.dumps(label_of.get(e['to']))})){props(e.get('properties'))}"
        for e in graph["edges"]
    ]


def load_suites() -> list:
    return [(file.name, json.loads(file.read_text(encoding="utf-8"))) for file in sorted((ROOT / "cases").glob("*.json"))]


def load_cases() -> list:
    params = []
    for name, suite in load_suites():
        for c in suite["cases"]:
            params.append(pytest.param(name, suite.get("schema"), suite.get("graph"), c, id=f"{c['id']}: {c['about']}"))
    return params


def load_graphs() -> list:
    return [pytest.param(name, suite.get("schema"), suite["graph"], id=f"{name}: graph {suite['graph']}") for name, suite in load_suites() if suite.get("graph") is not None]


@pytest.mark.parametrize("file,schema_name,graph_name", load_graphs())
def test_graph_fits_schema(file: str, schema_name: Any, graph_name: str) -> None:
    """A results file names a graph its cases run on. This package does not run statements, so it checks the graph fits
    the schema, and of each case only the static refusals."""
    graph = json.loads((ROOT / "graphs" / f"{graph_name}.json").read_text(encoding="utf-8"))
    assert graph["schema"] == schema_name
    ids = [x["id"] for x in graph["vertices"] + graph["edges"]]
    assert len(set(ids)) == len(ids), "every id is unique"
    vertex_ids = {v["id"] for v in graph["vertices"]}
    for e in graph["edges"]:
        assert e["from"] in vertex_ids and e["to"] in vertex_ids, f"edge {e['id']} joins two vertices of the graph"
    for statement in graph_statements(graph):
        refusals = validate(statement, schema=suite_schema(schema_name)).refusals
        assert refusals == [], f"{statement}: {[r.to_dict() for r in refusals]}"


@pytest.mark.parametrize("file,schema_name,graph_name,case", load_cases())
def test_case(file: str, schema_name: Any, graph_name: Any, case: dict) -> None:
    schema = suite_schema(schema_name) if schema_name else None
    compiled = None
    parameters = None
    if case.get("ddl") is not None or case.get("ddlFile") is not None:
        compiled = compile_schema(case["ddl"] if case.get("ddl") is not None else schema_text(case["ddlFile"]))
        refusals = compiled.refusals
    elif "schemaJson" in case:
        refusals = check_schema(case["schemaJson"])
    else:
        r = validate(case["query"], schema=schema, bindings=case.get("bindings"))
        refusals = r.refusals
        parameters = r.parameters
    shown = json.dumps([r.to_dict() for r in refusals], ensure_ascii=False)
    kinds = sorted({r.kind for r in refusals})
    e = case["expect"]
    if graph_name is not None:
        choices = [static_kinds(a) for a in e.get("anyOf") or [e]]
        assert kinds in choices, f"refusals: {shown}, expected one of {choices}"
    else:
        if e.get("ok"):
            assert kinds == [], f"expected no refusal, got {shown}"
        if e.get("refusals") is not None:
            assert kinds == sorted(set(e["refusals"])), f"refusals: {shown}"
    if e.get("at") is not None:
        first = refusals[0] if refusals else None
        got_at = {"line": getattr(first, "line", None), "column": getattr(first, "column", None)}
        assert got_at == e["at"], f"position of {shown}"
    if e.get("schema") is not None:
        got_schema = compiled.schema if compiled is not None else None
        assert same(got_schema, e["schema"]), f"schema: {json.dumps(got_schema)}"
    if e.get("parameters") is not None:
        got = {p.name: p.schema for p in (parameters or [])}
        assert same(got, e["parameters"]), f"parameters: {json.dumps(got)}"
    for r in refusals:
        assert isinstance(r.message, str)
        assert len(r.message) > 0, "every refusal has a message"
