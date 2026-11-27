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
import { getDanger, verboseLog } from "./helpers";

interface DangerViolation {
  message: string;
  file?: string;
  line?: number;
}

interface DiffChange {
  type: string;
  ln?: number;
  ln2?: number;
}

interface PullRequestRefs {
  head?: { sha?: string; repo?: { html_url?: string } | null };
  base?: { repo?: { html_url?: string } | null };
}

const RESULT_KINDS = ["fails", "warnings", "messages", "markdowns"] as const;

/**
 * Linhas do arquivo novo que o diff do PR mostra (adicionadas e de contexto), pela mesma regra
 * que o Danger usa para achar a posição do comentário. Vazio quando o arquivo não está no diff;
 * `null` quando o diff não pôde ser lido (aí o comentário fica como está).
 */
async function visibleLines(file: string): Promise<Set<number> | null> {
  try {
    const diff = await getDanger().git.structuredDiffForFile(file);
    const lines = new Set<number>();
    for (const chunk of diff?.chunks ?? []) {
      for (const change of chunk.changes as DiffChange[]) {
        if (change.type === "del") continue;
        if (typeof change.ln === "number") lines.add(change.ln);
        if (typeof change.ln2 === "number") lines.add(change.ln2);
      }
    }
    return lines;
  } catch (error) {
    verboseLog(`📍 diff de ${file} indisponível: o comentário fica inline (${String(error)})`);
    return null;
  }
}

/** A mensagem com a linha de onde ela é, logo depois do título (a primeira linha). */
function withLocation(message: string, file: string, line: number, pr: PullRequestRefs): string {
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
export async function moveOutOfDiffComments(): Promise<number> {
  const danger = getDanger() as unknown as {
    github?: { pr?: PullRequestRefs };
    git?: { structuredDiffForFile?: unknown };
  };
  const pr = danger?.github?.pr;
  const results = (global as any).results ?? (globalThis as any).results;
  if (!pr || !results || typeof danger.git?.structuredDiffForFile !== "function") return 0;

  const diffs = new Map<string, Promise<Set<number> | null>>();
  let moved = 0;
  for (const kind of RESULT_KINDS) {
    const list: unknown = results[kind];
    if (!Array.isArray(list)) continue;
    for (const violation of list as DangerViolation[]) {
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
