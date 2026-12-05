// Builds the Gremlin++ website into site/dist.
//
//   1. Builds the TypeScript reference parser (../parsers/typescript), installing its dependencies first on a fresh
//      checkout, so the playground always runs the parser in this repository.
//   2. Bundles the playground (the parser, the library schema and the page script) for the browser with esbuild.
//   3. Fills the page template: every example output on the page (parameters, refusals, the canonical JSON form,
//      the conformance counts) is computed here by the reference parser, never typed by hand.
//   4. Checks every statement on the page marked data-check against the library schema and stops the build if the
//      parser disagrees with the page.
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

function sh(cmd, cwd) {
  console.log(`$ ${cmd}   (in ${cwd.replace(ROOT, ".")})`);
  execSync(cmd, { cwd, stdio: "inherit" });
}

function fail(message) {
  console.error(`\nbuild failed: ${message}`);
  process.exit(1);
}

// 1. The reference parser.
if (!existsSync(join(PARSER, "node_modules"))) sh("npm ci", PARSER);
sh("npm run build", PARSER);
const parser = await import(pathToFileURL(join(PARSER, "dist", "index.js")).href);
const { validate, compileSchema, STATIC_KINDS, RUNTIME_KINDS, DATA_TYPES, LANGUAGE_VERSION } = parser;

const libraryText = readFileSync(join(ROOT, "conformance", "schemas", "library.gpp"), "utf8");
const library = compileSchema(libraryText);
if (library.refusals.length) fail(`the library schema does not compile: ${JSON.stringify(library.refusals)}`);

// 2. Bundles.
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
copyFileSync(join(SRC, "favicon.svg"), join(ASSETS, "favicon.svg"));
const buildId = createHash("sha256")
  .update(readFileSync(join(ASSETS, "styles.css")))
  .update(readFileSync(join(ASSETS, "site.js")))
  .update(readFileSync(join(ASSETS, "playground.js")))
  .digest("hex")
  .slice(0, 10);

// 3. Page data, all computed by the parser or read from the repository.
// JSON for the page: a value goes on one line when it fits the width budget, so short objects and lists stay compact.
const JSON_WIDTH = 60;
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
const refusalOf = (statement, kind) => {
  const r = validate(statement, { schema: library.schema });
  if (r.ok || r.refusals[0].kind !== kind) fail(`expected ${kind} for ${statement}, got ${JSON.stringify(r)}`);
  return r.refusals[0];
};

const heroStatement = EXAMPLES[0].statement;
const hero = validate(heroStatement, { schema: library.schema });
if (!hero.ok) fail(`the hero statement is refused: ${JSON.stringify(hero.refusals)}`);
const heroResult =
  `<span class="pill pill-ok">Accepted</span>` +
  `<span class="statement-count">${hero.parameters.length} parameters</span>` +
  `<ul class="param-chips" aria-label="Parameters">` +
  hero.parameters.map((p) => `<li><code class="t-var">$${escapeHtml(p.name)}</code><span>${escapeHtml(p.type)}</span></li>`).join("") +
  `</ul>`;

const toolStatement = "g.addV('document')\n  .property('title', $title)\n  .property('pages', $pages)\n  .property('published', $published)";
const tool = validate(toolStatement, { schema: library.schema });
if (!tool.ok) fail(`the tool statement is refused: ${JSON.stringify(tool.refusals)}`);
const toolSchema = {
  type: "object",
  properties: Object.fromEntries(tool.parameters.map((p) => [p.name, p.schema])),
  required: tool.parameters.map((p) => p.name),
};

const bareStatement = "g.V().has('person', 'name', ana)";
const refusalStatement = "g.V().hasLabel('person')\n  .out('authored')\n  .values('titl')";

const ddlText = [
  "schema.vertexLabel('person')",
  "  .property('name', string).required()",
  "  .property('bio', string)",
  "    .index(fulltext)",
  "    .index(semantic, 768,",
  "      'example-embedder');",
  "",
  "schema.edgeLabel('knows')",
  "  .connect('person', 'person')",
  "  .property('since', datetime)",
].join("\n");
const ddl = compileSchema(ddlText);
if (ddl.refusals.length) fail(`the DDL example does not compile: ${JSON.stringify(ddl.refusals)}`);

// What each refusal kind means, after spec/07-refusals.md. Every kind the parser defines must have a line here.
const MEANINGS = {
  syntax_error: "The text is not Gremlin++: a bare word where a value goes, no statement or more than one, a misspelt type.",
  unbound_parameter: "A $name has no binding.",
  type_mismatch: "A value, literal or bound, does not fit where it is used.",
  unknown_label: "A label is not declared, or addV() has no label.",
  unknown_property: "A key is not a property of any label the element can have.",
  missing_property: "A new element would lack a required property that has no default.",
  not_indexed: "A search step names a property without the index that kind of search needs.",
  invalid_connection: "An edge would join, or a hop would follow, labels the edge label does not connect.",
  schema_error: "A schema breaks one of the schema rules.",
  not_found: "The element the statement addresses is not there.",
  conflict: "A write collides with what is there.",
  unsupported: "A step or argument form the implementation does not support. The refusal names the step.",
  limit_exceeded: "The statement goes past one of the implementation's limits. The refusal names the limit in words.",
};
const allKinds = [...STATIC_KINDS, ...RUNTIME_KINDS];
for (const k of allKinds) if (!MEANINGS[k]) fail(`no meaning written for the refusal kind ${k}`);
for (const k of Object.keys(MEANINGS)) if (!allKinds.includes(k)) fail(`${k} is not a refusal kind of the parser`);
const kindRows = (kinds) =>
  kinds.map((k) => `<div class="kind-row"><dt><code class="pill pill-refused">${k}</code></dt><dd>${escapeHtml(MEANINGS[k])}</dd></div>`).join("\n");
const staticKinds = kindRows(STATIC_KINDS);
const runtimeKinds = kindRows(RUNTIME_KINDS);
const types = DATA_TYPES.map((t) => `<li><code class="pill pill-soft">${t === "vector" ? "vector(n)" : t}</code></li>`).join("\n");

// The conformance suite, counted from its files.
const caseFiles = readdirSync(join(ROOT, "conformance", "cases")).filter((f) => f.endsWith(".json")).sort();
let caseCount = 0;
const areas = [];
for (const f of caseFiles) {
  const d = JSON.parse(readFileSync(join(ROOT, "conformance", "cases", f), "utf8"));
  caseCount += d.cases.length;
  areas.push(String(d.area).split(":")[0].trim().toLowerCase());
}
const areaList = areas.length > 1 ? `${areas.slice(0, -1).join(", ")} and ${areas.at(-1)}` : areas.join("");

// The spec's status line ("**Status:** draft. ...") and the language version, as the repository states them.
const specReadme = join(ROOT, "spec", "README.md");
const specStatus = existsSync(specReadme) ? (/\*\*Status:\*\*\s*([A-Za-z -]+?)[.\n]/.exec(readFileSync(specReadme, "utf8"))?.[1] ?? "") : "";
const statusWord = specStatus ? specStatus[0].toUpperCase() + specStatus.slice(1) : "";
const versionLine = `Version ${escapeHtml(LANGUAGE_VERSION)}${statusWord ? ` · ${escapeHtml(statusWord)} spec` : ""} · Apache-2.0`;

const jsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "Gremlin++",
  description: "An open, agent-native graph query language: Apache TinkerPop's Gremlin with search inside traversals, typed parameters, structured refusals and a schema that is part of the language.",
  codeRepository: REPO,
  license: "https://www.apache.org/licenses/LICENSE-2.0",
  programmingLanguage: "Gremlin++",
  creator: { "@type": "Organization", name: "HarnessRouter", url: "https://harnessrouter.ai" },
}).replace(/</g, "\\u003c");

const chips = EXAMPLES.map(
  (e) => `<button class="chip" type="button" data-example="${e.id}" aria-pressed="false"><span class="chip-dot chip-dot-${e.expect === "ok" ? "ok" : "refused"}" aria-hidden="true"></span>${escapeHtml(e.label)}</button>`,
).join("\n");

// Text placed inside code blocks is escaped here and coloured in step 4; HTML placeholders go in as they are.
const textValues = {
  "hero-statement": heroStatement,
  "tool-statement": toolStatement,
  "tool-schema": json(toolSchema),
  "bare-statement": bareStatement,
  "bare-refusal": json(refusalView(refusalOf(bareStatement, "syntax_error"))),
  "refusal-statement": refusalStatement,
  "refusal-json": json(refusalView(refusalOf(refusalStatement, "unknown_property"))),
  "ddl-text": ddlText,
  "ddl-json": json(ddl.schema),
  "library-text": libraryText.trim(),
  "case-count": String(caseCount),
  "area-count": String(areas.length),
  "area-list": areaList,
};
const htmlValues = {
  repo: REPO,
  "build-id": buildId,
  "json-ld": jsonLd,
  "hero-result": heroResult,
  "static-kinds": staticKinds,
  "runtime-kinds": runtimeKinds,
  types,
  chips,
  "version-line": versionLine,
  "spec-status": statusWord ? `<span class="pill pill-soft pill-xs">${escapeHtml(statusWord)}</span>` : "",
};

let html = readFileSync(join(SRC, "index.html"), "utf8");
html = html.replace(/\{\{([a-z-]+)\}\}/g, (m, key) => {
  if (key in textValues) return escapeHtml(textValues[key]);
  if (key in htmlValues) return htmlValues[key];
  fail(`unknown placeholder ${m}`);
});

// 4. Code blocks: check, then colour.
const unescape = (s) =>
  s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const attr = (attrs, name) => {
  const m = new RegExp(`${name}='([^']*)'|${name}="([^"]*)"`).exec(attrs);
  return m ? unescape(m[1] ?? m[2]) : undefined;
};
let checked = 0;
html = html.replace(/<pre class="([^"]*\bcode\b[^"]*)"([^>]*)><code>([\s\S]*?)<\/code><\/pre>/g, (whole, cls, attrs, body) => {
  const text = unescape(body);
  const lang = attr(attrs, "data-lang") ?? "gpp";
  const check = attr(attrs, "data-check");
  if (check) {
    const bindingsText = attr(attrs, "data-bindings");
    const r = validate(text, {
      schema: attr(attrs, "data-schema") === "none" ? undefined : library.schema,
      bindings: bindingsText ? JSON.parse(bindingsText) : undefined,
    });
    const got = r.ok ? "ok" : r.refusals.map((f) => f.kind).join(",");
    if (got !== check) fail(`the page says ${check} but the parser says ${got} for:\n${text}\n${JSON.stringify(r.refusals, null, 2)}`);
    checked++;
  }
  const kept = attrs.replace(/\s*data-(check|schema|bindings)=('[^']*'|"[^"]*")/g, "");
  const classes = lang === "json" ? `${cls} code-wrap` : cls;
  return `<pre class="${classes}"${kept}><code>${lang === "json" ? highlightJsonBlock(text) : highlight(text, lang)}</code></pre>`;
});

// Every playground example must give the result its chip promises.
for (const e of EXAMPLES) {
  const r = validate(e.statement, { schema: e.schema === "library" ? library.schema : undefined, bindings: e.bindings ?? undefined });
  const got = r.ok ? "ok" : r.refusals.map((f) => f.kind).join(",");
  if (got !== e.expect) fail(`the example "${e.label}" should give ${e.expect} but gives ${got}`);
}

writeFileSync(join(DIST, "index.html"), html);
console.log(`\nbuilt dist/ (build ${buildId}): ${checked} statements on the page and ${EXAMPLES.length} playground examples checked by the parser; ${caseCount} conformance cases in ${areas.length} areas.`);
