/**
 * Comentários de linha fora do diff do PR (src/inline-diff.ts). Rodam sobre o build: `npm test`
 * (ou `DANGER_BOT_DIST=<pasta> node --test tests/`).
 */
"use strict";
const { test, afterEach } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");

const dist = process.env.DANGER_BOT_DIST
  ? path.resolve(process.env.DANGER_BOT_DIST)
  : path.join(__dirname, "..", "dist");
const { moveOutOfDiffComments } = require(path.join(dist, "inline-diff"));

const REPO = "https://github.com/acme/app";
const SHA = "abc123";

/** Diff no formato do Danger: `add` com `ln`, `normal` (contexto) com `ln1`/`ln2`, `del` com `ln`. */
const DIFFS = {
  "lib/a.dart": {
    chunks: [
      {
        changes: [
          { type: "normal", ln1: 9, ln2: 9, content: " contexto" },
          { type: "del", ln: 10, content: "-removida" },
          { type: "add", ln: 10, content: "+nova" },
          { type: "normal", ln1: 11, ln2: 11, content: " contexto" },
        ],
      },
    ],
  },
};

function setup({ github = true, diffs = DIFFS, failing = [] } = {}) {
  const calls = [];
  global.danger = {
    github: github ? { pr: { head: { sha: SHA, repo: { html_url: REPO } } } } : undefined,
    git: {
      structuredDiffForFile: async (file) => {
        calls.push(file);
        if (failing.includes(file)) throw new Error("API fora do ar");
        return diffs[file] ?? null;
      },
    },
  };
  global.results = { fails: [], warnings: [], messages: [], markdowns: [] };
  return calls;
}

afterEach(() => {
  delete global.danger;
  delete global.results;
});

test("no GitHub, comentário fora do diff vai para o comentário principal com o link da linha", async () => {
  const calls = setup();
  global.results.markdowns.push(
    { message: "TITULO\n\nDescrição.", file: "lib/a.dart", line: 10 }, // adicionada
    { message: "CONTEXTO\n\nDescrição.", file: "lib/a.dart", line: 11 }, // contexto: o GitHub aceita
    { message: "FORA\n\nDescrição.", file: "lib/a.dart", line: 205 },
    { message: "SEM DIFF\n\nDescrição.", file: "lib/b.dart", line: 3 } // arquivo fora do PR
  );
  global.results.fails.push({ message: "**RESUMO** — `lib/a.dart`" }); // sem arquivo: não mexe

  assert.equal(await moveOutOfDiffComments(), 2);

  const [added, context, outside, noDiff] = global.results.markdowns;
  assert.deepEqual(added, { message: "TITULO\n\nDescrição.", file: "lib/a.dart", line: 10 });
  assert.deepEqual(context, { message: "CONTEXTO\n\nDescrição.", file: "lib/a.dart", line: 11 });
  assert.deepEqual(outside, {
    message: `FORA\n\n📍 [\`lib/a.dart\` linha 205](${REPO}/blob/${SHA}/lib/a.dart#L205) (fora do diff do PR)\n\nDescrição.`,
  });
  assert.equal(noDiff.file, undefined);
  assert.equal(noDiff.line, undefined);
  assert.match(noDiff.message, /^SEM DIFF\n\n📍 \[`lib\/b.dart` linha 3\]/);
  assert.deepEqual(global.results.fails, [{ message: "**RESUMO** — `lib/a.dart`" }]);
  // o diff de cada arquivo é lido uma vez
  assert.deepEqual(calls.sort(), ["lib/a.dart", "lib/b.dart"]);
});

test("vale para fail, warn e message com arquivo e linha, e para mensagem de uma linha", async () => {
  setup();
  global.results.fails.push({ message: "**FAIL** direto", file: "lib/a.dart", line: 1 });
  global.results.warnings.push({ message: "WARN", file: "lib/a.dart", line: 2 });
  global.results.messages.push({ message: "MSG", file: "lib/a.dart", line: 10 });

  assert.equal(await moveOutOfDiffComments(), 2);
  assert.equal(global.results.fails[0].file, undefined);
  assert.match(global.results.fails[0].message, /^\*\*FAIL\*\* direto\n\n📍 /);
  assert.equal(global.results.warnings[0].line, undefined);
  assert.equal(global.results.messages[0].line, 10);
});

test("fora do GitHub não faz nada", async () => {
  setup({ github: false });
  global.results.markdowns.push({ message: "FORA", file: "lib/a.dart", line: 205 });

  assert.equal(await moveOutOfDiffComments(), 0);
  assert.deepEqual(global.results.markdowns[0], { message: "FORA", file: "lib/a.dart", line: 205 });
});

test("diff que não pôde ser lido deixa o comentário como está", async () => {
  setup({ failing: ["lib/a.dart"] });
  global.results.markdowns.push({ message: "FORA", file: "lib/a.dart", line: 205 });

  assert.equal(await moveOutOfDiffComments(), 0);
  assert.equal(global.results.markdowns[0].line, 205);
});

test("sem link quando o PR não informa o repositório", async () => {
  setup();
  global.danger.github.pr = {};
  global.results.markdowns.push({ message: "FORA", file: "lib/a.dart", line: 205 });

  await moveOutOfDiffComments();
  assert.equal(
    global.results.markdowns[0].message,
    "FORA\n\n📍 `lib/a.dart` linha 205 (fora do diff do PR)"
  );
});
