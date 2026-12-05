/**
 * Refusals: the machine-readable reasons a Gremlin++ statement is not accepted (spec/07-refusals.md).
 *
 * Every refusal names one kind from a closed set, a message for people, the position it refers to when there is one,
 * and a hint an agent can act on without reading the message. A caller decides by `kind`, never by message text.
 */

/** Kinds a validator reports before anything runs. */
export type StaticRefusalKind =
  | "syntax_error"
  | "unbound_parameter"
  | "type_mismatch"
  | "unknown_label"
  | "unknown_property"
  | "missing_property"
  | "not_indexed"
  | "invalid_connection"
  | "schema_error";

/** Kinds an implementation reports when a well-formed, valid statement meets the data. */
export type RuntimeRefusalKind = "not_found" | "conflict" | "unsupported" | "limit_exceeded";

export type RefusalKind = StaticRefusalKind | RuntimeRefusalKind;

export const STATIC_KINDS: readonly StaticRefusalKind[] = [
  "syntax_error",
  "unbound_parameter",
  "type_mismatch",
  "unknown_label",
  "unknown_property",
  "missing_property",
  "not_indexed",
  "invalid_connection",
  "schema_error",
];

export const RUNTIME_KINDS: readonly RuntimeRefusalKind[] = ["not_found", "conflict", "unsupported", "limit_exceeded"];

export interface Refusal {
  kind: RefusalKind;
  message: string;
  /** 1-based line of the text the refusal refers to, when it refers to a place in the text. */
  line?: number;
  /** 1-based column of that place. */
  column?: number;
  /** What to change so the statement is accepted, written for an agent to act on. */
  hint?: string;
}

export function refusal(kind: RefusalKind, message: string, at?: { line: number; column: number }, hint?: string): Refusal {
  const r: Refusal = { kind, message };
  if (at) {
    r.line = at.line;
    r.column = at.column;
  }
  if (hint) r.hint = hint;
  return r;
}

/** The closest of `names` to `word`, if it is close enough to be a likely typo. */
export function closest(word: string, names: Iterable<string>): string | undefined {
  let best: string | undefined;
  let bestD = Infinity;
  for (const n of names) {
    const d = distance(word.toLowerCase(), n.toLowerCase());
    if (d < bestD) {
      bestD = d;
      best = n;
    }
  }
  return best !== undefined && bestD <= Math.max(1, Math.floor(word.length / 3)) ? best : undefined;
}

/** Edit distance where a swap of two neighbouring letters counts as one edit (optimal string alignment). */
function distance(a: string, b: string): number {
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}
