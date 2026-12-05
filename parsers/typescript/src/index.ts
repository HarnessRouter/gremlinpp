/**
 * @gremlinpp/parser: the reference parser and validator for Gremlin++ 0.1.
 *
 *   validate(text, { schema, bindings }) checks one statement and lists its $name parameters;
 *   compileSchema(text) turns schema statements into the canonical JSON form;
 *   checkSchema(json) checks a schema already in that form.
 */
export { validate, expectSchema, type Expect, type JsonSchema, type Parameter, type ValidateOptions, type ValidateResult } from "./validate.js";
export { compileSchema, checkSchema, valueFits, DATA_TYPES, RESERVED_KEYS, type DataType, type EdgeLabel, type Index, type PropertyDef, type Schema, type VertexLabel } from "./schema.js";
export { parseText, type Parsed } from "./parse.js";
export { STATIC_KINDS, RUNTIME_KINDS, type Refusal, type RefusalKind, type RuntimeRefusalKind, type StaticRefusalKind } from "./refusal.js";

export const LANGUAGE_VERSION = "0.1";
