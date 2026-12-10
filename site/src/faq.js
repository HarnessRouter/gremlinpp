// The questions and answers on the home page. One source for three outputs, so they never drift apart:
// the visible section, the FAQPage structured data, and llms-full.txt.
//
// `answer` is HTML (inline <code> and <a> only). `code`, when present, is a statement shown under the answer; the
// build checks it with the reference parser against the library schema and stops if the result is not `check`.
// `ctx` carries values the build computes with the parser, so no refusal or hint here is typed by hand.
export function faq(ctx) {
  return [
    {
      id: "what-is-gremlinpp",
      question: "What is Gremlin++?",
      answer:
        `Gremlin++ (said “Gremlin plus plus”) is an agent-native graph vector query language: one statement can walk the graph and run a vector search. ` +
        `It builds on Apache TinkerPop's <a href="https://tinkerpop.apache.org/gremlin.html">Gremlin</a> the way C++ built on C. Every Gremlin traversal keeps its meaning, ` +
        `and Gremlin++ adds a schema that is part of the language, full-text, semantic and vector search as traversal steps, files as typed values, ` +
        `typed <code>$name</code> parameters, and refusals an agent can act on.`,
    },
    {
      id: "gremlinpp-vs-gremlin",
      question: "How is Gremlin++ different from Gremlin?",
      answer:
        `Gremlin has no schema and no search steps. Gremlin++ adds both, along with files, typed parameters and structured refusals. ` +
        `Its grammar is TinkerPop 3.8.3's Gremlin grammar with every addition marked, and it accepts every traversal that grammar accepts, ` +
        `with one exception: a variable in an argument position is a typed <code>$name</code> parameter. Every statement is then checked against the schema.`,
    },
    {
      id: "vector-search-in-a-traversal",
      question: "How do I run a vector search inside a graph traversal?",
      answer:
        `Search is a step. <code>textSearch()</code> matches words, <code>semanticSearch()</code> matches meaning, and <code>vectorSearch()</code> compares a vector you pass. ` +
        `Each can stand anywhere in a traversal, like <code>out()</code> or <code>has()</code>. A search ranks only the traversers that reach it, ` +
        `so after a hop it keeps the best of what the walk found, not the best in the graph, and <code>score()</code> reads the relevance. ` +
        `Here, the three documents a person wrote that are closest in meaning to a question:`,
      code: "g.V().has('person', 'email', $email)\n  .out('authored')\n  .semanticSearch('content', $question, 3)\n  .values('title')",
      check: "ok",
    },
    {
      id: "hybrid-search",
      question: "Can one query combine full-text and semantic search?",
      answer:
        `Yes. Chain the steps: <code>textSearch()</code> keeps the documents that contain the words, then <code>semanticSearch()</code> ranks just those by meaning. ` +
        `A later search scores afresh, so the result is ordered by meaning among the keyword matches. Graph hops can come before, between or after the searches.`,
      code: "g.V().hasLabel('document')\n  .textSearch('content', $words)\n  .semanticSearch('content', $question, 3)\n  .values('title')",
      check: "ok",
    },
    {
      id: "is-it-a-database",
      question: "Is Gremlin++ a graph database?",
      answer:
        `No. Gremlin++ is a language: a specification, an ANTLR grammar, a conformance suite, and reference parsers in TypeScript and Python that check a statement against a schema. ` +
        `A graph database or search engine implements the language, and the conformance suite says what an implementation must do. ` +
        `The <a href="playground.html">playground</a> runs the TypeScript parser in your browser.`,
    },
    {
      id: "why-a-schema",
      question: "Why does a graph query language need a schema?",
      answer:
        `So that every statement can be checked before it runs. A Gremlin++ graph declares its labels, typed properties, search indexes and edge connections first, ` +
        `in Gremlin-style schema statements that each have a canonical JSON form. A typo such as <code>${ctx.typoStatement}</code> is refused with ` +
        `<code>${ctx.typoKind}</code> and the hint “${ctx.typoHint}”, and a search on a property without a matching index is refused with <code>${ctx.indexKind}</code>.`,
    },
    {
      id: "agent-tools",
      question: "How does a Gremlin++ query become an agent tool?",
      answer:
        `Write it as a template with <code>$name</code> parameters. The reference parser types each parameter from the schema and returns its JSON Schema, ` +
        `which is the tool's input schema. Values are bound after parsing, so a value can never become query text, and a call with a wrong value gets a refusal ` +
        `with a kind, a position and a hint the agent can act on.`,
    },
    {
      id: "files",
      question: "How do files work in Gremlin++?",
      answer:
        `A file is a typed value of a vertex or an edge, declared in the schema like any other property: <code>.property('attachment', file)</code>. ` +
        `The <code>file()</code> step maps a traverser to the file's metadata, with at least its name, media type and size, and files are reached the way everything else is: by walking the graph. ` +
        `How a file's contents are written and read is up to each implementation.`,
    },
    {
      id: "graphrag-and-agent-memory",
      question: "Can Gremlin++ be used for GraphRAG and agent memory?",
      answer:
        `Yes. Retrieval for GraphRAG and agent memory needs structure and meaning together: find the right place by meaning, then follow edges to the people, events and sources around it, ` +
        `or walk the knowledge graph first and rank what the walk found. In Gremlin++ either order is one statement over one schema, ` +
        `and documents, images and recordings are reached in the same walk.`,
    },
    {
      id: "license",
      question: "Is Gremlin++ open source?",
      answer:
        `Yes. Gremlin++ is licensed under the Apache License 2.0 and was created by HarnessRouter Labs, Inc. ` +
        `It is not affiliated with or endorsed by the Apache Software Foundation; see <a href="trademarks.html">Trademarks</a>.`,
    },
  ];
}
