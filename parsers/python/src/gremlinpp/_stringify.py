"""Value formatting that matches the reference implementation's messages.

The TypeScript reference prints values with JSON.stringify and template strings. These helpers print Python values the
same way, so a message reads the same in both packages: 4.0 prints as 4, NaN as null, a missing key as undefined.
"""

from __future__ import annotations

import json
import math
from typing import Any


class _Missing:
    """A key that is absent, which JavaScript reads as undefined."""

    def __repr__(self) -> str:
        return "MISSING"


MISSING: Any = _Missing()


def number_text(x: float) -> str:
    """A number as JavaScript writes it: 4.0 as 4, 1e-07 as 1e-7, 1e21 as 1e+21."""
    if isinstance(x, bool):
        return "true" if x else "false"
    if isinstance(x, int):
        return str(x)
    if math.isnan(x):
        return "NaN"
    if math.isinf(x):
        return "Infinity" if x > 0 else "-Infinity"
    if x == 0:
        return "0"
    if x.is_integer() and abs(x) < 1e21:
        return str(int(x))
    sign = "-" if x < 0 else ""
    mantissa, _, exp = repr(abs(x)).partition("e")
    whole, _, frac = mantissa.partition(".")
    digits = whole + frac
    stripped = digits.lstrip("0")
    # The value is 0.<stripped> times 10 to the n.
    n = len(whole) + (int(exp) if exp else 0) - (len(digits) - len(stripped))
    digits = stripped.rstrip("0") or "0"
    k = len(digits)
    if k <= n <= 21:
        out = digits + "0" * (n - k)
    elif 0 < n <= 21:
        out = digits[:n] + "." + digits[n:]
    elif -6 < n <= 0:
        out = "0." + "0" * (-n) + digits
    else:
        e = n - 1
        out = digits[0] + ("." + digits[1:] if k > 1 else "") + "e" + ("+" if e >= 0 else "-") + str(abs(e))
    return sign + out


def stringify(value: Any, sort_keys: bool = False) -> str:
    """JSON.stringify(value): compact, numbers as JavaScript writes them, non-finite numbers as null."""
    if value is MISSING:
        return "undefined"
    return _encode(value, sort_keys)


def _encode(v: Any, sort_keys: bool) -> str:
    if v is None:
        return "null"
    if v is True:
        return "true"
    if v is False:
        return "false"
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        return number_text(v) if math.isfinite(v) else "null"
    if isinstance(v, str):
        return json.dumps(v, ensure_ascii=False)
    if isinstance(v, (list, tuple)):
        return "[" + ",".join("null" if x is MISSING else _encode(x, sort_keys) for x in v) + "]"
    if isinstance(v, dict):
        items = sorted(v.items(), key=lambda kv: str(kv[0])) if sort_keys else list(v.items())
        return "{" + ",".join(json.dumps(str(k), ensure_ascii=False) + ":" + _encode(x, sort_keys) for k, x in items if x is not MISSING) + "}"
    return json.dumps(str(v), ensure_ascii=False)


def template_text(value: Any) -> str:
    """A value as a JavaScript template string prints it: String(value)."""
    if value is MISSING:
        return "undefined"
    if value is None:
        return "null"
    if isinstance(value, (bool, int, float)):
        return number_text(value)
    if isinstance(value, str):
        return value
    if isinstance(value, (list, tuple)):
        return ",".join("" if x is None or x is MISSING else template_text(x) for x in value)
    if isinstance(value, dict):
        return "[object Object]"
    return str(value)
