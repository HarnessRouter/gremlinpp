"""The canonical JSON form of a Gremlin++ schema (spec/03-schema.md, spec/schema.json): compiling and checking it."""

from __future__ import annotations

import math
import re
from typing import Any, Callable, Dict, List, Literal, NamedTuple, Optional, Tuple, TypedDict, Union

from antlr4 import ParserRuleContext

from ._stringify import MISSING, stringify, template_text
from .literal import NOT_PLAIN, literal_value, number_value, string_value
from .parse import parse_text
from .refusal import Refusal, refusal

DataType = Literal["string", "integer", "double", "boolean", "datetime", "json", "file", "vector"]

#: A semantic index names its dimensions and, optionally, the embedding model; the model string is opaque here.
Index = Union[Literal["fulltext"], Dict[str, Any]]


class PropertyDef(TypedDict, total=False):
    type: DataType  # always present
    #: Required for, and only for, type "vector".
    dimensions: int
    required: bool
    default: Any
    indexes: List[Index]


class VertexLabel(TypedDict, total=False):
    description: str
    properties: Dict[str, PropertyDef]


class EdgeLabel(VertexLabel, total=False):
    #: Each pair is [from vertex label, to vertex label].
    connect: List[List[str]]


class Schema(TypedDict):
    gremlinpp: Literal["0.1"]
    vertexLabels: Dict[str, VertexLabel]
    edgeLabels: Dict[str, EdgeLabel]


class CompiledSchema(NamedTuple):
    """What compile_schema gives: the schema, or None when there are refusals."""

    schema: Optional[Schema]
    refusals: List[Refusal]


DATA_TYPES: Tuple[str, ...] = ("string", "integer", "double", "boolean", "datetime", "json", "file", "vector")
RESERVED_KEYS: Tuple[str, ...] = ("id", "label")

_ISO_DATETIME = re.compile(
    r"([0-9]{4})-([0-9]{2})-([0-9]{2})"
    r"(?:T([0-9]{2}):([0-9]{2})(?::([0-9]{2})(\.[0-9]+)?)?(Z|[+-]([0-9]{2}):?([0-9]{2}))?)?"
)
_DAYS = (31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31)


def _is_datetime(text: str) -> bool:
    """An ISO 8601 date or date-time naming a real moment: a day its month has, a time of day (24:00 only as the end
    of a day) and an offset under 24 hours."""
    m = _ISO_DATETIME.fullmatch(text)
    if not m:
        return False
    y, mo, d, h, mi, s, frac, _tz, oh, om = m.groups()
    year, month, day = int(y), int(mo), int(d)
    leap = year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)
    if not 1 <= month <= 12 or not 1 <= day <= (29 if month == 2 and leap else _DAYS[month - 1]):
        return False
    if h is not None:
        hour, minute, second = int(h), int(mi), int(s) if s is not None else 0
        if minute > 59 or second > 59 or hour > 24:
            return False
        if hour == 24 and (minute or second or (frac and re.search("[1-9]", frac))):
            return False
    if oh is not None and (int(oh) > 23 or int(om) > 59):
        return False
    return True


def _is_number(x: Any) -> bool:
    return isinstance(x, (int, float)) and not isinstance(x, bool)


def _is_finite(x: Any) -> bool:
    return _is_number(x) and (isinstance(x, int) or math.isfinite(x))


def _is_integer(x: Any) -> bool:
    """A whole number: 3 or 3.0, never a boolean."""
    return _is_number(x) and (isinstance(x, int) or (math.isfinite(x) and x.is_integer()))


def _is_list(x: Any) -> bool:
    return isinstance(x, (list, tuple))


def value_fits(value: Any, prop: PropertyDef) -> bool:
    """Whether a plain value fits a property's declared type."""
    t = prop.get("type")
    if t == "string":
        return isinstance(value, str)
    if t == "integer":
        return _is_integer(value)
    if t == "double":
        return _is_finite(value)
    if t == "boolean":
        return isinstance(value, bool)
    if t == "datetime":
        return isinstance(value, str) and _is_datetime(value)
    if t == "json":
        return True
    if t == "file":
        # A file property refers to a stored file; how one is written is implementation-defined, so no plain value
        # is a file reference here.
        return False
    if t == "vector":
        dims = prop.get("dimensions")
        return _is_list(value) and _is_number(dims) and len(value) == dims and all(_is_finite(x) for x in value)
    return False


def describe_type(prop: PropertyDef) -> str:
    return f"vector({template_text(prop.get('dimensions', MISSING))})" if prop.get("type") == "vector" else str(prop.get("type"))


def _an(word: str) -> str:
    return "an" if re.match("[aeiou]", word, re.IGNORECASE) else "a"


def _at(ctx: ParserRuleContext) -> Tuple[int, int]:
    start = ctx.start
    return (start.line if start is not None else 1, (start.column if start is not None else 0) + 1)


def compile_schema(text: str) -> CompiledSchema:
    """Compile schema statements (text DDL) into the canonical JSON form, then check it."""
    parsed = parse_text(text)
    if parsed.refusals:
        return CompiledSchema(None, parsed.refusals)
    schema: Schema = {"gremlinpp": "0.1", "vertexLabels": {}, "edgeLabels": {}}
    refusals: List[Refusal] = []
    for q in parsed.tree.query():
        s = q.schemaStatement()
        if s is None:
            if q.emptyQuery() is not None:
                continue
            refusals.append(
                refusal("schema_error", "Only schema statements can define a schema; this is a query.", _at(q), "Send queries to the validator, and schema statements here.")
            )
            continue
        _add_statement(schema, s, refusals)
    if refusals:
        return CompiledSchema(None, refusals)
    checked = check_schema(schema)
    return CompiledSchema(None, checked) if checked else CompiledSchema(schema, [])


def _add_statement(schema: Schema, s: Any, refusals: List[Refusal]) -> None:
    v = s.vertexLabelDefinition()
    e = s.edgeLabelDefinition()
    d = v if v is not None else e
    name = string_value(d.stringLiteral().getText())
    if name in schema["vertexLabels"] or name in schema["edgeLabels"]:
        refusals.append(refusal("schema_error", f"Label '{name}' is declared more than once.", _at(d), f"Declare '{name}' in one statement, with all of its properties."))
        return
    label: Dict[str, Any] = {"properties": {}}
    for m in d.labelMember():
        dc = m.descriptionClause()
        if dc is not None:
            label["description"] = string_value(dc.stringLiteral().getText())
        p = m.propertyDefinition()
        if p is not None:
            _add_property(name, label, p, refusals)
    if e is not None:
        edge: Dict[str, Any] = {}
        if "description" in label:
            edge["description"] = label["description"]
        edge["connect"] = [[string_value(c.stringLiteral(0).getText()), string_value(c.stringLiteral(1).getText())] for c in e.connectClause()]
        edge["properties"] = label["properties"]
        schema["edgeLabels"][name] = edge  # type: ignore[assignment]
    else:
        schema["vertexLabels"][name] = label  # type: ignore[assignment]


def _canonical_number(v: Any) -> Any:
    """A default as the canonical JSON form writes it: JSON has one kind of number, so 2.0 is 2."""
    if isinstance(v, float) and v.is_integer() and abs(v) < 2**53:
        return int(v)
    if isinstance(v, list):
        return [_canonical_number(x) for x in v]
    return v


def _add_property(label_name: str, label: Dict[str, Any], p: Any, refusals: List[Refusal]) -> None:
    key = string_value(p.stringLiteral().getText())
    if key in label["properties"]:
        refusals.append(
            refusal("schema_error", f"Property '{key}' is declared twice on '{label_name}'.", _at(p), f"Declare '{key}' once and chain its .required(), .default() and .index() after it.")
        )
        return
    dt = p.dataType()
    typ = "vector" if dt.K_VECTOR() is not None else dt.getText()
    prop: Dict[str, Any] = {"type": typ}
    if typ == "vector":
        prop["dimensions"] = number_value(dt.integerLiteral().getText())
    for m in p.propertyModifier():
        if m.K_REQUIRED() is not None:
            prop["required"] = True
        elif m.K_DEFAULT() is not None:
            lit = literal_value(m.genericLiteral())
            if lit is NOT_PLAIN:
                refusals.append(
                    refusal("schema_error", f"The default of '{label_name}.{key}' is not a plain value.", _at(m), "A default is a string, number, boolean, null, datetime('...') or a list of those.")
                )
                continue
            prop["default"] = _canonical_number(lit)
        elif m.K_INDEX() is not None:
            k = m.indexKind()
            idx: Index = "fulltext"
            if k.K_FULLTEXT() is None:
                idx = {"semantic": number_value(k.integerLiteral().getText())}
                model = k.stringLiteral()
                if model is not None:
                    idx["model"] = string_value(model.getText())
            prop.setdefault("indexes", []).append(idx)
    label["properties"][key] = prop


def check_schema(obj: Any) -> List[Refusal]:
    """Check a schema in its canonical JSON form; every problem is a schema_error naming its path."""
    out: List[Refusal] = []

    def bad(path: str, msg: str, hint: Optional[str] = None) -> None:
        out.append(refusal("schema_error", f"{path}: {msg}", None, hint))

    if not isinstance(obj, dict):
        bad("schema", "is not an object")
        return out
    if "gremlinpp" in obj and obj["gremlinpp"] != "0.1":
        bad("gremlinpp", f"version {stringify(obj['gremlinpp'])} is not one this validator knows", 'Use "0.1".')
    vl = obj.get("vertexLabels")
    el = obj.get("edgeLabels")
    vl = {} if vl is None else vl
    el = {} if el is None else el
    if not isinstance(vl, dict):
        bad("vertexLabels", "is not an object")
    if not isinstance(el, dict):
        bad("edgeLabels", "is not an object")
    if not isinstance(vl, dict) or not isinstance(el, dict):
        return out
    for name in vl:
        if name in el:
            bad(f"edgeLabels.{name}", "is also a vertex label", "A label names either vertices or edges, not both.")
    for kind, labels in (("vertexLabels", vl), ("edgeLabels", el)):
        for name, d in labels.items():
            path = f"{kind}.{name}"
            if name == "":
                bad(path, "a label name is empty")
            if not isinstance(d, dict):
                bad(path, "is not an object")
                continue
            if "description" in d and not isinstance(d["description"], str):
                bad(f"{path}.description", "is not a string")
            props = d.get("properties")
            props = {} if props is None else props
            if not isinstance(props, dict):
                bad(f"{path}.properties", "is not an object")
            else:
                for key, p in props.items():
                    _check_property(f"{path}.properties.{key}", key, p, bad)
            if kind == "edgeLabels":
                c = d.get("connect")
                if not _is_list(c) or len(c) == 0:
                    bad(f"{path}.connect", "an edge label must connect at least one pair of vertex labels", f"Add .connect('from', 'to') to '{name}'.")
                    continue
                for i, pair in enumerate(c):
                    if not _is_list(pair) or len(pair) != 2 or any(not isinstance(x, str) for x in pair):
                        bad(f"{path}.connect[{i}]", "is not a [from, to] pair of label names")
                        continue
                    for end in pair:
                        if end not in vl:
                            bad(f"{path}.connect[{i}]", f"'{end}' is not a declared vertex label", f"Declare schema.vertexLabel('{end}') or connect a declared one.")
    return out


def _check_property(path: str, key: str, p: Any, bad: Callable[..., None]) -> None:
    if key in RESERVED_KEYS:
        bad(path, f"'{key}' is reserved for the element's own {key}", "Pick another property name.")
    if not isinstance(p, dict):
        bad(path, "is not an object")
        return
    t = p.get("type", MISSING)
    if not (isinstance(t, str) and t in DATA_TYPES):
        bad(f"{path}.type", f"{stringify(t)} is not a type", f"Use one of: {', '.join(DATA_TYPES)}.")
        return
    if t == "vector":
        dims = p.get("dimensions", MISSING)
        if not _is_integer(dims) or dims < 1:
            bad(f"{path}.dimensions", "a vector needs a positive whole number of dimensions", "Write vector(n), for example vector(768).")
    elif "dimensions" in p:
        bad(f"{path}.dimensions", "only a vector has dimensions")
    if "required" in p and not isinstance(p["required"], bool):
        bad(f"{path}.required", "is not true or false")
    if "default" in p and t == "file":
        bad(f"{path}.default", "a file property cannot have a default")
    elif "default" in p and not value_fits(p["default"], p):
        described = describe_type(p)
        bad(f"{path}.default", f"{stringify(p['default'])} is not {_an(described)} {described}")
    if "indexes" in p:
        indexes = p["indexes"]
        if not _is_list(indexes):
            bad(f"{path}.indexes", "is not a list")
            return
        seen: Dict[str, None] = {}
        for i, idx in enumerate(indexes):
            ip = f"{path}.indexes[{i}]"
            if isinstance(idx, str) and idx == "fulltext":
                tag = "fulltext"
            elif isinstance(idx, dict) and "semantic" in idx and all(k in ("semantic", "model") for k in idx):
                tag = "semantic"
                sem = idx["semantic"]
                if not _is_integer(sem) or sem < 1:
                    bad(ip, "a semantic index needs a positive whole number of dimensions", "Write .index(semantic, n), for example .index(semantic, 768).")
                if "model" in idx and (not isinstance(idx["model"], str) or not idx["model"]):
                    bad(f"{ip}.model", "is not a model name", "Name the embedding model as a non-empty string, or leave it out.")
            else:
                bad(ip, f"{stringify(idx)} is not an index", 'Use "fulltext" or {"semantic": n, "model": "name"} (model optional).')
                continue
            if tag in seen:
                bad(ip, f"the {tag} index is declared twice")
            seen[tag] = None
            if t != "string":
                bad(
                    ip,
                    f"a {tag} index needs a string property, and this one is {describe_type(p)}",
                    "A vector property is searched with vectorSearch and needs no index." if t == "vector" else None,
                )
