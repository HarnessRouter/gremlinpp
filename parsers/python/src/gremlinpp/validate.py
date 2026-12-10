"""Validating one Gremlin++ statement: syntax, parameters and, given a schema, labels, properties, value types, search
indexes and edge connections."""

from __future__ import annotations

import re
from dataclasses import dataclass, field
from typing import Any, Dict, Iterable, List, Mapping, Optional, Tuple

from antlr4 import ParserRuleContext
from antlr4.tree.Tree import TerminalNode

from ._stringify import stringify
from .generated.GremlinPPParser import GremlinPPParser as P
from .literal import NOT_PLAIN, literal_value
from .parse import parse_text
from .refusal import Refusal, closest, refusal
from .schema import RESERVED_KEYS, PropertyDef, Schema, check_schema, compile_schema, describe_type, value_fits
from .schema import _is_finite, _is_integer, _is_list

JsonSchema = Dict[str, Any]


@dataclass
class Expect:
    """What a parameter's value must be, from where it is used.

    kind is one of string, string_or_null, integer, positive_integer, boolean, datetime, map, any, vector, property.
    A vector may name the dimensions it can have; a property expectation names the declarations the value must fit
    one of, and whether a list of such values is also accepted (inside a predicate such as within() or between())."""

    kind: str
    dimensions: Optional[List[int]] = None
    props: List[PropertyDef] = field(default_factory=list)
    or_list: bool = False


@dataclass
class Parameter:
    name: str
    #: The type its value must have, in words (e.g. "string", "positive integer", "vector(768)").
    type: str
    #: The same as a JSON Schema, ready to be an agent tool's input schema for this parameter.
    schema: JsonSchema
    line: int
    column: int

    def to_dict(self) -> Dict[str, Any]:
        return {"name": self.name, "type": self.type, "schema": self.schema, "line": self.line, "column": self.column}


@dataclass
class ValidateResult:
    ok: bool
    refusals: List[Refusal]
    #: Every $name the statement uses, once, with the type its value must have.
    parameters: List[Parameter]

    def to_dict(self) -> Dict[str, Any]:
        return {"ok": self.ok, "refusals": [r.to_dict() for r in self.refusals], "parameters": [p.to_dict() for p in self.parameters]}


# Label sets keep the order labels were found in, so messages read the same as the reference's: a dict with None values
# serves as an ordered set.
Labels = Dict[str, None]


def _labels(names: Iterable[str]) -> Labels:
    return dict.fromkeys(names)


@dataclass
class _Ctx:
    kind: str  # "vertex" | "edge" | "unknown"
    #: The labels the current element can have; None means any label of its kind.
    labels: Optional[Labels]


_UNKNOWN = _Ctx("unknown", None)


@dataclass
class _Use:
    name: str
    expect: Expect
    line: int
    column: int


class _Unset:
    pass


_UNSET: Any = _Unset()


@dataclass
class _Edge:
    label: Optional[str]
    base: _Ctx
    node: ParserRuleContext
    frm: Any = _UNSET  # Optional[Labels] once from() is seen
    to: Any = _UNSET  # Optional[Labels] once to() is seen


@dataclass
class _Write:
    label: str
    kind: str
    keys: Optional[Dict[str, None]]
    node: ParserRuleContext


_EXPAND = {
    P.RULE_stringNullableArgumentVarargs,
    P.RULE_stringNullableLiteralVarargs,
    P.RULE_genericArgumentVarargs,
    P.RULE_genericLiteralVarargs,
    P.RULE_genericLiteralExpr,
}

_BASE_EXPECT = {
    P.RULE_integerArgument: "integer",
    P.RULE_stringArgument: "string",
    P.RULE_stringNullableArgument: "string_or_null",
    P.RULE_booleanArgument: "boolean",
    P.RULE_dateArgument: "datetime",
    P.RULE_genericMapArgument: "map",
    P.RULE_genericMapNullableArgument: "map",
    P.RULE_genericArgument: "any",
}

#: Steps that keep the element a traverser is on, so the label context stays as it was.
_KEEPS = {
    "limit", "range", "tail", "skip", "dedup", "order", "by", "as", "where", "filter", "not", "and", "or", "sample",
    "simplePath", "cyclicPath", "barrier", "identity", "sideEffect", "aggregate", "emit", "times", "until", "coin",
    "timeLimit", "hasId", "with", "fail",
}
_READS_KEYS = {"values", "properties", "valueMap", "elementMap", "propertyMap"}
#: The text predicates: they compare text, so the property they test must be a string.
_TEXT_PREDICATES = {"startingWith", "notStartingWith", "endingWith", "notEndingWith", "containing", "notContaining", "regex", "notRegex"}
#: The T tokens that test a property, by its key or its value, and never an element.
_PROPERTY_TOKENS = {"key", "value"}

#: Direction.from is OUT and Direction.to is IN.
_DIRECTIONS = {"out": "out", "in": "in", "both": "both", "from": "out", "to": "in"}


def article(word: str) -> str:
    """"a string", "an integer": the word with its article."""
    return f"an {word}" if re.match("[aeiou]", word, re.IGNORECASE) else f"a {word}"


def _at(ctx: ParserRuleContext) -> Tuple[int, int]:
    start = ctx.start
    return (start.line if start is not None else 1, (start.column if start is not None else 0) + 1)


def _rules(node: Any) -> List[ParserRuleContext]:
    if not isinstance(node, ParserRuleContext):
        return []
    return [c for c in (node.children or []) if isinstance(c, ParserRuleContext)]


def _step_name(method: ParserRuleContext) -> str:
    t = next((c for c in (method.children or []) if isinstance(c, TerminalNode)), None)
    return t.getText() if t is not None else ""


def _args_of(method: ParserRuleContext) -> List[ParserRuleContext]:
    """The arguments of a step: its rule children, with vararg lists spread out."""
    out: List[ParserRuleContext] = []

    def add(c: ParserRuleContext) -> None:
        if c.getRuleIndex() in _EXPAND:
            for k in _rules(c):
                add(k)
        else:
            out.append(c)

    for c in _rules(method):
        add(c)
    return out


def _only_child_chain(arg: Optional[ParserRuleContext], rule: int) -> Optional[ParserRuleContext]:
    c = arg
    while c is not None:
        if c.getRuleIndex() == rule:
            return c
        kids = _rules(c)
        if len(kids) != 1:
            return None
        c = kids[0]
    return None


def _variable_of(arg: Optional[ParserRuleContext]) -> Optional[ParserRuleContext]:
    """The variable (a $name) an argument consists of, if it is one."""
    return _only_child_chain(arg, P.RULE_variable)


def _nested_of(arg: Optional[ParserRuleContext]) -> Optional[ParserRuleContext]:
    return _only_child_chain(arg, P.RULE_nestedTraversal)


def _str_of(arg: Optional[ParserRuleContext]) -> Optional[str]:
    v = literal_value(arg)
    return v if isinstance(v, str) else None


def _arg(args: List[ParserRuleContext], i: int) -> Optional[ParserRuleContext]:
    return args[i] if i < len(args) else None


def _chain_steps(chain: Any) -> List[ParserRuleContext]:
    out: List[ParserRuleContext] = []
    c = chain
    while c is not None:
        out.append(_rules(c.traversalMethod())[0])
        c = c.chainedTraversal()
    out.reverse()
    return out


def _predicate_name(leaf: ParserRuleContext) -> str:
    """The name of a predicate, from its rule: traversalPredicate_within is "within"."""
    return re.sub(r"^traversalPredicate_", "", P.ruleNames[leaf.getRuleIndex()])


def _predicate_leaves(p: ParserRuleContext) -> List[ParserRuleContext]:
    """The predicates a P is made of, with and(), or(), negate() and not() taken apart."""
    kids = _rules(p)
    if len(kids) == 1 and kids[0].getRuleIndex() != P.RULE_traversalPredicate:
        leaf = kids[0]
        if leaf.getRuleIndex() == P.RULE_traversalPredicate_not:
            return [x for k in _rules(leaf) for x in _predicate_leaves(k)]
        return [leaf]
    return [x for k in kids if k.getRuleIndex() == P.RULE_traversalPredicate for x in _predicate_leaves(k)]


def _label_names_of(p: ParserRuleContext) -> Optional[List[str]]:
    """The labels a label predicate keeps, when it is one within() or eq() of literal names; otherwise None."""
    kids = _rules(p)
    if len(kids) != 1 or kids[0].getRuleIndex() == P.RULE_traversalPredicate:
        return None
    if _predicate_name(kids[0]) not in ("within", "eq"):
        return None
    names = [_str_of(a) for a in _args_of(kids[0])]
    return names if names and all(n is not None for n in names) else None  # type: ignore[return-value]


def _all_variables(node: Any) -> List[ParserRuleContext]:
    """Every variable under node, in document order."""
    out: List[ParserRuleContext] = []
    stack = [node]
    while stack:
        n = stack.pop()
        if not isinstance(n, ParserRuleContext):
            continue
        if n.getRuleIndex() == P.RULE_variable:
            out.append(n)
        stack.extend(reversed(n.children or []))
    return out


class _Checker:
    def __init__(self, schema: Optional[Schema], out: List[Refusal], root: Any) -> None:
        self.schema = schema
        self.out = out
        vl = schema.get("vertexLabels") if schema is not None else None
        el = schema.get("edgeLabels") if schema is not None else None
        self.vl: Dict[str, Any] = vl if vl is not None else {}
        self.el: Dict[str, Any] = el if el is not None else {}
        self.uses: Dict[int, _Use] = {}
        for v in _all_variables(root):
            parent = v.parentCtx
            rule = parent.getRuleIndex() if parent is not None else -1
            base = "vector" if rule == P.RULE_vectorArgument else _BASE_EXPECT.get(rule, "any")
            line, column = _at(v)
            self.uses[id(v)] = _Use(v.getText()[1:], Expect(base), line, column)

    def _refine(self, v: Optional[ParserRuleContext], expect: Expect) -> None:
        u = self.uses.get(id(v)) if v is not None else None
        if u is not None:
            u.expect = expect

    def _labels_of(self, kind: str) -> List[str]:
        if self.schema is None:
            return []
        if kind == "vertex":
            return list(self.vl)
        if kind == "edge":
            return list(self.el)
        return [*self.vl, *self.el]

    def _props_of(self, label: str) -> Dict[str, PropertyDef]:
        for labels in (self.vl, self.el):
            d = labels.get(label)
            if isinstance(d, dict) and d.get("properties") is not None:
                return d["properties"]
        return {}

    def _connect(self, edge_label: str) -> List[List[str]]:
        d = self.el.get(edge_label)
        return (d.get("connect") or []) if isinstance(d, dict) else []

    def check_label(self, kind: str, name: str, node: ParserRuleContext) -> bool:
        """Check a label name; True when it is declared (or there is no schema to check against)."""
        if self.schema is None:
            return True
        names = self._labels_of(kind)
        if name in names:
            return True
        near = closest(name, names)
        what = "label" if kind == "unknown" else f"{kind} label"
        hint = f"Did you mean '{near}'?" if near is not None else f"Declared {what}s: {', '.join(names)}." if names else "The schema declares none yet."
        self.out.append(refusal("unknown_label", f"'{name}' is not a declared {what}.", _at(node), hint))
        return False

    def check_key(self, ctx: _Ctx, key: str, node: ParserRuleContext) -> Optional[List[PropertyDef]]:
        """The declarations of a property key on the labels in context; None when unchecked, [] after a refusal."""
        if self.schema is None or ctx.kind == "unknown" or key in RESERVED_KEYS:
            return None
        labels = list(ctx.labels) if ctx.labels is not None else self._labels_of(ctx.kind)
        found = [self._props_of(l)[key] for l in labels if key in self._props_of(l)]
        if found:
            return found
        keys = list(dict.fromkeys(k for l in labels for k in self._props_of(l)))
        near = closest(key, keys)
        where = " or ".join(f"'{l}'" for l in labels) if ctx.labels is not None else f"any {ctx.kind} label"
        hint = f"Did you mean '{near}'?" if near is not None else f"Its properties: {', '.join(keys)}." if keys else "It declares no properties."
        self.out.append(refusal("unknown_property", f"'{key}' is not a property of {where}.", _at(node), hint))
        return []

    def _check_value(self, props: Optional[List[PropertyDef]], arg: Optional[ParserRuleContext], key: str, or_list: bool = False) -> None:
        if not props or arg is None:
            return
        v = _variable_of(arg)
        if v is not None:
            self._refine(v, Expect("property", props=props, or_list=or_list))
            return
        lit = literal_value(arg)
        if lit is not NOT_PLAIN:
            self._check_literal(props, lit, arg, key)

    def _check_literal(self, props: List[PropertyDef], value: Any, node: ParserRuleContext, key: str) -> None:
        if value is None or any(value_fits(value, p) for p in props):
            return
        self.out.append(
            refusal(
                "type_mismatch",
                f"{stringify(value)} is not {article(' or '.join(describe_type(p) for p in props))}, the type of '{key}'.",
                _at(node),
                f"Give '{key}' {article(describe_type(props[0]))} value.",
            )
        )

    def _check_predicate(self, props: Optional[List[PropertyDef]], pred: ParserRuleContext, key: str) -> None:
        """Check a predicate on a property: each value it compares with fits the property's type, and a text predicate
        tests a string."""
        for leaf in _predicate_leaves(pred):
            name = _predicate_name(leaf)
            if name in _TEXT_PREDICATES:
                # Its argument is text whatever the property is, so a parameter here stays a string.
                if props and not any(p.get("type") == "string" for p in props):
                    types = " or ".join(describe_type(p) for p in props)
                    self.out.append(
                        refusal(
                            "type_mismatch",
                            f"{name}() compares text, and '{key}' is {article(types)}.",
                            _at(leaf),
                            f"Compare '{key}' with eq(), gt(), between() or within(), or use {name}() on a string property.",
                        )
                    )
                continue
            if name == "typeOf":
                continue
            for v in _all_variables(leaf):
                self._refine(v, Expect("property", props=props if props is not None else [], or_list=True))
            if not props:
                continue
            for a in _args_of(leaf):
                if _variable_of(a) is not None:
                    continue
                lit = literal_value(a)
                if lit is NOT_PLAIN:
                    continue
                # within(['a', 'b']) takes its values from one list.
                values = lit if _is_list(lit) and name in ("within", "without") else [lit]
                for value in values:
                    self._check_literal(props, value, a, key)

    def _narrow(self, ctx: _Ctx, names: List[str], node: ParserRuleContext) -> _Ctx:
        if ctx.kind != "unknown":
            kind = ctx.kind
        elif self.schema is not None and all(n in self.vl for n in names):
            kind = "vertex"
        elif self.schema is not None and all(n in self.el for n in names):
            kind = "edge"
        else:
            kind = "unknown"
        known = [n for n in names if self.check_label(kind, n, node)]
        if kind == "unknown" or not known:
            return _Ctx(kind, None)
        inter = [n for n in known if n in ctx.labels] if ctx.labels is not None else known
        return _Ctx(kind, _labels(inter if inter else known))

    def _endpoints(self, edges: Optional[Labels], frm: Optional[Labels], direction: str) -> Optional[Labels]:
        """The vertex labels an edge step can reach, arriving at the end `direction` points to."""
        if self.schema is None:
            return None
        out: Labels = {}
        for e in edges if edges is not None else self.el:
            for f, t in self._connect(e):
                if direction in ("out", "both") and (frm is None or f in frm):
                    out[t] = None
                if direction in ("in", "both") and (frm is None or t in frm):
                    out[f] = None
        return out

    def _edge_labels_arg(self, args: List[ParserRuleContext]) -> Optional[Labels]:
        names = [_str_of(a) for a in args]
        if not names or any(n is None for n in names):
            return None
        known = [n for n, a in zip(names, args) if self.check_label("edge", n, a)]  # type: ignore[arg-type]
        return _labels(known) if known else None  # type: ignore[arg-type]

    def _hop(self, ctx: _Ctx, direction: str, args: List[ParserRuleContext], node: ParserRuleContext, to_edge: bool) -> _Ctx:
        edges = self._edge_labels_arg(args)
        if ctx.kind != "vertex" or self.schema is None:
            return _Ctx("edge", edges) if to_edge else _Ctx("vertex", None)
        usable: Labels = {}
        for e in edges if edges is not None else self.el:
            for f, t in self._connect(e):
                if (direction != "in" and (ctx.labels is None or f in ctx.labels)) or (direction != "out" and (ctx.labels is None or t in ctx.labels)):
                    usable[e] = None
        if edges is not None and ctx.labels is not None and not usable:
            words = {"out": "goes out of", "in": "comes into", "both": "touches"}[direction]
            edge_names = " or ".join(f"'{e}'" for e in edges)
            label_names = " or ".join(f"'{l}'" for l in ctx.labels)
            connects = "; ".join(f"'{e}' " + ", ".join(f"{f} -> {t}" for f, t in self._connect(e)) for e in edges)
            self.out.append(refusal("invalid_connection", f"No {edge_names} edge {words} {label_names}.", _at(node), f"The schema connects {connects}."))
            return _Ctx("edge", edges) if to_edge else _Ctx("vertex", None)
        if to_edge:
            return _Ctx("edge", edges if edges is not None else (usable if ctx.labels is not None else None))
        return _Ctx("vertex", self._endpoints(edges, ctx.labels, direction) if ctx.labels is not None or edges is not None else None)

    def _search(self, name: str, ctx: _Ctx, args: List[ParserRuleContext], node: ParserRuleContext) -> None:
        key = _str_of(_arg(args, 0))
        k_arg = _arg(args, 2)
        if k_arg is not None:
            v = _variable_of(k_arg)
            if v is not None:
                self._refine(v, Expect("positive_integer"))
            else:
                k = literal_value(k_arg)
                if k is not NOT_PLAIN and not (_is_integer(k) and k >= 1):
                    self.out.append(refusal("type_mismatch", f"{name}'s k must be a positive whole number, not {stringify(k)}.", _at(k_arg), "Ask for at least 1 result."))
        props: Optional[List[PropertyDef]] = None
        if key is not None:
            props = self.check_key(ctx, key, args[0])
        if name == "vectorSearch":
            dims = [p.get("dimensions") for p in props if p.get("type") == "vector"] if props is not None else None
            if props and not dims:
                semantic = any(isinstance(i, dict) for p in props for i in (p.get("indexes") or []))
                self.out.append(
                    refusal(
                        "type_mismatch",
                        f"vectorSearch needs a vector property, and '{key}' is {' or '.join(describe_type(p) for p in props)}.",
                        _at(args[0]),
                        f"'{key}' has a semantic index: use semanticSearch('{key}', text, k)." if semantic else "Search a property declared vector(n).",
                    )
                )
            vector_arg = _arg(args, 1)
            v = _variable_of(vector_arg)
            if v is not None:
                self._refine(v, Expect("vector", dimensions=dims if dims else None))
            else:
                lit = literal_value(vector_arg)
                if lit is not NOT_PLAIN and isinstance(lit, list):
                    if not lit:
                        self.out.append(refusal("type_mismatch", "vectorSearch was given an empty vector.", _at(vector_arg), "Pass the query vector's numbers."))  # type: ignore[arg-type]
                    elif dims and len(lit) not in dims:
                        wanted = " or ".join(f"vector({_dim_text(d)})" for d in dims)
                        self.out.append(
                            refusal("type_mismatch", f"The vector has {len(lit)} numbers; '{key}' is {wanted}.", _at(vector_arg), f"Pass {_dim_text(dims[0])} numbers.")  # type: ignore[arg-type]
                        )
            return
        if not props:
            return
        want = "fulltext" if name == "textSearch" else "semantic"
        has = any((i == "fulltext") if want == "fulltext" else isinstance(i, dict) for p in props for i in (p.get("indexes") or []))
        if not has:
            hint = f"Declare .property('{key}', string).index(fulltext)." if want == "fulltext" else f"Declare .property('{key}', string).index(semantic, <dimensions>)."
            self.out.append(refusal("not_indexed", f"{name} needs a {want} index on '{key}', and the schema declares none.", _at(args[0]), hint))

    def walk(self, steps: List[ParserRuleContext], start: _Ctx) -> _Ctx:
        """Walk one chain of steps from a starting context; returns the context after the last step."""
        ctx = start
        edge: Optional[_Edge] = None
        write: Optional[_Write] = None

        def close_edge() -> None:
            nonlocal edge
            if edge is not None and self.schema is not None and edge.label is not None and edge.label in self.el:
                frm = (edge.base.labels if edge.base.kind == "vertex" else None) if edge.frm is _UNSET else edge.frm
                to = None if edge.to is _UNSET else edge.to
                pairs = self._connect(edge.label)
                if frm and to and not any(a == f and b == t for f in frm for t in to for a, b in pairs):
                    self.out.append(
                        refusal(
                            "invalid_connection",
                            f"'{edge.label}' does not connect {' or '.join(frm)} to {' or '.join(to)}.",
                            _at(edge.node),
                            f"'{edge.label}' connects {', '.join(f'{a} -> {b}' for a, b in pairs)}.",
                        )
                    )
            edge = None

        def close_write() -> None:
            nonlocal write
            if write is not None and write.keys is not None and self.schema is not None:
                props = self._props_of(write.label)
                missing = [k for k, p in props.items() if p.get("required") and "default" not in p and k not in write.keys]
                if missing:
                    quoted = ", ".join(f"'{m}'" for m in missing)
                    self.out.append(
                        refusal(
                            "missing_property",
                            f"A new '{write.label}' needs {quoted}, which the schema requires.",
                            _at(write.node),
                            "Add " + "".join(f".property('{m}', <{describe_type(props[m])}>)" for m in missing) + ".",
                        )
                    )
            write = None

        for step in steps:
            name = _step_name(step)
            args = _args_of(step)
            if edge is not None and name not in ("from", "to", "property"):
                close_edge()
            if write is not None and name not in ("property", "from", "to"):
                close_write()
            # Every nested traversal is checked from the element the traverser is on.
            if name not in ("from", "to"):
                for a in args:
                    n = _nested_of(a)
                    if n is not None:
                        self.walk_nested(n, ctx)
            if name == "V":
                ctx = _Ctx("vertex", None)
            elif name == "E":
                ctx = _Ctx("edge", None)
            elif name in ("addV", "addE"):
                kind = "vertex" if name == "addV" else "edge"
                label = _str_of(_arg(args, 0))
                base = ctx
                if not args and self.schema is not None:
                    first_label = (self._labels_of("vertex") or ["label"])[0]
                    self.out.append(
                        refusal("unknown_label", "addV() needs a label: every element of a schemaful graph has a declared label.", _at(step), f"Write addV('{first_label}').")
                    )
                ok = label is not None and self.check_label(kind, label, args[0])
                ctx = _Ctx(kind, _labels([label]) if ok else None)  # type: ignore[list-item]
                if ok:
                    write = _Write(label, kind, {}, step)  # type: ignore[arg-type]
                if name == "addE":
                    edge = _Edge(label if ok else None, base, step)
            elif name in ("from", "to"):
                first = _arg(args, 0)
                if name == "to" and first is not None and first.getRuleIndex() == P.RULE_traversalDirection:
                    d = _DIRECTIONS[re.sub(r"^Direction\.", "", first.getText()).lower()]
                    ctx = self._hop(ctx, d, args[1:], step, False)
                    continue
                n = _nested_of(first)
                if edge is None:
                    if n is not None:
                        self.walk_nested(n, ctx)
                    continue
                end = self.walk_nested(n, edge.base) if n is not None else _UNKNOWN
                labels = end.labels if end.kind == "vertex" else None
                if name == "from":
                    edge.frm = labels
                else:
                    edge.to = labels
            elif name == "hasLabel":
                first = _arg(args, 0)
                if first is not None and first.getRuleIndex() == P.RULE_traversalPredicate:
                    names = _label_names_of(first)
                else:
                    names = [_str_of(a) for a in args]
                if names and all(n is not None for n in names):
                    ctx = self._narrow(ctx, names, step)  # type: ignore[arg-type]
            elif name == "has":
                first = _arg(args, 0)
                if first is not None and first.getRuleIndex() == P.RULE_traversalT:
                    token = re.sub(r"^T\.", "", first.getText())
                    if token == "label":
                        val = _arg(args, 1)
                        label = _str_of(val)
                        if val is not None and val.getRuleIndex() == P.RULE_traversalPredicate:
                            label_names = _label_names_of(val)
                        else:
                            label_names = [label] if label is not None else None
                        if label_names:
                            ctx = self._narrow(ctx, label_names, step)
                    elif token in _PROPERTY_TOKENS and ctx.kind != "unknown":
                        plural = "vertices" if ctx.kind == "vertex" else "edges"
                        self.out.append(
                            refusal(
                                "type_mismatch",
                                f"has({token}, ...) tests a property's {token}, and the traverser is on {article(ctx.kind)}.",
                                _at(first),
                                f"To filter {plural} by a property, use has('<key>', <value>). To filter their properties, step to them first: properties().has({token}, ...).",
                            )
                        )
                    continue
                rest = args
                if len(args) == 3:
                    label = _str_of(args[0])
                    if label is not None:
                        ctx = self._narrow(ctx, [label], step)
                    rest = args[1:]
                key = _str_of(_arg(rest, 0))
                if key is None:
                    continue
                props = self.check_key(ctx, key, rest[0])
                val = _arg(rest, 1)
                if val is not None and val.getRuleIndex() == P.RULE_traversalPredicate:
                    self._check_predicate(props, val, key)
                else:
                    self._check_value(props, val, key)
            elif name in ("hasNot", "hasKey"):
                for a in args:
                    key = _str_of(a)
                    if key is not None:
                        self.check_key(ctx, key, a)
            elif name == "property":
                rest = args
                if rest and rest[0].getRuleIndex() == P.RULE_traversalCardinality:
                    rest = rest[1:]
                key = _str_of(_arg(rest, 0))
                if key is None:
                    if write is not None:
                        write.keys = None
                    continue
                if write is not None and write.keys is not None:
                    write.keys[key] = None
                self._check_value(self.check_key(ctx, key, rest[0]), _arg(rest, 1), key)
            elif name in ("textSearch", "vectorSearch", "semanticSearch"):
                self._search(name, ctx, args, step)
            elif name == "file":
                key = _str_of(_arg(args, 0))
                props = self.check_key(ctx, key, args[0]) if key is not None else None
                if props and not any(p.get("type") == "file" for p in props):
                    self.out.append(
                        refusal(
                            "type_mismatch",
                            f"file() reads a file property, and '{key}' is {' or '.join(describe_type(p) for p in props)}.",
                            _at(args[0]),
                            "Use values() for other properties.",
                        )
                    )
                ctx = _UNKNOWN
            elif name in ("out", "in", "both"):
                ctx = self._hop(ctx, name, args, step, False)
            elif name in ("outE", "inE", "bothE"):
                ctx = self._hop(ctx, name[:-1], args, step, True)
            elif name in ("inV", "outV", "otherV", "bothV"):
                if ctx.kind != "edge":
                    ctx = _Ctx("vertex", None)
                    continue
                direction = "out" if name == "inV" else "in" if name == "outV" else "both"
                ctx = _Ctx("vertex", self._endpoints(ctx.labels, None, direction) if ctx.labels is not None else None)
            elif name in _READS_KEYS:
                for a in args:
                    key = _str_of(a)
                    if key is not None:
                        self.check_key(ctx, key, a)
                ctx = _UNKNOWN
            elif name not in _KEEPS and name != "score" and name != "drop":
                ctx = _UNKNOWN
        close_edge()
        close_write()
        return ctx

    def walk_nested(self, nested: ParserRuleContext, start: _Ctx) -> _Ctx:
        chain = next((c for c in _rules(nested) if c.getRuleIndex() == P.RULE_chainedTraversal), None)
        return self.walk(_chain_steps(chain), start) if chain is not None else start


def _dim_text(d: Any) -> str:
    return str(int(d)) if isinstance(d, float) and d.is_integer() else str(d)


def _dim(d: Any) -> Any:
    return int(d) if isinstance(d, float) and d.is_integer() else d


def _describe_expect(e: Expect) -> str:
    if e.kind == "string_or_null":
        return "string or null"
    if e.kind == "positive_integer":
        return "positive integer"
    if e.kind == "vector":
        return " or ".join(f"vector({_dim_text(d)})" for d in e.dimensions) if e.dimensions else "vector"
    if e.kind == "property":
        t = " or ".join(dict.fromkeys(describe_type(p) for p in e.props)) or "any"
        return f"{t} (or a list of them)" if e.or_list else t
    return e.kind


def _prop_schema(p: PropertyDef) -> JsonSchema:
    t = p.get("type")
    if t == "string":
        return {"type": "string"}
    if t == "integer":
        return {"type": "integer"}
    if t == "double":
        return {"type": "number"}
    if t == "boolean":
        return {"type": "boolean"}
    if t == "datetime":
        return {"type": "string", "format": "date-time"}
    if t == "vector":
        d = _dim(p.get("dimensions"))
        return {"type": "array", "items": {"type": "number"}, "minItems": d, "maxItems": d}
    return {}


def _any_of(schemas: List[JsonSchema]) -> JsonSchema:
    seen: Dict[str, JsonSchema] = {}
    for s in schemas:
        seen[stringify(s, sort_keys=True)] = s
    unique = list(seen.values())
    if any(not s for s in unique):
        return {}
    return unique[0] if len(unique) == 1 else {"anyOf": unique}


def expect_schema(e: Expect) -> JsonSchema:
    """An expectation as a JSON Schema."""
    if e.kind == "string":
        return {"type": "string"}
    if e.kind == "string_or_null":
        return {"type": ["string", "null"]}
    if e.kind == "integer":
        return {"type": "integer"}
    if e.kind == "positive_integer":
        return {"type": "integer", "minimum": 1}
    if e.kind == "boolean":
        return {"type": "boolean"}
    if e.kind == "datetime":
        return {"type": "string", "format": "date-time"}
    if e.kind == "map":
        return {"type": "object"}
    if e.kind == "vector":
        if not e.dimensions:
            return {"type": "array", "items": {"type": "number"}, "minItems": 1}
        return _any_of([{"type": "array", "items": {"type": "number"}, "minItems": _dim(d), "maxItems": _dim(d)} for d in e.dimensions])
    if e.kind == "property":
        one = _any_of([_prop_schema(p) for p in e.props]) if e.props else {}
        if not e.or_list or not one:
            return one
        return {"anyOf": [one, {"type": "array", "items": one}]}
    return {}


def _fits(value: Any, e: Expect) -> bool:
    if e.kind == "string":
        return isinstance(value, str)
    if e.kind == "string_or_null":
        return isinstance(value, str) or value is None
    if e.kind == "integer":
        return _is_integer(value)
    if e.kind == "positive_integer":
        return _is_integer(value) and value >= 1
    if e.kind == "boolean":
        return isinstance(value, bool)
    if e.kind == "datetime":
        return value_fits(value, {"type": "datetime"})
    if e.kind == "map":
        return isinstance(value, dict)
    if e.kind == "vector":
        return (
            _is_list(value)
            and len(value) > 0
            and all(_is_finite(x) for x in value)
            and (not e.dimensions or len(value) in e.dimensions)
        )
    if e.kind == "property":
        if not e.props:
            return True
        if any(value_fits(value, p) for p in e.props):
            return True
        return e.or_list and _is_list(value) and all(any(value_fits(x, p) for p in e.props) for x in value)
    return True


def validate(text: str, schema: Optional[Schema] = None, bindings: Optional[Mapping[str, Any]] = None) -> ValidateResult:
    """Validate one Gremlin++ statement: its syntax, its parameters and, given a schema, its labels, properties, value
    types, search indexes and edge connections. A schema statement is checked as schema.

    schema is the graph's schema in canonical JSON form; without it only syntax and parameter shapes are checked.
    bindings holds values for the statement's $name parameters; without it parameters are listed, not checked.
    """
    parsed = parse_text(text)
    if parsed.refusals:
        return ValidateResult(False, parsed.refusals, [])
    queries = [q for q in parsed.tree.query() if q.emptyQuery() is None]
    if len(queries) != 1:
        r = refusal(
            "syntax_error",
            f"This text holds {len(queries)} statements; a request carries one." if queries else "There is no statement here.",
            _at(queries[1]) if len(queries) > 1 else None,
            "Send each statement as its own request." if queries else None,
        )
        return ValidateResult(False, [r], [])
    q = queries[0]
    if q.schemaStatement() is not None:
        refusals = compile_schema(text).refusals
        return ValidateResult(not refusals, refusals, [])
    refusals: List[Refusal] = []
    if schema is not None:
        refusals.extend(check_schema(schema))
    checker = _Checker(None if refusals else schema, refusals, q)
    node = q
    while node is not None and node.rootTraversal() is None and node.query() is not None:
        node = node.query()
    root = node.rootTraversal() if node is not None else None
    if root is not None:
        spawn = _rules(root.traversalSourceSpawnMethod())[0]
        checker.walk([spawn, *_chain_steps(root.chainedTraversal())], _UNKNOWN)
    by_name: Dict[str, List[_Use]] = {}
    for u in checker.uses.values():
        by_name.setdefault(u.name, []).append(u)
    parameters: List[Parameter] = []
    for name, uses in by_name.items():
        uses.sort(key=lambda u: (u.line, u.column))
        first = uses[0]
        schemas: Dict[str, JsonSchema] = {}
        for u in uses:
            s = expect_schema(u.expect)
            schemas[stringify(s)] = s
        param_schema = next(iter(schemas.values())) if len(schemas) == 1 else {"allOf": list(schemas.values())}
        type_text = " and ".join(dict.fromkeys(_describe_expect(u.expect) for u in uses))
        parameters.append(Parameter(name, type_text, param_schema, first.line, first.column))
        if bindings is None:
            continue
        if name not in bindings:
            refusals.append(
                refusal("unbound_parameter", f"${name} has no value in the bindings.", (first.line, first.column), f'Add "{name}" to the bindings: {article(_describe_expect(first.expect))}.')
            )
            continue
        value = bindings[name]
        bad = next((u for u in uses if not _fits(value, u.expect)), None)
        if bad is not None:
            wanted = article(_describe_expect(bad.expect))
            refusals.append(
                refusal("type_mismatch", f"${name} is bound to {stringify(value)}, which is not {wanted}.", (bad.line, bad.column), f'Bind "{name}" to {wanted}.')
            )
    return ValidateResult(not refusals, refusals, parameters)
