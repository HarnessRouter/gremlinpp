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
import { escapeHtml, highlight, highlightJsonBlock, inlineJson } from "./src/highlight.js";

const SITE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(SITE, "..");
const SRC = join(SITE, "src");
const DIST = join(SITE, "dist");
const ASSETS = join(DIST, "assets");
const PARSER = join(ROOT, "parsers", "typescript");
const REPO = "https://github.com/HarnessRouter/gremlinpp";
const SITE_URL = "https://gremlinpp.org/";
const PAGES = [
  { file: "index.html", id: "index" },
  { file: "playground.html", id: "playground" },
  { file: "trademarks.html", id: "trademarks" },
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

const jsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "Gremlin++",
  description: "An agent-native graph vector query language that builds on Apache TinkerPop's Gremlin, with a schema, search fused into traversals, and files.",
  codeRepository: REPO,
  license: "https://www.apache.org/licenses/LICENSE-2.0",
  url: SITE_URL,
  creator: { "@type": "Organization", name: "HarnessRouter", url: "https://harnessrouter.ai" },
}).replace(/</g, "\\u003c");

const headCommon = [
  `<link rel="icon" href="img/logo-mark.svg" type="image/svg+xml">`,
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
  "json-ld": jsonLd,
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

for (const page of PAGES) {
  let html = fill(read(SRC, page.file));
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

console.log(
  `\nbuilt dist/ (build ${buildId}): ${PAGES.length} pages; ${checked} statements and schemas checked by the parser, ` +
    `${EXAMPLES.length} playground examples; ${caseCount} conformance cases in ${caseFiles.length} areas; ${specFiles.length} spec parts.`,
);
