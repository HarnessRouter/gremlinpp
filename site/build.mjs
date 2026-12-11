// Builds the Gremlin++ website into site/dist: index.html, playground.html, trademarks.html and their assets.
//
//   1. Builds the TypeScript reference parser (../parsers/typescript), installing its dependencies first on a fresh
//      checkout, so the playground always runs the parser in this repository.
//   2. Bundles the page scripts for the browser with esbuild: the chrome (navbar, carousel) and the playground (the
//      parser and the library schema).
//   3. Fills the page templates: every example output on the site (parameters, refusals, the canonical JSON form,
//      the conformance and spec counts) is computed here by the reference parser or read from the repository,
//      never typed by hand.
//   4. Checks every statement marked data-check with the parser and stops the build if the parser disagrees with
//      the page. It also stops on a missing image or an unknown placeholder.
import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import * as esbuild from "esbuild";
import { EXAMPLES } from "./src/examples.js";
import { faq } from "./src/faq.js";
import { escapeHtml, highlight, highlightJsonBlock, inlineJson } from "./src/highlight.js";

const SITE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(SITE, "..");
const SRC = join(SITE, "src");
const DIST = join(SITE, "dist");
const ASSETS = join(DIST, "assets");
const PARSER = join(ROOT, "parsers", "typescript");
const REPO = "https://github.com/HarnessRouter/gremlinpp";
const SITE_URL = "https://gremlinpp.org/";
const LICENSE_URL = "https://www.apache.org/licenses/LICENSE-2.0";
// `path` is the page's canonical path under SITE_URL; a page without one (404) is left out of the sitemap.
// `sources` are the files its content comes from, for the sitemap's lastmod.
const SHARED_SOURCES = ["site/src/partials", "site/src/styles.css", "site/src/highlight.js", "site/build.mjs"];
const PAGES = [
  { file: "index.html", id: "index", path: "", sources: ["site/src/index.html", "site/src/faq.js", "site/src/img", "spec", "conformance", "NOTICE"] },
  { file: "playground.html", id: "playground", path: "playground.html", sources: ["site/src/playground.html", "site/src/playground.js", "site/src/examples.js", "parsers/typescript/src"] },
  { file: "trademarks.html", id: "trademarks", path: "trademarks.html", sources: ["site/src/trademarks.html"] },
  { file: "404.html", id: "404" },
];

function sh(cmd, cwd) {
  console.log(`$ ${cmd}   (in ${cwd.replace(ROOT, ".")})`);
  execSync(cmd, { cwd, stdio: "inherit" });
}

function fail(message) {
  console.error(`\nbuild failed: ${message}`);
  process.exit(1);
}

const read = (...parts) => readFileSync(join(...parts), "utf8");

// 1. The reference parser.
if (!existsSync(join(PARSER, "node_modules"))) sh("npm ci", PARSER);
sh("npm run build", PARSER);
const parser = await import(pathToFileURL(join(PARSER, "dist", "index.js")).href);
const { validate, compileSchema, DATA_TYPES, LANGUAGE_VERSION } = parser;

const libraryText = read(ROOT, "conformance", "schemas", "library.gpp");
const library = compileSchema(libraryText);
if (library.refusals.length) fail(`the library schema does not compile: ${JSON.stringify(library.refusals)}`);

// 2. Bundles, styles and images.
rmSync(DIST, { recursive: true, force: true });
mkdirSync(ASSETS, { recursive: true });
await esbuild.build({
  entryPoints: { site: join(SRC, "site.js"), playground: join(SRC, "playground.js") },
  outdir: ASSETS,
  bundle: true,
  minify: true,
  format: "iife",
  platform: "browser",
  target: ["es2020"],
  loader: { ".gpp": "text" },
  logLevel: "warning",
});
copyFileSync(join(SRC, "styles.css"), join(ASSETS, "styles.css"));
mkdirSync(join(DIST, "img"));
const images = new Set(readdirSync(join(SRC, "img")).filter((f) => /\.(webp|svg|png|jpe?g)$/.test(f)));
for (const f of images) copyFileSync(join(SRC, "img", f), join(DIST, "img", f));
// Files served from the site root as they are: favicon.ico, apple-touch-icon.png and the IndexNow key file.
for (const f of readdirSync(join(SRC, "static"))) copyFileSync(join(SRC, "static", f), join(DIST, f));
const imageHash = (f) => createHash("sha256").update(readFileSync(join(SRC, "img", f))).digest("hex").slice(0, 10);
if (!images.has("og.jpg")) fail("missing the social preview image img/og.jpg");
const OG_IMAGE = `${SITE_URL}img/og.jpg?v=${imageHash("og.jpg")}`;
const OG_ALT = "The Gremlin++ mascot walks a glowing path across a graph to a ring of light, above the words: Gremlin++, an agent-native graph vector query language.";
const buildId = createHash("sha256")
  .update(read(ASSETS, "styles.css"))
  .update(read(ASSETS, "site.js"))
  .update(read(ASSETS, "playground.js"))
  .digest("hex")
  .slice(0, 10);

// 3. Page data, all computed by the parser or read from the repository.
// JSON for the page: a value goes on one line when it fits the width budget, so short objects and lists stay compact.
const JSON_WIDTH = 64;
const json = (value, indent = 0, lead = 0) => {
  const one = inlineJson(value);
  if (value === null || typeof value !== "object" || indent + lead + one.length <= JSON_WIDTH) return one;
  const pad = " ".repeat(indent + 2);
  const end = " ".repeat(indent);
  if (Array.isArray(value)) return `[\n${value.map((v) => pad + json(v, indent + 2)).join(",\n")}\n${end}]`;
  const lines = Object.entries(value).map(([k, v]) => {
    const key = `${JSON.stringify(k)}: `;
    return pad + key + json(v, indent + 2, key.length);
  });
  return `{\n${lines.join(",\n")}\n${end}}`;
};
const refusalView = (r) => {
  const out = { kind: r.kind, message: r.message };
  if (r.line !== undefined) Object.assign(out, { line: r.line, column: r.column });
  if (r.hint) out.hint = r.hint;
  return out;
};

// Graph Schema: a small schema, its canonical form, and what the schema lets a refusal say.
const schemaDdl = [
  "schema.vertexLabel('person')",
  "  .property('name', string).required()",
  "  .property('bio', string)",
  "    .index(semantic, 768,",
  "      'example-embedder');",
  "",
  "schema.vertexLabel('document')",
  "  .property('title', string).required()",
  "    .index(fulltext)",
  "  .property('attachment', file);",
  "",
  "schema.edgeLabel('authored')",
  "  .connect('person', 'document')",
].join("\n");
const ddl = compileSchema(schemaDdl);
if (ddl.refusals.length) fail(`the schema example does not compile: ${JSON.stringify(ddl.refusals)}`);
const schemaProbe = "g.V().hasLabel('document').values('email')";
const probe = validate(schemaProbe, { schema: ddl.schema });
if (probe.ok) fail("the schema probe should be refused");

// Agent Embedding: a template, the tool input schema the parser derives, and a refused call.
const toolTemplate = "g.addV('document')\n  .property('title', $title)\n  .property('pages', $pages)\n  .property('published', $published)";
const tool = validate(toolTemplate, { schema: library.schema });
if (!tool.ok) fail(`the tool template is refused: ${JSON.stringify(tool.refusals)}`);
const toolSchema = {
  type: "object",
  properties: Object.fromEntries(tool.parameters.map((p) => [p.name, p.schema])),
  required: tool.parameters.map((p) => p.name),
};
const badBindings = { title: "Field notes", pages: "twelve", published: "2026-12-06" };
const bad = validate(toolTemplate, { schema: library.schema, bindings: badBindings });
if (bad.ok) fail("the bad bindings should be refused");

// The TypeScript and Python snippets print what this call returns; the comment under them is computed here.
const snippetTemplate = "g.addV('document').property('title', $title).property('pages', $pages)";
const snippet = validate(snippetTemplate, { schema: library.schema, bindings: { title: "Field notes", pages: "twelve" } });
if (snippet.ok) fail("the snippet call should be refused");
const snippetOutput = `prints: ${snippet.refusals.map((r) => `${r.kind} ${r.hint}`).join("; ")}`;

// The spec's parts, for the navbar, read from spec/0N-*.md.
const specFiles = readdirSync(join(ROOT, "spec")).filter((f) => /^\d\d-.*\.md$/.test(f)).sort();
if (!specFiles.length) fail("no spec parts found in ../spec");
const specMenu = specFiles
  .map((f) => {
    const title = /^#\s+(.+)$/m.exec(read(ROOT, "spec", f))?.[1]?.trim() ?? f;
    return `<li><a class="dropdown-item" href="${REPO}/blob/main/spec/${f}">${escapeHtml(title)}</a></li>`;
  })
  .join("\n                ");

// The conformance suite, counted from its files.
const caseFiles = readdirSync(join(ROOT, "conformance", "cases")).filter((f) => f.endsWith(".json"));
let caseCount = 0;
for (const f of caseFiles) caseCount += JSON.parse(read(ROOT, "conformance", "cases", f)).cases.length;

// The spec's status line ("**Status:** draft. ...") and the language version, as the repository states them.
const specStatus = /\*\*Status:\*\*\s*([A-Za-z -]+?)[.\n]/.exec(read(ROOT, "spec", "README.md"))?.[1] ?? "";
const versionLine = `Version ${escapeHtml(LANGUAGE_VERSION)}${specStatus ? `, ${escapeHtml(specStatus)} spec` : ""}.`;
const copyright = /^Copyright .+$/m.exec(read(ROOT, "NOTICE"))?.[0]?.replace(/^Copyright /, "Copyright © ") ?? "";
if (!copyright) fail("no copyright line in ../NOTICE");

const types = DATA_TYPES.map((t) => `<li><code class="pill">${t === "vector" ? "vector(n)" : t}</code></li>`).join("");
const chips = EXAMPLES.map(
  (e) => `<button class="chip" type="button" data-example="${e.id}" aria-pressed="false"><span class="chip-dot chip-dot-${e.expect === "ok" ? "ok" : "refused"}" aria-hidden="true"></span>${escapeHtml(e.label)}</button>`,
).join("\n            ");

// Questions and answers: a typo and a search without an index, refused by the parser, give the FAQ its examples.
const typoStatement = "g.V().hasLabel('document').values('titel')";
const typo = validate(typoStatement, { schema: library.schema });
if (typo.ok || !typo.refusals[0].hint) fail("the FAQ typo should be refused with a hint");
const noIndex = validate("g.V().hasLabel('topic').semanticSearch('name', $q, 3)", { schema: library.schema });
if (noIndex.ok) fail("the FAQ search without an index should be refused");
const FAQ = faq({
  typoStatement: escapeHtml(typoStatement),
  typoKind: typo.refusals[0].kind,
  typoHint: escapeHtml(typo.refusals[0].hint),
  indexKind: noIndex.refusals[0].kind,
});
const faqHtml = FAQ.map((f) =>
  [
    `          <div class="col-lg-6 fact" id="${f.id}">`,
    `            <h3>${escapeHtml(f.question)}</h3>`,
    `            <p>${f.answer}</p>`,
    ...(f.code ? [`            <figure class="code-box"><pre class="code" data-lang="gpp" data-check="${f.check}"><code>${escapeHtml(f.code)}</code></pre></figure>`] : []),
    `          </div>`,
  ].join("\n"),
).join("\n");

// Structured data: one graph per page, sharing the organization, the site and the language.
const textOf = (html) =>
  html.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const ORG = { "@type": "Organization", "@id": "https://harnessrouter.ai/#organization", name: "HarnessRouter Labs, Inc.", url: "https://harnessrouter.ai/" };
const LANGUAGE_DESCRIPTION =
  "An agent-native graph vector query language that builds on Apache TinkerPop's Gremlin, with a schema, search fused into traversals, and files.";
const WEBSITE = { "@type": "WebSite", "@id": `${SITE_URL}#website`, url: SITE_URL, name: "Gremlin++", description: LANGUAGE_DESCRIPTION, inLanguage: "en", publisher: { "@id": ORG["@id"] } };
const LANGUAGE = {
  "@type": "ComputerLanguage",
  "@id": `${SITE_URL}#language`,
  name: "Gremlin++",
  alternateName: ["Gremlin Plus Plus", "GremlinPP"],
  description: LANGUAGE_DESCRIPTION,
  url: SITE_URL,
};
const SOURCE = {
  "@type": "SoftwareSourceCode",
  "@id": `${SITE_URL}#source`,
  name: "Gremlin++",
  description: "The Gremlin++ specification, ANTLR grammar, conformance suite and reference parsers in TypeScript and Python.",
  about: { "@id": LANGUAGE["@id"] },
  version: LANGUAGE_VERSION,
  codeRepository: REPO,
  programmingLanguage: ["TypeScript", "Python"],
  isBasedOn: "https://tinkerpop.apache.org/gremlin.html",
  license: LICENSE_URL,
  creator: { "@id": ORG["@id"] },
};
const crumbs = (name, url) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Gremlin++", item: SITE_URL },
    { "@type": "ListItem", position: 2, name, item: url },
  ],
});
const jsonLdFor = (page, title, description) => {
  const url = SITE_URL + page.path;
  const webPage = { "@id": `${url}#webpage`, url, name: title, description, isPartOf: { "@id": WEBSITE["@id"] }, about: { "@id": LANGUAGE["@id"] }, inLanguage: "en" };
  const graph = [ORG, WEBSITE];
  if (page.id === "index") {
    graph.push(LANGUAGE, SOURCE, {
      "@type": "FAQPage",
      ...webPage,
      primaryImageOfPage: { "@type": "ImageObject", url: OG_IMAGE, width: 1200, height: 630 },
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: textOf(f.answer) + (f.code ? `\n\n${f.code}` : "") },
      })),
    });
  } else if (page.id === "playground") {
    graph.push(
      { "@type": "WebPage", ...webPage, breadcrumb: crumbs("Playground", url) },
      {
        "@type": "WebApplication",
        "@id": `${url}#app`,
        name: "Gremlin++ Playground",
        url,
        description,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript.",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        creator: { "@id": ORG["@id"] },
      },
    );
  } else {
    graph.push({ "@type": "WebPage", ...webPage, breadcrumb: crumbs(title.replace(/ · Gremlin\+\+$/, ""), url) });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
};

const headCommon = [
  `<link rel="icon" href="/favicon.ico" sizes="48x48">`,
  `<link rel="icon" href="img/logo-mark.svg" type="image/svg+xml">`,
  `<link rel="apple-touch-icon" href="/apple-touch-icon.png">`,
  `<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">`,
  `<meta name="theme-color" content="#0b0b0c" media="(prefers-color-scheme: dark)">`,
  `<meta property="og:locale" content="en_US">`,
  `<meta property="og:image" content="${OG_IMAGE}">`,
  `<meta property="og:image:width" content="1200">`,
  `<meta property="og:image:height" content="630">`,
  `<meta property="og:image:alt" content="${escapeHtml(OG_ALT)}">`,
  `<meta name="twitter:card" content="summary_large_image">`,
  `<meta name="twitter:image" content="${OG_IMAGE}">`,
  `<meta name="twitter:image:alt" content="${escapeHtml(OG_ALT)}">`,
  `<link rel="preconnect" href="https://fonts.googleapis.com">`,
  `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`,
  `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap">`,
  `<link rel="stylesheet" href="assets/styles.css?v=${buildId}">`,
  `<script>document.documentElement.classList.add("js")</script>`,
  `<script src="assets/site.js?v=${buildId}" defer></script>`,
].join("\n  ");

// Text placed inside code blocks is escaped here and coloured in step 4; HTML values go in as they are.
const textValues = {
  "schema-ddl": schemaDdl,
  "schema-json": json(ddl.schema),
  "schema-probe": schemaProbe,
  "schema-kind": probe.refusals[0].kind,
  "schema-hint": probe.refusals[0].hint ?? "",
  "tool-template": toolTemplate,
  "tool-schema": json(toolSchema),
  "bad-bindings": json(badBindings),
  "bad-refusal": json(refusalView(bad.refusals[0])),
  "snippet-output": snippetOutput,
  "library-text": libraryText.trim(),
  "case-count": String(caseCount),
  "area-count": String(caseFiles.length),
  "spec-parts": String(specFiles.length),
};
const htmlValues = {
  repo: REPO,
  "build-id": buildId,
  "head-common": headCommon,
  "json-ld": "",
  faq: faqHtml,
  "spec-menu": specMenu,
  "version-line": versionLine,
  copyright: escapeHtml(copyright),
  types,
  chips,
  header: read(SRC, "partials", "header.html"),
  footer: read(SRC, "partials", "footer.html"),
};

const fill = (html) => {
  // Partials hold placeholders of their own, so fill until none are left.
  for (let pass = 0; pass < 3 && /\{\{[a-z-]+\}\}/.test(html); pass++) {
    html = html.replace(/\{\{([a-z-]+)\}\}/g, (m, key) => {
      if (key in textValues) return escapeHtml(textValues[key]);
      if (key in htmlValues) return htmlValues[key];
      fail(`unknown placeholder ${m}`);
    });
  }
  return html;
};

// 4. Code blocks: check, then colour.
const unescape = (s) =>
  s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const attr = (attrs, name) => {
  const m = new RegExp(`${name}='([^']*)'|${name}="([^"]*)"`).exec(attrs);
  return m ? unescape(m[1] ?? m[2]) : undefined;
};
let checked = 0;
const processCode = (html, page) =>
  html.replace(/<pre class="([^"]*\bcode\b[^"]*)"([^>]*)><code>([\s\S]*?)<\/code><\/pre>/g, (whole, cls, attrs, body) => {
    const text = unescape(body);
    const lang = attr(attrs, "data-lang") ?? "gpp";
    const check = attr(attrs, "data-check");
    if (check === "schema") {
      const r = compileSchema(text);
      if (r.refusals.length) fail(`${page}: a schema block does not compile:\n${text}\n${JSON.stringify(r.refusals, null, 2)}`);
      checked++;
    } else if (check) {
      const bindingsText = attr(attrs, "data-bindings");
      const r = validate(text, {
        schema: attr(attrs, "data-schema") === "none" ? undefined : library.schema,
        bindings: bindingsText ? JSON.parse(bindingsText) : undefined,
      });
      const got = r.ok ? "ok" : r.refusals.map((f) => f.kind).join(",");
      if (got !== check) fail(`${page}: the page says ${check} but the parser says ${got} for:\n${text}\n${JSON.stringify(r.refusals, null, 2)}`);
      checked++;
    }
    const kept = attrs.replace(/\s*data-(check|schema|bindings)=('[^']*'|"[^"]*")/g, "");
    const classes = lang === "json" ? `${cls} code-wrap` : lang === "ts" || lang === "py" ? `${cls} code-soft` : cls;
    return `<pre class="${classes}"${kept}><code>${lang === "json" ? highlightJsonBlock(text) : highlight(text, lang)}</code></pre>`;
  });

// Every playground example must give the result its chip promises.
for (const e of EXAMPLES) {
  const r = validate(e.statement, { schema: e.schema === "library" ? library.schema : undefined, bindings: e.bindings ?? undefined });
  const got = r.ok ? "ok" : r.refusals.map((f) => f.kind).join(",");
  if (got !== e.expect) fail(`the playground example "${e.label}" should give ${e.expect} but gives ${got}`);
}

const filled = {};
const pageMeta = {};
for (const page of PAGES) {
  const raw = read(SRC, page.file);
  const title = textOf(/<title>([^<]*)<\/title>/.exec(raw)?.[1] ?? "");
  const description = textOf(/<meta name="description" content="([^"]*)">/.exec(raw)?.[1] ?? "");
  if (!title || !description) fail(`${page.file} needs a <title> and a meta description`);
  // Search results cut a longer title or description short.
  if (title.length > 65) fail(`${page.file}: the title is ${title.length} characters; keep it within 65`);
  if (description.length > 160) fail(`${page.file}: the meta description is ${description.length} characters; keep it within 160`);
  pageMeta[page.id] = { title, description };
  htmlValues["json-ld"] = page.path === undefined ? "" : jsonLdFor(page, title, description);
  let html = fill(raw);
  filled[page.id] = html;
  // The current page's own links say so.
  html = html.replace(new RegExp(`(<a class="(?:nav-link|dropdown-item))(" [^>]*data-page="${page.id}")`, "g"), `$1 is-active" aria-current="page$2`);
  html = processCode(html, page.file);
  for (const [, src] of html.matchAll(/<img[^>]+src="img\/([^"]+)"/g)) if (!images.has(src)) fail(`${page.file}: missing image img/${src}`);
  for (const [, tag] of html.matchAll(/(<img\b[^>]*>)/g)) if (!/\balt="/.test(tag)) fail(`${page.file}: an image has no alt text: ${tag}`);
  const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1s !== 1) fail(`${page.file} has ${h1s} h1 headings; a page has one`);
  // Every image link carries its file's content hash, so a changed picture is never served from a browser's cache.
  html = html.replace(/(src|href)="img\/([^"?]+)"/g, (_m, attr, f) =>
    images.has(f) ? `${attr}="img/${f}?v=${createHash("sha256").update(readFileSync(join(SRC, "img", f))).digest("hex").slice(0, 10)}"` : _m);
  writeFileSync(join(DIST, page.file), html);
}

// 5. For crawlers, search engines and answer engines: robots.txt, sitemap.xml, llms.txt and llms-full.txt.
const today = new Date().toISOString().slice(0, 10);
const lastmod = (paths) => {
  try {
    const out = execSync(`git log -1 --format=%cs -- ${paths.map((p) => `"${p}"`).join(" ")}`, { cwd: ROOT, stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
    return /^\d{4}-\d\d-\d\d$/.test(out) ? out : today;
  } catch {
    return today;
  }
};
const indexed = PAGES.filter((p) => p.path !== undefined);
writeFileSync(
  join(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    indexed.map((p) => `  <url>\n    <loc>${SITE_URL}${p.path}</loc>\n    <lastmod>${lastmod([...p.sources, ...SHARED_SOURCES])}</lastmod>\n  </url>\n`).join("") +
    `</urlset>\n`,
);
// Every crawler may read every page. Search and answer engines are named as well, so the intent is plain.
const AI_AGENTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot"];
writeFileSync(
  join(DIST, "robots.txt"),
  `# gremlinpp.org: every page may be read by search engines, answer engines and AI assistants.\n` +
    `User-agent: *\nAllow: /\n\n` +
    AI_AGENTS.map((a) => `User-agent: ${a}\n`).join("") +
    `Allow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`,
);

// llms-full.txt is the site's own text as Markdown, converted from the built pages, so it never says more or less
// than the site does.
const absolute = (href) => (/^[a-z]+:/.test(href) ? href : href === "./" ? SITE_URL : href.startsWith("#") ? SITE_URL + href : SITE_URL + href.replace(/^\.?\//, ""));
const LANGS = { gpp: "gremlin", json: "json", ts: "ts", py: "python" };
function htmlToMarkdown(html) {
  let s = /<main[^>]*>([\s\S]*?)<\/main>/.exec(html)?.[1] ?? "";
  const kept = [];
  const keep = (text) => `\u0000${kept.push(text) - 1}\u0000`;
  const P = "\u0002"; // paragraph break
  const N = "\u0001"; // line break
  s = s.replace(/<!--[\s\S]*?-->/g, "").replace(/<button[\s\S]*?<\/button>/g, "").replace(/<img[^>]*>/g, "");
  s = s.replace(/<span class="pp-badge">\+\+<\/span>/g, "");
  // A carousel slide shows its statement beside its title; in text the title comes first.
  s = s.replace(/(<figure class="code-box">(?:(?!<\/figure>)[\s\S])*<\/figure>)((?:(?!<figure)[\s\S])*?)(<h3 class="slide-title">[\s\S]*?<\/h3>)/g, "$3$2$1");
  const code = (attrs, body) => keep("```" + (LANGS[attr(attrs, "data-lang") ?? "gpp"] ?? "") + "\n" + unescape(body).replace(/\s+$/, "") + "\n```");
  s = s.replace(
    /<figure[^>]*>\s*(?:<figcaption>([\s\S]*?)<\/figcaption>)?\s*<pre([^>]*)><code>([\s\S]*?)<\/code><\/pre>\s*<\/figure>/g,
    (_m, cap, attrs, body) => `${P}${cap ? `${cap}:${P}` : ""}${code(attrs, body)}${P}`,
  );
  s = s.replace(/<pre([^>]*)><code>([\s\S]*?)<\/code><\/pre>/g, (_m, attrs, body) => `${P}${code(attrs, body)}${P}`);
  s = s.replace(/<code[^>]*>([\s\S]*?)<\/code>/g, (_m, body) => keep("`" + unescape(body.replace(/<[^>]+>/g, "")) + "`"));
  s = s.replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (_m, href, text) => `[${text}](${absolute(unescape(href))})`);
  s = s.replace(/<h([1-3])[^>]*>([\s\S]*?)<\/h\1>/g, (_m, n, text) => `${P}${"#".repeat(Number(n))} ${text}${P}`);
  s = s.replace(/<ol[^>]*>([\s\S]*?)<\/ol>/g, (_m, body) => {
    let i = 0;
    return P + body.replace(/<li[^>]*>/g, () => `${N}${++i}. `) + P;
  });
  s = s.replace(/<ul[^>]*>([\s\S]*?)<\/ul>/g, (_m, body) => P + body.replace(/<li[^>]*>/g, `${N}- `) + P);
  s = s.replace(/<(em|i)>([\s\S]*?)<\/\1>/g, "*$2*").replace(/<(strong|b)>([\s\S]*?)<\/\1>/g, "**$2**");
  s = s.replace(/<\/?(p|figcaption|figure|section|article|div)[^>]*>/g, P);
  s = unescape(s.replace(/<[^>]+>/g, ""));
  s = s
    .replace(/\s+/g, " ")
    .replace(/ ?\u0002[\s\u0002]*/g, "\n\n")
    .replace(/\n\n \u0001|\n\n\u0001/g, "\n\n")
    .replace(/ ?\u0001 ?/g, "\n")
    .replace(/\n{3,}/g, "\n\n");
  return s.replace(/\u0000(\d+)\u0000/g, (_m, i) => kept[Number(i)]).trim();
}
const SUMMARY =
  "Gremlin++ is an agent-native graph vector query language: one statement can walk the graph and run a vector search. " +
  "It builds on Apache TinkerPop's Gremlin the way C++ built on C: every Gremlin traversal keeps its meaning, and the additions give agents " +
  "a schema, full-text, semantic and vector search inside traversals, files, typed parameters that turn a query into a tool, and refusals an agent can act on.";
const homeText = htmlToMarkdown(filled.index).replace(/^# Gremlin\+\+\s*/, "");
const trademarksText = htmlToMarkdown(filled.trademarks);
if (!homeText.includes("## Frequently Asked Questions") || /<[a-z]/i.test(homeText + trademarksText)) fail("llms-full.txt did not convert cleanly");
writeFileSync(
  join(DIST, "llms-full.txt"),
  `# Gremlin++\n\n> ${SUMMARY}\n\n` +
    `This is the text of ${SITE_URL} and ${SITE_URL}trademarks.html as Markdown, made when the site was built (language version ${LANGUAGE_VERSION}). ` +
    `The Gremlin++ statements come from the site, where the reference parser checks them at build time.\n\n` +
    `${homeText}\n\n---\n\n${trademarksText}\n`,
);
writeFileSync(
  join(DIST, "llms.txt"),
  `# Gremlin++\n\n> ${SUMMARY}\n\n` +
    `Gremlin++ is a language, not a database: a specification, an ANTLR grammar, a conformance suite, and reference parsers in TypeScript and Python. ` +
    `It is licensed under the Apache License 2.0 and was created by HarnessRouter Labs, Inc. Apache TinkerPop and Gremlin are trademarks of the Apache Software Foundation; ` +
    `Gremlin++ is not affiliated with or endorsed by the Apache Software Foundation.\n\n` +
    `## Docs\n\n` +
    `- [Gremlin++ in full](${SITE_URL}llms-full.txt): the whole site as Markdown, with the schema, search, files, parameters, refusals and the questions and answers\n` +
    `- [Home](${SITE_URL}): ${pageMeta.index.description}\n` +
    `- [Questions and answers](${SITE_URL}#faq): ${FAQ.map((f) => f.question).join(" ")}\n` +
    `- [Playground](${SITE_URL}playground.html): ${pageMeta.playground.description}\n` +
    `- [Trademarks](${SITE_URL}trademarks.html): ${pageMeta.trademarks.description}\n\n` +
    `## Optional\n\n` +
    `- [Gremlin](https://tinkerpop.apache.org/gremlin.html): Apache TinkerPop's graph traversal language, which Gremlin++ builds on\n`,
);

console.log(
  `\nbuilt dist/ (build ${buildId}): ${PAGES.length} pages; ${checked} statements and schemas checked by the parser, ` +
    `${EXAMPLES.length} playground examples; ${caseCount} conformance cases in ${caseFiles.length} areas; ${specFiles.length} spec parts.`,
);
