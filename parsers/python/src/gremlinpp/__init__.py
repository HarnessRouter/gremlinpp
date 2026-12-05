"""gremlinpp: the reference parser and validator for Gremlin++ 0.1, in Python.

    validate(text, schema=None, bindings=None) checks one statement and lists its $name parameters;
    compile_schema(text) turns schema statements into the canonical JSON form;
    check_schema(obj) checks a schema already in that form.
"""

from .parse import Parsed, parse_text
from .refusal import RUNTIME_KINDS, STATIC_KINDS, Refusal, RefusalKind, RuntimeRefusalKind, StaticRefusalKind
from .schema import (
    DATA_TYPES,
    RESERVED_KEYS,
    CompiledSchema,
    DataType,
    EdgeLabel,
    Index,
    PropertyDef,
    Schema,
    VertexLabel,
    check_schema,
    compile_schema,
    value_fits,
)
from .validate import Expect, JsonSchema, Parameter, ValidateResult, expect_schema, validate

LANGUAGE_VERSION = "0.1"
__version__ = "0.1.0"

__all__ = [
    "validate",
    "expect_schema",
    "Expect",
    "JsonSchema",
    "Parameter",
    "ValidateResult",
    "compile_schema",
    "check_schema",
    "value_fits",
    "CompiledSchema",
    "DATA_TYPES",
    "RESERVED_KEYS",
    "DataType",
    "EdgeLabel",
    "Index",
    "PropertyDef",
    "Schema",
    "VertexLabel",
    "parse_text",
    "Parsed",
    "Refusal",
    "RefusalKind",
    "RuntimeRefusalKind",
    "StaticRefusalKind",
    "STATIC_KINDS",
    "RUNTIME_KINDS",
    "LANGUAGE_VERSION",
]
