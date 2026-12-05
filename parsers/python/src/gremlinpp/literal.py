"""Plain values of literal subtrees: strings, numbers, booleans, null, lists, datetime('...')."""

from __future__ import annotations

import math
import re
from typing import Any, Optional, Union

from antlr4 import ParserRuleContext

from .generated.GremlinPPParser import GremlinPPParser as P


class _NotPlain:
    def __repr__(self) -> str:
        return "NOT_PLAIN"


#: What literal_value gives for a subtree that is not a plain value (a traversal, an enum token, a parameter).
NOT_PLAIN: Any = _NotPlain()

# An escape is \uXXXX (any number of u's), an octal escape of up to three digits (\0 to \377), or a backslash before
# any other character, which stands for that character.
_ESCAPE = re.compile(r"\\(u+[0-9a-fA-F]{4}|[0-3][0-7]{2}|[0-7]{1,2}|.)", re.DOTALL)
_SIMPLE = {"n": "\n", "t": "\t", "r": "\r", "b": "\b", "f": "\f"}
_SURROGATE = re.compile("[\ud800-\udfff]")


def _unescape(m: "re.Match[str]") -> str:
    e = m.group(1)
    if e[0] == "u" and len(e) >= 5:
        return chr(int(e[-4:], 16))
    if e[0] in "01234567":
        return chr(int(e, 8))
    return _SIMPLE.get(e, e)


def string_value(raw: str) -> str:
    """The value of a string literal token: quotes removed, escapes resolved."""
    if len(raw) < 2:
        return ""
    out = _ESCAPE.sub(_unescape, raw[1:-1])
    if _SURROGATE.search(out):
        # Two \u escapes that spell a surrogate pair are one character, as they are in UTF-16.
        out = out.encode("utf-16", "surrogatepass").decode("utf-16", "surrogatepass")
    return out


_HEX = re.compile(r"([+-]?)0[xX]([0-9a-fA-F]+)[sSnNiIlL]?")
_OCTAL = re.compile(r"([+-]?)0([0-7]+)[bBsSnNiIlL]?")
_DECIMAL = re.compile(r"[+-]?[0-9]+[bBsSnNiIlL]?")


def number_value(raw: str) -> Union[int, float]:
    """The value of a numeric literal token: an int for an integer literal (decimal, 0x hex or 0-led octal, with or
    without a type suffix), a float for a floating-point one, NaN or Infinity."""
    t = raw.replace("_", "")
    m = _HEX.fullmatch(t)
    if m:
        return (-1 if m.group(1) == "-" else 1) * int(m.group(2), 16)
    m = _OCTAL.fullmatch(t)
    if m:
        return (-1 if m.group(1) == "-" else 1) * int(m.group(2), 8)
    if _DECIMAL.fullmatch(t):
        return int(t[:-1] if t[-1] in "bBsSnNiIlL" else t)
    if re.match(r"[+-]?[0-9.]", t) and t[-1] in "fFdDmM":
        t = t[:-1]
    try:
        return float(t)
    except ValueError:
        return math.nan


def _rules(ctx: ParserRuleContext) -> list:
    return [c for c in (ctx.children or []) if isinstance(c, ParserRuleContext)]


def literal_value(ctx: Optional[ParserRuleContext]) -> Any:
    """The plain value of a literal subtree (strings, numbers, booleans, null, lists, datetime('...') as its text), or
    NOT_PLAIN when it is not a plain value (a traversal, an enum token, a parameter)."""
    if ctx is None:
        return NOT_PLAIN
    rule = ctx.getRuleIndex()
    if rule in (P.RULE_stringLiteral, P.RULE_stringNullableLiteral):
        t = ctx.getText()
        return None if t == "null" else string_value(t)
    if rule in (P.RULE_integerLiteral, P.RULE_floatLiteral):
        return number_value(ctx.getText())
    if rule == P.RULE_booleanLiteral:
        return ctx.getText() == "true"
    if rule == P.RULE_nullLiteral:
        return None
    if rule == P.RULE_dateLiteral:
        s = next((c for c in _rules(ctx) if c.getRuleIndex() == P.RULE_stringLiteral), None)
        return string_value(s.getText()) if s is not None else NOT_PLAIN
    if rule in (P.RULE_genericCollectionLiteral, P.RULE_vectorLiteral):
        out = []
        for c in _rules(ctx):
            v = literal_value(c)
            if v is NOT_PLAIN:
                return NOT_PLAIN
            out.append(v)
        return out
    if rule == P.RULE_genericMapLiteral:
        return NOT_PLAIN
    if rule in (
        P.RULE_numericLiteral,
        P.RULE_genericLiteral,
        P.RULE_genericArgument,
        P.RULE_stringArgument,
        P.RULE_stringNullableArgument,
        P.RULE_integerArgument,
        P.RULE_booleanArgument,
        P.RULE_vectorArgument,
    ):
        kids = _rules(ctx)
        return literal_value(kids[0]) if len(kids) == 1 else NOT_PLAIN
    return NOT_PLAIN
