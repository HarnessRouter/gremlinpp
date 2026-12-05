"""Refusals: the machine-readable reasons a Gremlin++ statement is not accepted (spec/07-refusals.md).

Every refusal names one kind from a closed set, a message for people, the position it refers to when there is one,
and a hint an agent can act on without reading the message. A caller decides by `kind`, never by message text.
"""

from __future__ import annotations

from dataclasses import dataclass
from typing import Any, Dict, Iterable, Literal, Optional, Tuple

#: Kinds a validator reports before anything runs.
StaticRefusalKind = Literal[
    "syntax_error",
    "unbound_parameter",
    "type_mismatch",
    "unknown_label",
    "unknown_property",
    "missing_property",
    "not_indexed",
    "invalid_connection",
    "schema_error",
]

#: Kinds an implementation reports when a well-formed, valid statement meets the data.
RuntimeRefusalKind = Literal["not_found", "conflict", "unsupported", "limit_exceeded"]

RefusalKind = Literal[
    "syntax_error",
    "unbound_parameter",
    "type_mismatch",
    "unknown_label",
    "unknown_property",
    "missing_property",
    "not_indexed",
    "invalid_connection",
    "schema_error",
    "not_found",
    "conflict",
    "unsupported",
    "limit_exceeded",
]

STATIC_KINDS: Tuple[str, ...] = (
    "syntax_error",
    "unbound_parameter",
    "type_mismatch",
    "unknown_label",
    "unknown_property",
    "missing_property",
    "not_indexed",
    "invalid_connection",
    "schema_error",
)

RUNTIME_KINDS: Tuple[str, ...] = ("not_found", "conflict", "unsupported", "limit_exceeded")


@dataclass
class Refusal:
    """One reason a statement is not accepted."""

    kind: str
    message: str
    #: 1-based line of the text the refusal refers to, when it refers to a place in the text.
    line: Optional[int] = None
    #: 1-based column of that place.
    column: Optional[int] = None
    #: What to change so the statement is accepted, written for an agent to act on.
    hint: Optional[str] = None

    def to_dict(self) -> Dict[str, Any]:
        """The refusal as a JSON-ready dict, without the fields it does not have."""
        out: Dict[str, Any] = {"kind": self.kind, "message": self.message}
        if self.line is not None:
            out["line"] = self.line
        if self.column is not None:
            out["column"] = self.column
        if self.hint is not None:
            out["hint"] = self.hint
        return out


def refusal(kind: str, message: str, at: Optional[Tuple[int, int]] = None, hint: Optional[str] = None) -> Refusal:
    """A refusal at an optional (line, column) position, both 1-based."""
    r = Refusal(kind, message)
    if at is not None:
        r.line, r.column = at
    if hint:
        r.hint = hint
    return r


def closest(word: str, names: Iterable[str]) -> Optional[str]:
    """The closest of `names` to `word`, if it is close enough to be a likely typo."""
    best: Optional[str] = None
    best_d = float("inf")
    for n in names:
        d = _distance(word.lower(), n.lower())
        if d < best_d:
            best_d = d
            best = n
    return best if best is not None and best_d <= max(1, len(word) // 3) else None


def _distance(a: str, b: str) -> int:
    """Edit distance where a swap of two neighbouring letters counts as one edit (optimal string alignment)."""
    d = [[j if i == 0 else i if j == 0 else 0 for j in range(len(b) + 1)] for i in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            cost = 0 if a[i - 1] == b[j - 1] else 1
            d[i][j] = min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost)
            if i > 1 and j > 1 and a[i - 1] == b[j - 2] and a[i - 2] == b[j - 1]:
                d[i][j] = min(d[i][j], d[i - 2][j - 2] + 1)
    return d[len(a)][len(b)]
