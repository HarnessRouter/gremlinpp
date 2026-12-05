import type { ParserRuleContext } from "antlr4ng";
import { GremlinPPParser as P } from "./generated/GremlinPPParser.js";

/**
 * The value of a string literal token: quotes removed, escapes resolved. An escape is \uXXXX (any number of u's), an
 * octal escape of up to three digits (\0 to \377), or a backslash before any other character, which stands for that
 * character.
 */
export function stringValue(raw: string): string {
  if (raw.length < 2) return "";
  const body = raw.slice(1, -1);
  return body.replace(/\\(u+[0-9a-fA-F]{4}|[0-3][0-7]{2}|[0-7]{1,2}|[\s\S])/g, (_m, e: string) => {
    if (e[0] === "u" && e.length >= 5) return String.fromCharCode(parseInt(e.slice(-4), 16));
    if (/^[0-7]/.test(e)) return String.fromCharCode(parseInt(e, 8));
    return ({ n: "\n", t: "\t", r: "\r", b: "\b", f: "\f" } as Record<string, string>)[e] ?? e;
  });
}

/**
 * The value of a numeric literal token: an integer literal is decimal, 0x hex or 0-led octal, with or without a type
 * suffix (b s i l n); a floating-point one may end in f d or m; NaN and Infinity are themselves.
 */
export function numberValue(raw: string): number {
  const t = raw.replace(/_/g, "");
  const hex = /^([+-]?)0[xX]([0-9a-fA-F]+)[sSnNiIlL]?$/.exec(t);
  if (hex) return (hex[1] === "-" ? -1 : 1) * parseInt(hex[2], 16);
  const octal = /^([+-]?)0([0-7]+)[bBsSnNiIlL]?$/.exec(t);
  if (octal) return (octal[1] === "-" ? -1 : 1) * parseInt(octal[2], 8);
  return Number(/^[+-]?[0-9.]/.test(t) ? t.replace(/[bBsSnNiIlLfFdDmM]$/, "") : t);
}

export type Lit =
  | { ok: true; value: unknown }
  | { ok: false };

/**
 * The plain value of a literal subtree (strings, numbers, booleans, null, lists, maps, datetime('...') as its text), or
 * not-ok when it is not a plain value (a traversal, an enum token, a parameter).
 */
export function literalValue(ctx: ParserRuleContext | null): Lit {
  if (!ctx) return { ok: false };
  switch (ctx.ruleIndex) {
    case P.RULE_stringLiteral:
    case P.RULE_stringNullableLiteral: {
      const t = ctx.getText();
      if (t === "null") return { ok: true, value: null };
      return { ok: true, value: stringValue(t) };
    }
    case P.RULE_integerLiteral:
    case P.RULE_floatLiteral:
      return { ok: true, value: numberValue(ctx.getText()) };
    case P.RULE_booleanLiteral:
      return { ok: true, value: ctx.getText() === "true" };
    case P.RULE_nullLiteral:
      return { ok: true, value: null };
    case P.RULE_dateLiteral: {
      const s = ctx.children.find((c) => (c as ParserRuleContext).ruleIndex === P.RULE_stringLiteral) as ParserRuleContext | undefined;
      return s ? { ok: true, value: stringValue(s.getText()) } : { ok: false };
    }
    case P.RULE_genericCollectionLiteral:
    case P.RULE_vectorLiteral: {
      const out: unknown[] = [];
      for (const c of ctx.children) {
        if (!("ruleIndex" in c)) continue;
        const v = literalValue(c as ParserRuleContext);
        if (!v.ok) return { ok: false };
        out.push(v.value);
      }
      return { ok: true, value: out };
    }
    case P.RULE_genericMapLiteral:
      return { ok: false };
    case P.RULE_numericLiteral:
    case P.RULE_genericLiteral:
    case P.RULE_genericArgument:
    case P.RULE_stringArgument:
    case P.RULE_stringNullableArgument:
    case P.RULE_integerArgument:
    case P.RULE_booleanArgument:
    case P.RULE_vectorArgument: {
      const kids = ctx.children.filter((c) => "ruleIndex" in c) as ParserRuleContext[];
      return kids.length === 1 ? literalValue(kids[0]) : { ok: false };
    }
    default:
      return { ok: false };
  }
}
