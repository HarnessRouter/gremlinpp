// The playground: the TypeScript reference parser, bundled into the page. Everything runs here, in the browser;
// nothing is sent anywhere, so it works offline once the page has loaded.
import { compileSchema, validate } from "../../parsers/typescript/dist/index.js";
import libraryText from "../../conformance/schemas/library.gpp";
import { EXAMPLES } from "./examples.js";
import { escapeHtml, highlightGpp, highlightJson, inlineJson } from "./highlight.js";

const $ = (id) => document.getElementById(id);

function init() {
  const root = $("playground-app");
  if (!root) return;
  const statement = $("pg-statement");
  const schemaSelect = $("pg-schema");
  const bindings = $("pg-bindings");
  const bindingsError = $("pg-bindings-error");
  const status = $("pg-status");
  const result = $("pg-result");
  const chips = [...root.querySelectorAll("[data-example]")];

  const library = compileSchema(libraryText);

  // Text areas grow with their content, so an example is never cut off.
  const fit = (t) => {
    t.style.height = "auto";
    t.style.height = `${t.scrollHeight + 2}px`;
  };

  let timer = 0;
  const schedule = () => {
    clearTimeout(timer);
    timer = setTimeout(run, 120);
  };

  function setStatus(kind, text) {
    status.className = `pill pill-${kind}`;
    status.textContent = text;
  }

  function readBindings() {
    const raw = bindings.value.trim();
    if (!raw) return { ok: true, value: undefined };
    try {
      const value = JSON.parse(raw);
      if (value === null || typeof value !== "object" || Array.isArray(value)) {
        return { ok: false, message: "Bindings must be a JSON object, such as {\"k\": 3}." };
      }
      return { ok: true, value };
    } catch (e) {
      return { ok: false, message: `Bindings are not valid JSON: ${e instanceof Error ? e.message : String(e)}` };
    }
  }

  function run() {
    const text = statement.value;
    const b = readBindings();
    bindings.setAttribute("aria-invalid", b.ok ? "false" : "true");
    bindingsError.hidden = b.ok;
    bindingsError.textContent = b.ok ? "" : b.message;

    if (!text.trim()) {
      setStatus("idle", "Waiting");
      result.innerHTML = `<p class="pg-note">Type a statement, or pick an example above.</p>`;
      return;
    }
    if (!b.ok) {
      setStatus("idle", "Waiting");
      result.innerHTML = `<p class="pg-note">Fix the bindings to check this statement.</p>`;
      return;
    }
    const useLibrary = schemaSelect.value === "library";
    if (useLibrary && library.refusals.length) {
      setStatus("refused", "Schema refused");
      result.innerHTML = renderRefusals(libraryText, library.refusals);
      return;
    }
    let r;
    try {
      r = validate(text, { schema: useLibrary ? library.schema : undefined, bindings: b.value });
    } catch (e) {
      setStatus("refused", "Error");
      result.innerHTML = `<p class="pg-note">The checker stopped on an internal error: ${escapeHtml(e instanceof Error ? e.message : String(e))}</p>`;
      return;
    }
    if (r.ok) {
      setStatus("ok", "Accepted");
      const parts = [useLibrary ? (b.value ? "Accepted against the library schema, with the bindings." : "Accepted against the library schema.")
        : "Accepted. With no schema, only syntax and parameter types are checked."];
      if (!b.value && r.parameters.length) parts.push("Without bindings, parameters are listed, not checked.");
      result.innerHTML = `<p class="pg-accepted"><span class="pg-check" aria-hidden="true"></span><span>${parts.join(" ")}</span></p>` +
        renderParameters(r);
    } else {
      const n = r.refusals.length;
      setStatus("refused", n === 1 ? "1 refusal" : `${n} refusals`);
      result.innerHTML = renderRefusals(text, r.refusals) + renderParameters(r);
    }
  }

  function renderRefusals(text, refusals) {
    const lines = text.split("\n");
    const items = refusals.map((f) => {
      const hasPos = typeof f.line === "number" && typeof f.column === "number";
      const pos = hasPos
        ? `<span class="pos"><span class="sr-only">line ${f.line}, column ${f.column}</span><span aria-hidden="true">${f.line}:${f.column}</span></span>`
        : "";
      let excerpt = "";
      if (hasPos && lines[f.line - 1] !== undefined) {
        const line = lines[f.line - 1];
        const caret = " ".repeat(Math.max(0, f.column - 1)) + "^";
        excerpt = `<pre class="excerpt" aria-hidden="true"><code>${highlightGpp(line)}\n<span class="caret">${caret}</span></code></pre>`;
      }
      const hint = f.hint ? `<p class="hint"><span class="hint-label">Hint</span><span>${escapeHtml(f.hint)}</span></p>` : "";
      return `<li class="refusal"><div class="refusal-head"><code class="kind">${escapeHtml(f.kind)}</code>${pos}</div>` +
        `<p class="msg">${escapeHtml(f.message)}</p>${excerpt}${hint}</li>`;
    });
    return `<h4 class="pg-sub">Refusals</h4><ol class="refusals">${items.join("")}</ol>`;
  }

  function renderParameters(r) {
    let body;
    if (!r.parameters.length) {
      const parsed = !r.refusals.some((f) => f.kind === "syntax_error");
      body = `<p class="pg-note">${parsed ? "This statement has no $name parameters." : "Parameters are listed once the statement parses."}</p>`;
    } else {
      const rows = r.parameters.map((p) =>
        `<tr><td data-label="Name"><code class="t-var">$${escapeHtml(p.name)}</code></td>` +
        `<td data-label="Type">${escapeHtml(p.type)}</td>` +
        `<td data-label="JSON Schema"><code class="schema-json">${highlightJson(inlineJson(p.schema))}</code></td></tr>`,
      );
      body = `<div class="table-wrap"><table class="params"><thead><tr><th scope="col">Name</th><th scope="col">Type</th>` +
        `<th scope="col">JSON Schema</th></tr></thead><tbody>${rows.join("")}</tbody></table></div>`;
    }
    return `<h4 class="pg-sub">Parameters</h4>${body}`;
  }

  function load(example) {
    statement.value = example.statement;
    schemaSelect.value = example.schema;
    bindings.value = example.bindings ? inlineJson(example.bindings) : "";
    fit(statement);
    fit(bindings);
    for (const c of chips) c.setAttribute("aria-pressed", String(c.dataset.example === example.id));
    run();
  }

  for (const c of chips) {
    c.addEventListener("click", () => {
      const ex = EXAMPLES.find((e) => e.id === c.dataset.example);
      if (ex) load(ex);
    });
  }
  const edited = (e) => {
    for (const c of chips) c.setAttribute("aria-pressed", "false");
    if (e.target instanceof HTMLTextAreaElement) fit(e.target);
    schedule();
  };
  statement.addEventListener("input", edited);
  bindings.addEventListener("input", edited);
  window.addEventListener("resize", () => {
    fit(statement);
    fit(bindings);
  });
  schemaSelect.addEventListener("change", edited);

  root.classList.add("is-ready");
  load(EXAMPLES[0]);
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
