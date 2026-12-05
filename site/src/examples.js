// The playground's example chips. The build runs each one through the reference validator against the library
// schema and stops if any result differs from `expect`, so a chip never shows something the parser does not say.

export const EXAMPLES = [
  {
    id: "search",
    label: "Search mid-traversal",
    statement: [
      "g.V()",
      "  .has('person', 'name', $name)",
      "  .out('authored')",
      "  .semanticSearch('content', $q, $k)",
      "  .order().by(score(), desc)",
      "  .values('title')",
    ].join("\n"),
    schema: "library",
    bindings: { name: "Ana", q: "agent memory", k: 3 },
    expect: "ok",
  },
  {
    id: "bare-word",
    label: "Bare word",
    statement: "g.V()\n  .has('person', 'name', ana)\n  .out('knows')",
    schema: "library",
    bindings: null,
    expect: "syntax_error",
  },
  {
    id: "did-you-mean",
    label: "Did you mean",
    statement: "g.V()\n  .hasLabel('person')\n  .out('authored')\n  .values('titl')",
    schema: "library",
    bindings: null,
    expect: "unknown_property",
  },
  {
    id: "connection",
    label: "Impossible hop",
    statement: "g.V()\n  .hasLabel('document')\n  .out('knows')\n  .values('name')",
    schema: "library",
    bindings: null,
    expect: "invalid_connection",
  },
  {
    id: "vector",
    label: "Wrong vector size",
    statement: "g.V()\n  .hasLabel('document')\n  .vectorSearch('embedding', $v, 5)\n  .values('title')",
    schema: "library",
    bindings: { v: [0.12, -0.4, 0.88] },
    expect: "type_mismatch",
  },
  {
    id: "index",
    label: "Missing index",
    statement: "g.V()\n  .hasLabel('person')\n  .textSearch('email', $q)\n  .values('name')",
    schema: "library",
    bindings: { q: "example.com" },
    expect: "not_indexed",
  },
];
