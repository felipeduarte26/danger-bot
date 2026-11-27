"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.moveOutOfDiffComments = moveOutOfDiffComments;
/**
 * Comentários de linha fora do diff do PR, no GitHub.
 *
 * O Danger manda todos os comentários de linha numa review só. Se uma das linhas não está no
 * diff, o GitHub recusa a review inteira ("Position could not be resolved") e o Danger joga todos
 * no comentário principal, sem arquivo nem linha. Antes de o Danger publicar, os que estão fora
 * do diff saem do inline e vão para o comentário principal com o link da linha; os outros
 * continuam inline.
 *
 * Interno: chamado pelo `executeDangerBot` depois dos plugins, não exportado pelo pacote.
 */
const helpers_1 = require("./helpers");
const RESULT_KINDS = ["fails", "warnings", "messages", "markdowns"];
/**
 * Linhas do arquivo novo que o diff do PR mostra (adicionadas e de contexto), pela mesma regra
 * que o Danger usa para achar a posição do comentário. Vazio quando o arquivo não está no diff;
 * `null` quando o diff não pôde ser lido (aí o comentário fica como está).
 */
async function visibleLines(file) {
  try {
    const diff = await (0, helpers_1.getDanger)().git.structuredDiffForFile(file);
    const lines = new Set();
    for (const chunk of diff?.chunks ?? []) {
      for (const change of chunk.changes) {
        if (change.type === "del") continue;
        if (typeof change.ln === "number") lines.add(change.ln);
        if (typeof change.ln2 === "number") lines.add(change.ln2);
      }
    }
    return lines;
  } catch (error) {
    (0, helpers_1.verboseLog)(
      `📍 diff de ${file} indisponível: o comentário fica inline (${String(error)})`
    );
    return null;
  }
}
/** A mensagem com a linha de onde ela é, logo depois do título (a primeira linha). */
function withLocation(message, file, line, pr) {
  const repo = pr.head?.repo?.html_url ?? pr.base?.repo?.html_url;
  const sha = pr.head?.sha;
  const label = `\`${file}\` linha ${line}`;
  const encodedPath = file.split("/").map(encodeURIComponent).join("/");
  const location = `📍 ${repo && sha ? `[${label}](${repo}/blob/${sha}/${encodedPath}#L${line})` : label} (fora do diff do PR)`;
  const [title, ...rest] = message.split("\n");
  return rest.length > 0 ? [title, "", location, ...rest].join("\n") : `${title}\n\n${location}`;
}
/**
 * No GitHub, tira do inline os resultados (fail, warn, message e markdown) cuja linha não está
 * no diff do PR e põe nela o link da linha. Devolve quantos mudaram. Fora do GitHub, ou sem os
 * resultados do Danger, não faz nada.
 */
async function moveOutOfDiffComments() {
  const danger = (0, helpers_1.getDanger)();
  const pr = danger?.github?.pr;
  const results = global.results ?? globalThis.results;
  if (!pr || !results || typeof danger.git?.structuredDiffForFile !== "function") return 0;
  const diffs = new Map();
  let moved = 0;
  for (const kind of RESULT_KINDS) {
    const list = results[kind];
    if (!Array.isArray(list)) continue;
    for (const violation of list) {
      if (
        typeof violation?.file !== "string" ||
        violation.line === undefined ||
        violation.line === null
      )
        continue;
      const line = Number(violation.line);
      let lines = diffs.get(violation.file);
      if (lines === undefined) {
        lines = visibleLines(violation.file);
        diffs.set(violation.file, lines);
      }
      const visible = await lines;
      if (visible === null || visible.has(line)) continue;
      violation.message = withLocation(violation.message, violation.file, line, pr);
      delete violation.file;
      delete violation.line;
      moved++;
    }
  }
  if (moved > 0) {
    console.log(
      `📍 ${moved} comentário(s) de linha fora do diff do PR vão para o comentário principal, com o link da linha (no GitHub, um deles recusaria a review inteira)`
    );
  }
  return moved;
}
