/**
 * DANGER PLUGIN INTERFACE
 * =========================
 * Interface padronizada para todos os plugins de Danger
 *
 * Cada plugin deve implementar esta interface para garantir
 * consistência e facilitar manutenção
 */

// Não importar tipos do Danger - usar 'any' para evitar problemas de ESM
// O Danger JS injeta o objeto 'danger' em runtime

// Re-exportar helpers para facilitar imports
export {
  getDanger,
  sendMessage,
  sendWarn,
  sendFail,
  sendMarkdown,
  sendReport,
  TABLE_ROWS_MARKER,
  scheduleTask,
  getAllChangedFiles,
  getDartFiles,
  getDartFilesInDirectory,
  getDomainDartFiles,
  getDataDartFiles,
  getPresentationDartFiles,
  getFilesMatching,
  getFilesByExtension,
  hasFilesMatching,
  getFileContent,
  fileContainsPattern,
  getPRDescription,
  getPRTitle,
  getLinesChanged,
  getLineStats,
  isInLayer,
  setIgnoredFiles,
  getIgnoredFiles,
  setVerbose,
  isVerbose,
  setActivePlugins,
  isPluginActive,
  verboseLog,
  sendFormattedFail,
  sendFormattedWarn,
  flushSummaries,
  getPendingSummaryCounts,
} from "./helpers";
export type { FormattedMessageOptions, ReportSection } from "./helpers";

export { loadConfig, loadLocalPlugins } from "./config";
export type { DangerBotConfig } from "./config";

// Modelo Dart (DartFile, DartClass, DartPath...): docs/MODELO_DART.md
export * from "./dart";
import { DartFile } from "./dart";

export interface DangerPluginConfig {
  /** Nome do plugin para identificação em logs */
  name: string;
  /** Descrição do que o plugin faz */
  description: string;
  /** Se o plugin está ativo (permite desabilitar temporariamente) */
  enabled: boolean;
}

export interface DangerPlugin {
  /** Configuração do plugin */
  config: DangerPluginConfig;

  /**
   * Método principal que executa a lógica do plugin
   * @returns Promise que resolve quando a execução termina
   */
  run(): Promise<void>;
}

/**
 * HELPER: Criar plugin facilmente
 */
export function createPlugin(config: DangerPluginConfig, runFn: () => Promise<void>): DangerPlugin {
  return {
    config,
    run: runFn,
  };
}

/**
 * HELPER: Execute list of plugins sequentially
 *
 * @param plugins - Array of plugins to run
 */
export async function runPlugins(plugins: DangerPlugin[]): Promise<void> {
  const { isVerbose, setActivePlugins } = await import("./helpers");
  const verbose = isVerbose();
  DartFile.clearCache();
  setActivePlugins(plugins.filter((p) => p.config.enabled).map((p) => p.config.name));
  const totalStart = Date.now();

  if (verbose) {
    const enabled = plugins.filter((p) => p.config.enabled).length;
    const disabled = plugins.length - enabled;
    console.log(
      `[verbose] 🔌 ${plugins.length} plugin(s) total — ${enabled} ativo(s), ${disabled} desabilitado(s)`
    );
  }

  for (const plugin of plugins) {
    if (!plugin.config.enabled) {
      console.log(`⏭️  Plugin '${plugin.config.name}' está desabilitado`);
      continue;
    }

    try {
      const pluginStart = Date.now();
      console.log(`⚡ Executando plugin: ${plugin.config.name}`);
      await plugin.run();
      const elapsed = Date.now() - pluginStart;
      if (verbose) {
        console.log(`[verbose] ✅ ${plugin.config.name} — ${elapsed}ms`);
      } else {
        console.log(`✅ Plugin '${plugin.config.name}' executado com sucesso`);
      }
    } catch (error) {
      console.error(`❌ Erro no plugin '${plugin.config.name}':`, error);
      throw error;
    }
  }

  if (verbose) {
    const totalElapsed = Date.now() - totalStart;
    console.log(`[verbose] ⏱️  Tempo total de execução: ${totalElapsed}ms`);
  }
}

/**
 * Callback options for executeDangerBot
 */
export interface DangerBotCallbacks {
  /**
   * Called before running plugins
   * Return false to cancel execution
   */
  onBeforeRun?: () => boolean | Promise<boolean>;

  /**
   * Called after all plugins run successfully
   */
  onSuccess?: () => void | Promise<void>;

  /**
   * Called if any error occurs
   */
  onError?: (error: Error) => void | Promise<void>;

  /**
   * Called after everything (success or error)
   */
  onFinally?: () => void | Promise<void>;
}

/** Plugin que resume o resultado final: precisa rodar depois de todos os outros. */
const LAST_PLUGIN_NAME = "google-chat-notification";

/** Move o `google-chat-notification` para o fim, mantendo a ordem dos demais. */
function withNotificationLast(plugins: DangerPlugin[]): DangerPlugin[] {
  const isLast = (p: DangerPlugin) => p.config.name === LAST_PLUGIN_NAME;
  return [...plugins.filter((p) => !isLast(p)), ...plugins.filter(isLast)];
}

/**
 * Execute Danger Bot with plugins - Simplifies dangerfile.ts
 *
 * Carrega automaticamente o arquivo `danger-bot.yaml` da raiz do projeto.
 * - `ignore_files`: arquivos ignorados por todos os plugins
 * - `local_plugins`: plugins locais do projeto, carregados e executados junto com os plugins padrão
 *   (antes do `google-chat-notification`, que é sempre o último)
 *
 * A execução é registrada com `schedule()`, então o Danger espera todos os
 * plugins terminarem antes de publicar os comentários. A Promise retornada
 * resolve no fim; erros dos plugins não a rejeitam, vão para `onError`.
 *
 * @param plugins - Array of plugins to run
 * @param callbacks - Optional callbacks for lifecycle hooks
 *
 * @example
 * ```typescript
 * import { executeDangerBot, allFlutterPlugins } from "@felipeduarte26/danger-bot";
 *
 * executeDangerBot(allFlutterPlugins, {
 *   onBeforeRun: () => {
 *     sendMessage("Starting Danger CI...");
 *     return true;
 *   },
 *   onSuccess: () => sendMessage("✅ Success!"),
 *   onError: (error) => sendWarn(`⚠️ Error: ${error.message}`)
 * });
 * ```
 */
export function executeDangerBot(
  plugins: DangerPlugin[],
  callbacks?: DangerBotCallbacks
): Promise<void> {
  const run = (async () => {
    const { flushSummaries: flush } = await import("./helpers");
    try {
      const { loadConfig, loadLocalPlugins } = await import("./config");
      const { setIgnoredFiles, setVerbose, verboseLog } = await import("./helpers");

      const config = loadConfig();
      const verbose = config.settings?.verbose ?? false;
      setVerbose(verbose);

      // Autoria (git blame) nos comentários inline: só no Bitbucket
      const { getDanger: getDangerDSL } = await import("./helpers");
      const { setBlameEnabled } = await import("./blame");
      const dangerDSL = getDangerDSL() as any;
      const onBitbucket = Boolean(dangerDSL?.bitbucket_cloud || dangerDSL?.bitbucket_server);
      setBlameEnabled(onBitbucket && config.settings?.blame !== false);

      if (verbose) {
        console.log("[verbose] ═══════════════════════════════════════");
        console.log("[verbose] 🤖 Danger Bot — modo verbose ativo");
        console.log("[verbose] ═══════════════════════════════════════");
        verboseLog(`📦 ${plugins.length} plugin(s) do pacote`);
        verboseLog(`📂 local_plugins: ${config.local_plugins?.length ?? 0} caminho(s)`);
        verboseLog(`🚫 ignore_files: ${config.ignore_files?.length ?? 0} arquivo(s)`);
        verboseLog(
          `👤 blame: ${onBitbucket ? (config.settings?.blame !== false ? "ativo" : "desligado em settings.blame") : "inativo (fora do Bitbucket)"}`
        );
      }

      if (config.ignore_files?.length) {
        setIgnoredFiles(config.ignore_files);
        const { getDanger, isFileIgnored } = await import("./helpers");
        const danger = getDanger();
        const git = danger.git as any;
        const beforeModified = (git.modified_files || []).length;
        const beforeCreated = (git.created_files || []).length;
        git.modified_files = (git.modified_files || []).filter((f: string) => !isFileIgnored(f));
        git.created_files = (git.created_files || []).filter((f: string) => !isFileIgnored(f));
        const removedCount =
          beforeModified + beforeCreated - git.modified_files.length - git.created_files.length;
        if (removedCount > 0) {
          console.log(`🚫 ${removedCount} arquivo(s) removido(s) por ignore_files`);
        }
        verboseLog(
          `🚫 ignore_files: ${config.ignore_files.length} padrão(ões), ${removedCount} arquivo(s) efetivamente ignorado(s)`
        );
      }

      let allPlugins = [...plugins];

      if (config.local_plugins?.length) {
        const localPlugins = await loadLocalPlugins(config.local_plugins);
        allPlugins = [...allPlugins, ...localPlugins];
      }
      allPlugins = withNotificationLast(allPlugins);

      if (verbose) {
        verboseLog(`🔌 Total de plugins para execução: ${allPlugins.length}`);
        console.log("[verbose] ───────────────────────────────────────");
      }

      if (callbacks?.onBeforeRun) {
        const shouldContinue = await callbacks.onBeforeRun();
        if (shouldContinue === false) {
          verboseLog("⛔ onBeforeRun retornou false — execução cancelada");
          return;
        }
      }

      await runPlugins(allPlugins);
      flush();

      if (callbacks?.onSuccess) {
        await callbacks.onSuccess();
      }
    } catch (error) {
      if (callbacks?.onError) {
        await callbacks.onError(error instanceof Error ? error : new Error(String(error)));
      }
      console.error("Danger Bot execution error:", error);
    } finally {
      // Mesmo se um plugin falhar, os fails/warns inline já emitidos precisam ir
      // para a tabela principal (é o que reprova o build). No-op se já rodou.
      flush();
      // GitHub: comentário de linha fora do diff vai para o comentário principal, com o link
      // da linha. Um só deles faria o GitHub recusar a review inteira (todos sairiam sem linha).
      try {
        const { moveOutOfDiffComments } = await import("./inline-diff");
        await moveOutOfDiffComments();
      } catch (error) {
        console.error("Danger Bot: erro ao conferir os comentários fora do diff:", error);
      }
      if (callbacks?.onFinally) {
        await callbacks.onFinally();
      }
    }
  })();

  // O Danger só espera o que foi registrado com schedule(): sem isso ele pode
  // publicar os comentários antes de plugins com I/O assíncrono terminarem.
  const scheduleFn = (global as any).schedule || (globalThis as any).schedule;
  if (typeof scheduleFn === "function") scheduleFn(run);

  return run;
}
