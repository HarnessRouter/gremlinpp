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


def load_cases() -> list:
    params = []
    for file in sorted((ROOT / "cases").glob("*.json")):
        suite = json.loads(file.read_text(encoding="utf-8"))
        for c in suite["cases"]:
            params.append(pytest.param(file.name, suite.get("schema"), c, id=f"{c['id']}: {c['about']}"))
    return params


@pytest.mark.parametrize("file,schema_name,case", load_cases())
def test_case(file: str, schema_name: Any, case: dict) -> None:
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
