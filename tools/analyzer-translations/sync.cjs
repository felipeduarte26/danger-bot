#!/usr/bin/env node
/**
 * Traduções do flutter-analyze: confere o que falta e gera o módulo do plugin.
 *
 *   node tools/analyzer-translations/sync.cjs --check     # só relata o que falta (sai com 1 se faltar)
 *   node tools/analyzer-translations/sync.cjs             # relata e gera analyzer-diagnostics.ts
 *   node tools/analyzer-translations/sync.cjs --todo      # lista, em JSON, as frases sem tradução
 *
 * Opções:
 *   --pub-cache <pasta>  cache do pub com os pacotes analyzer e _fe_analyzer_shared
 *                        (padrão: ~/.pub-cache/hosted/pub.dev). Lê todas as versões a partir do
 *                        analyzer 9 e do _fe_analyzer_shared 85, para reconhecer a frase de cada uma
 *   --rules <arquivo>    rules.json do linter (padrão: baixa do repositório do Dart SDK)
 *
 * Fontes:
 *   - diagnósticos: messages.yaml do analyzer e do _fe_analyzer_shared (só as entradas com
 *     analyzerCode). Os marcadores (#p0 até a 9.x, #nome depois) viram {0}, {1}... na ordem de
 *     `parameters`. Um código pode ter várias frases: casos diferentes do mesmo diagnóstico ou o
 *     texto revisto de uma versão para outra;
 *   - lints: pkg/linter/tool/machine/rules.json do Dart SDK (nome e estado);
 *   - traduções dos diagnósticos: diagnostics.pt-BR.json. O valor é o texto em pt-BR (código com uma
 *     frase só) ou um objeto `frase em inglês → texto em pt-BR` (código com várias frases), sempre
 *     com os mesmos {0} da frase original;
 *   - traduções dos lints: a tabela `translations` de flutter-analyze.ts.
 */
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const yaml = require("js-yaml");

const ROOT = path.resolve(__dirname, "..", "..");
const PLUGIN = path.join(ROOT, "src/plugins/flutter/flutter-analyze/flutter-analyze.ts");
const OUTPUT = path.join(ROOT, "src/plugins/flutter/flutter-analyze/analyzer-diagnostics.ts");
const TRANSLATIONS = path.join(__dirname, "diagnostics.pt-BR.json");
const RULES_URL =
  "https://raw.githubusercontent.com/dart-lang/sdk/main/pkg/linter/tool/machine/rules.json";
const MIN_ANALYZER = 9;
const MIN_FE_SHARED = 85;

function option(name) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

/** `analyzer-14.3.0` → [14, 3, 0]. */
const versionOf = (folder) => path.basename(folder).replace(/^.*?-(\d+\.\d+\.\d+)$/, "$1");
const semver = (v) => v.split(".").map(Number);
const byVersion = (a, b) => {
  const [x, y] = [semver(versionOf(a)), semver(versionOf(b))];
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
};

/** As pastas `<pacote>-x.y.z` do cache com messages.yaml, a partir da versão `min`. */
function packages(cache, name, min) {
  if (!fs.existsSync(cache)) return [];
  return fs
    .readdirSync(cache)
    .filter(
      (d) => d.startsWith(`${name}-`) && /\d+\.\d+\.\d+$/.test(d) && semver(versionOf(d))[0] >= min
    )
    .map((d) => path.join(cache, d))
    .filter((d) => fs.existsSync(path.join(d, "messages.yaml")))
    .sort(byVersion);
}

/** `undefinedNamedParameter`, `UNDEFINED_NAMED_PARAMETER` ou `ParserErrorCode.X` → `undefined_named_parameter`. */
function codeOf(key) {
  const name = String(key).split(".").pop();
  if (/^[A-Z0-9_]+$/.test(name)) return name.toLowerCase();
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1_$2")
    .toLowerCase();
}

/** A frase com {0}, {1}...: `#p0` direto; `#nome` na ordem de `parameters` (ou de aparição, sem a lista). */
function messageOf(entry) {
  let message = entry.problemMessage.replace(/#p(\d+)/g, "{$1}");
  const names =
    entry.parameters && typeof entry.parameters === "object"
      ? Object.keys(entry.parameters).map((p) => p.split(/\s+/).pop())
      : [...new Set([...message.matchAll(/#(\w+)/g)].map((m) => m[1]))];
  names.forEach((name, i) => {
    message = message.replace(new RegExp(`#${name}(?!\\w)`, "g"), `{${i}}`);
  });
  return message;
}

/** Código → frases (sem repetir, na ordem das versões) e se alguma entrada tem página publicada. */
function readDiagnostics(cache) {
  const diagnostics = new Map();
  const add = (code, entry) => {
    const known = diagnostics.get(code) ?? { code, messages: [], docs: false };
    const message = messageOf(entry);
    if (!known.messages.includes(message)) known.messages.push(message);
    known.docs ||= entry.hasPublishedDocs === true;
    diagnostics.set(code, known);
  };
  const analyzers = packages(cache, "analyzer", MIN_ANALYZER);
  const shared = packages(cache, "_fe_analyzer_shared", MIN_FE_SHARED);
  for (const folder of analyzers) {
    const doc = yaml.load(fs.readFileSync(path.join(folder, "messages.yaml"), "utf8"));
    for (const entries of Object.values(doc)) {
      if (!entries || typeof entries !== "object") continue;
      for (const [key, entry] of Object.entries(entries)) {
        if (entry && typeof entry.problemMessage === "string")
          add(codeOf(entry.sharedName ?? key), entry);
      }
    }
  }
  for (const folder of shared) {
    const doc = yaml.load(fs.readFileSync(path.join(folder, "messages.yaml"), "utf8"));
    for (const entry of Object.values(doc)) {
      if (!entry || typeof entry.problemMessage !== "string" || !entry.analyzerCode) continue;
      for (const analyzerCode of [].concat(entry.analyzerCode)) add(codeOf(analyzerCode), entry);
    }
  }
  if (analyzers.length === 0)
    throw new Error(`nenhum pacote analyzer ${MIN_ANALYZER}+ em ${cache}: use --pub-cache <pasta>`);
  return {
    diagnostics,
    versions: { analyzer: analyzers.map(versionOf), shared: shared.map(versionOf) },
  };
}

async function readRules() {
  const file = option("--rules");
  if (file) return JSON.parse(fs.readFileSync(file, "utf8"));
  const response = await fetch(RULES_URL);
  if (!response.ok) throw new Error(`não deu para baixar ${RULES_URL}: ${response.status}`);
  return response.json();
}

/** As chaves da tabela `translations` de flutter-analyze.ts (lints e diagnósticos antigos). */
function readPluginTable() {
  const source = fs.readFileSync(PLUGIN, "utf8");
  const table = source.slice(
    source.indexOf("const translations"),
    source.indexOf("const translated = translations")
  );
  return new Set([...table.matchAll(/^\s+([a-z0-9_]+):/gm)].map((m) => m[1]));
}

const placeholders = (text) =>
  [...new Set([...text.matchAll(/\{(\d+)\}/g)].map((m) => m[1]))].sort().join(",");

/**
 * Os pares [pt-BR, frase original] de um código. Texto simples vale para a frase única do código;
 * com várias frases, cada uma precisa da sua no objeto.
 */
function pairsOf(diagnostic, value) {
  if (value === undefined) return { pairs: [], uncovered: diagnostic.messages, unknownKeys: [] };
  if (typeof value === "string") {
    return diagnostic.messages.length === 1
      ? { pairs: [[value, diagnostic.messages[0]]], uncovered: [], unknownKeys: [] }
      : { pairs: [], uncovered: diagnostic.messages, unknownKeys: [] };
  }
  const pairs = diagnostic.messages.filter((m) => m in value).map((m) => [value[m], m]);
  const uncovered = diagnostic.messages.filter((m) => !(m in value));
  const unknownKeys = Object.keys(value).filter((k) => !diagnostic.messages.includes(k));
  return { pairs, uncovered, unknownKeys };
}

function render(versions, diagnostics, translations, lintNames) {
  // nome que também é lint: o caso comum é o lint, e o link fica na página dele
  const all = [...diagnostics.values()].filter((d) => !lintNames.has(d.code));
  const documented = all
    .filter((d) => d.docs)
    .map((d) => d.code)
    .sort();
  const undocumented = all
    .filter((d) => !d.docs)
    .map((d) => d.code)
    .sort();
  const entries = Object.keys(translations)
    .filter((code) => diagnostics.has(code))
    .sort()
    .flatMap((code) => {
      const { pairs } = pairsOf(diagnostics.get(code), translations[code]);
      return pairs.length > 0 ? [`  ${code}: ${JSON.stringify(pairs)},`] : [];
    });
  const list = (codes) => codes.map((c) => `  ${JSON.stringify(c)},`).join("\n");
  return `/**
 * Diagnósticos do analyzer do Dart para o flutter-analyze.
 *
 * GERADO por tools/analyzer-translations/sync.cjs a partir do messages.yaml dos pacotes
 * analyzer ${versions.analyzer.join(", ")} e _fe_analyzer_shared ${versions.shared.join(", ")}
 * (Dart SDK, licença BSD-3-Clause) e de tools/analyzer-translations/diagnostics.pt-BR.json.
 * Não edite à mão: mude o JSON e rode o script.
 */

/** Diagnósticos com página em dart.dev/tools/diagnostics. */
export const DOCUMENTED_DIAGNOSTICS: ReadonlySet<string> = new Set([
${list(documented)}
]);

/** Diagnósticos sem página na documentação (o comentário mostra só o código). */
export const UNDOCUMENTED_DIAGNOSTICS: ReadonlySet<string> = new Set([
${list(undocumented)}
]);

/**
 * Código → pares [frase em pt-BR, frase original do analyzer], com os mesmos {0}. Um par por frase
 * do código (casos diferentes ou o texto de outra versão do analyzer).
 */
export const DIAGNOSTIC_TRANSLATIONS: Readonly<Record<string, readonly (readonly [string, string])[]>> = {
${entries.join("\n")}
};
`;
}

async function main() {
  const check = process.argv.includes("--check");
  const todo = process.argv.includes("--todo");
  const cache = option("--pub-cache") ?? path.join(os.homedir(), ".pub-cache/hosted/pub.dev");
  const { diagnostics, versions } = readDiagnostics(cache);
  const translations = JSON.parse(fs.readFileSync(TRANSLATIONS, "utf8"));
  const table = readPluginTable();
  const rules = await readRules();

  const lintNames = new Set(rules.map((r) => r.name));
  const missingLints = rules.filter((r) => r.state !== "removed" && !table.has(r.name));
  const documented = [...diagnostics.values()].filter((d) => d.docs && !table.has(d.code));
  const uncovered = documented.flatMap((d) =>
    pairsOf(d, translations[d.code]).uncovered.map((message) => ({ code: d.code, message }))
  );
  const stale = Object.keys(translations).filter((code) => !diagnostics.has(code));
  const unknownKeys = Object.keys(translations)
    .filter((code) => diagnostics.has(code))
    .flatMap((code) =>
      pairsOf(diagnostics.get(code), translations[code]).unknownKeys.map((k) => `${code}: ${k}`)
    );
  const mismatched = Object.keys(translations)
    .filter((code) => diagnostics.has(code))
    .flatMap((code) =>
      pairsOf(diagnostics.get(code), translations[code]).pairs.map(([pt, en]) => ({ code, pt, en }))
    )
    .filter(({ pt, en }) => placeholders(pt) !== placeholders(en));
  const shared = [...diagnostics.keys()].filter((code) => lintNames.has(code));

  if (todo) {
    const out = {};
    for (const { code, message } of uncovered) (out[code] ??= []).push(message);
    console.log(JSON.stringify(out, null, 2));
    return;
  }

  const docsCount = [...diagnostics.values()].filter((d) => d.docs).length;
  console.log(
    `analyzer ${versions.analyzer.join(", ")} · _fe_analyzer_shared ${versions.shared.join(", ")}\n` +
      `${diagnostics.size} diagnósticos (${docsCount} com página) · ${rules.length} lints`
  );
  const report = (title, items, show) => {
    console.log(`\n${title}: ${items.length}`);
    for (const item of items) console.log(`  ${show(item)}`);
  };
  report(
    "Lints sem tradução (tabela de flutter-analyze.ts)",
    missingLints,
    (r) => `${r.name} (${r.state}) — ${r.description}`
  );
  report(
    "Frases de diagnósticos com página sem tradução (diagnostics.pt-BR.json)",
    uncovered,
    (u) => `${u.code} — ${u.message}`
  );
  report("Traduções de códigos que não existem mais", stale, (c) => c);
  report("Frases traduzidas que não existem mais", unknownKeys, (k) => k);
  report(
    "Traduções com marcadores diferentes da frase original",
    mismatched,
    (m) => `${m.code}: ${m.en} → ${m.pt}`
  );
  if (shared.length > 0)
    report(
      "Nomes que são lint e diagnóstico ao mesmo tempo (tratados como lint)",
      shared,
      (c) => c
    );
  const fallback = [...diagnostics.values()].filter(
    (d) => !d.docs && !table.has(d.code) && !(d.code in translations)
  );
  console.log(
    `\nSem página e sem tradução (saem com o aviso de mensagem sem tradução): ${fallback.length}`
  );

  const gaps = missingLints.length + uncovered.length + mismatched.length;
  if (check) process.exit(gaps > 0 ? 1 : 0);
  if (mismatched.length > 0) {
    console.error("\nCorrija os marcadores antes de gerar o módulo.");
    process.exit(1);
  }
  fs.writeFileSync(OUTPUT, render(versions, diagnostics, translations, lintNames));
  execFileSync(
    path.join(ROOT, "node_modules/.bin/prettier"),
    ["--write", "--log-level", "warn", OUTPUT],
    {
      stdio: "inherit",
    }
  );
  console.log(`\nGerado: ${path.relative(ROOT, OUTPUT)}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
