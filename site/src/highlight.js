// Syntax colouring for the code on the page, shared by the build (static blocks) and the playground (its output).
// Two small tokenizers, one for Gremlin++ statements and schema DDL, one for JSON. Each returns escaped HTML.

export function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

/** JSON on one line, with a space after each colon and comma: { "k": 3, "q": "graphs" }. */
export function inlineJson(v) {
  if (v === null || typeof v !== "object") return JSON.stringify(v);
  if (Array.isArray(v)) return `[${v.map(inlineJson).join(", ")}]`;
  const entries = Object.entries(v);
  return entries.length ? `{ ${entries.map(([k, x]) => `${JSON.stringify(k)}: ${inlineJson(x)}`).join(", ")} }` : "{}";
}

const span = (cls, text) => `<span class="${cls}">${escapeHtml(text)}</span>`;

// Words that name a value rather than a step: orders, tokens, data types and index kinds.
const CONSTANTS = new Set([
  "desc", "asc", "shuffle", "T", "id", "label", "key", "value", "Order", "Scope", "local", "global",
  "string", "integer", "double", "boolean", "datetime", "json", "file", "vector", "fulltext", "semantic",
  "true", "false", "null",
]);
// Words a statement starts from.
const SOURCES = new Set(["g", "__", "schema"]);

const GPP = [
  ["t-com", /^\/\/[^\n]*/],
  ["t-com", /^\/\*[\s\S]*?\*\//],
  ["t-str", /^'(?:[^'\\\n]|\\.)*'?/],
  ["t-str", /^"(?:[^"\\\n]|\\.)*"?/],
  ["t-var", /^\$[A-Za-z_][A-Za-z0-9_]*/],
  ["t-num", /^-?(?:0[xX][0-9a-fA-F]+|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)[LlDdFfMmNnBbSsIi]?/],
  ["word", /^[A-Za-z_][A-Za-z0-9_]*/],
  ["t-punc", /^[.,()[\]{};:]/],
  ["space", /^\s+/],
  ["other", /^[^\s]/],
];

/** Colour a Gremlin++ statement or schema text. */
export function highlightGpp(text) {
  let out = "";
  let rest = String(text);
  while (rest.length) {
    for (const [cls, re] of GPP) {
      const m = re.exec(rest);
      if (!m) continue;
      const tok = m[0];
      rest = rest.slice(tok.length);
      if (cls === "word") {
        const next = rest.match(/^\s*(\S)/)?.[1];
        if (SOURCES.has(tok)) out += span("t-src", tok);
        else if (CONSTANTS.has(tok)) out += span("t-const", tok);
        else if (next === "(") out += span("t-step", tok);
        else out += escapeHtml(tok);
      } else if (cls === "space" || cls === "other") {
        out += escapeHtml(tok);
      } else {
        out += span(cls, tok);
      }
      break;
    }
  }
  return out;
}

const JSON_TOKENS = [
  ["str", /^"(?:[^"\\]|\\.)*"/],
  ["t-num", /^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/],
  ["t-const", /^(?:true|false|null)\b/],
  ["t-punc", /^[{}[\],:]/],
  ["space", /^\s+/],
  ["other", /^[^\s]/],
];

/** Colour JSON text: keys, strings, numbers and literals. */
export function highlightJson(text) {
  let out = "";
  let rest = String(text);
  while (rest.length) {
    for (const [cls, re] of JSON_TOKENS) {
      const m = re.exec(rest);
      if (!m) continue;
      const tok = m[0];
      rest = rest.slice(tok.length);
      if (cls === "str") out += span(/^\s*:/.test(rest) ? "t-key" : "t-str", tok);
      else if (cls === "space" || cls === "other") out += escapeHtml(tok);
      else out += span(cls, tok);
      break;
    }
  }
  return out;
}

/**
 * Colour JSON for a block that wraps long lines: each line is its own block with a hanging indent, so a wrapped
 * string continues under its key instead of at the left edge.
 */
export function highlightJsonBlock(text) {
  return String(text)
    .split("\n")
    .map((line) => {
      const indent = line.length - line.trimStart().length;
      return `<span class="jl" style="--hang:${indent + 2}ch">${highlightJson(line) || " "}</span>`;
    })
    .join("");
}

// Host-language snippets (TypeScript, Python): keywords, strings, comments, numbers and calls.
const HOST_KEYWORDS = {
  ts: new Set(["import", "from", "const", "let", "for", "of", "if", "else", "return", "await", "async", "new", "export",
    "function", "true", "false", "null", "undefined"]),
  py: new Set(["from", "import", "for", "in", "if", "not", "else", "return", "def", "True", "False", "None", "and", "or"]),
};
const HOST = {
  ts: [["t-com", /^\/\/[^\n]*/], ["t-str", /^"(?:[^"\\\n]|\\.)*"/], ["t-str", /^'(?:[^'\\\n]|\\.)*'/], ["t-str", /^`[^`]*`/]],
  py: [["t-com", /^#[^\n]*/], ["t-str", /^"(?:[^"\\\n]|\\.)*"/], ["t-str", /^'(?:[^'\\\n]|\\.)*'/]],
};

/** Colour a TypeScript or Python snippet. */
export function highlightHost(text, lang) {
  const rules = [
    ...HOST[lang],
    ["t-num", /^\d+(?:\.\d+)?/],
    ["word", /^[A-Za-z_$][A-Za-z0-9_$]*/],
    ["t-punc", /^[.,()[\]{};:=+<>!]/],
    ["space", /^\s+/],
    ["other", /^[^\s]/],
  ];
  let out = "";
  let rest = String(text);
  while (rest.length) {
    for (const [cls, re] of rules) {
      const m = re.exec(rest);
      if (!m) continue;
      const tok = m[0];
      rest = rest.slice(tok.length);
      if (cls === "word") {
        if (HOST_KEYWORDS[lang].has(tok)) out += span("t-kw", tok);
        else if (/^\s*\(/.test(rest)) out += span("t-step", tok);
        else out += escapeHtml(tok);
      } else if (cls === "space" || cls === "other") {
        out += escapeHtml(tok);
      } else {
        out += span(cls, tok);
      }
      break;
    }
  }
  return out;
}

export function highlight(text, lang) {
  if (lang === "json") return highlightJson(text);
  if (lang === "ts" || lang === "py") return highlightHost(text, lang);
  return highlightGpp(text);
}
