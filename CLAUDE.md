# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Visão geral

`@felipeduarte26/danger-bot` é um pacote de plugins para o [Danger JS](https://danger.systems/js/) que faz code review automático de PRs **Flutter/Dart** (Clean Architecture, Clean Code, Effective Dart). Roda no CI com `npx danger ci` a partir do `dangerfile.ts` do projeto consumidor (ex.: esfera-web, no Bitbucket).

- **Idioma:** mensagens dos plugins, READMEs e docs em **pt-BR**; identificadores de código em inglês. Responda ao usuário em pt-BR.
- **Node `>=25.2.1`** (`engines`), Danger `^14.0.7` (peer), TypeScript 5.9, build **CommonJS**.
- Documentação completa em [`docs/`](docs/) — este arquivo resume o que é preciso para trabalhar no código e aponta para lá.

## Comandos

```bash
npm install          # roda o postinstall scripts/patch-danger.cjs (patches no Danger)
npm run build        # tsc + tsc-alias + prettier no dist/ + dist/package.json {"type":"commonjs"}
npm run lint         # eslint . --max-warnings 0 (type-checked)
npm run type-check   # tsc --noEmit
npm test             # testes do modelo Dart (tests/*.test.cjs, sobre o dist/: rode o build antes)
npx prettier --write <arquivos alterados>   # formate só o que você mexeu (ver Armadilhas)

node bin/cli.js dry-run --project <projeto-flutter> --base <branch|sha> [--plugins a,b] [-v] [--all]
```

Os testes automáticos cobrem o **modelo Dart** (`tests/dart-model.test.cjs`). Para validar um plugin, use o **dry-run** num projeto real (ex.: uma cópia do esfera-web) ou o **harness** da seção [Testando](#testando-um-plugin). Antes de testar, rode `npm run build`: os testes, o CLI e o harness carregam o `dist/`, não o `src/`.

**Git hooks (Husky):**

- `pre-commit`: lint-staged (eslint+prettier nos `.ts`, prettier nos `.js` — inclusive `dist/`)
- `commit-msg`: commitlint
- `pre-push`: lint + type-check + build e, com o `src/` sem alterações locais, confere se o build mudou o `dist/` (se mudou, o `dist/` commitado está desatualizado: commite-o e faça o push de novo)

**CI** ([.github/workflows/ci.yml](.github/workflows/ci.yml), GitHub Actions, em PR, em push na `main` e manual). Jobs em paralelo, todos com a preparação comum de [.github/actions/setup](.github/actions/setup/action.yml) (Node 25, cache do npm, `npm install`):

- `lint`: ESLint e `npm run format:check` (Prettier em `src/`, `bin/`, `tests/` e `.github/`);
- `types`: `npm run type-check`;
- `build`: `npm run build` e conferência do `dist/` (sem diff depois do build);
- `test`: `npm test` sobre o `dist/` commitado;
- `cli`: smoke test da CLI (`--version`, `list`, `inspect` de um arquivo Dart, `validate`);
- `conventions`: commitlint nos commits do PR ou do push, aviso quando o PR muda `src/`/`bin/`/`scripts/` sem mexer no CHANGELOG, e [.github/scripts/check-version.cjs](.github/scripts/check-version.cjs) (versão do `package.json` igual no badge, no `CLI.md`, no `INSTALACAO.md` e no CHANGELOG);
- `tag`: só em push na `main`, depois de todos: cria a tag anotada `vX.Y.Z` da versão do `package.json`, se ela ainda não existir no remoto.

**Commits:** [Conventional Commits](https://www.conventionalcommits.org/) (`docs/COMMITS.md`): `type(scope): subject`, subject em minúsculas e sem ponto final, header ≤ 100. Tipos: feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert. Scope é opcional (sem ele, só um aviso). O autor é sempre o dono do repositório: **não** adicione `Co-Authored-By: Claude` (nem qualquer atribuição ao Claude/Anthropic) nos commits nem "Generated with Claude Code" nas descrições de PR.

## Versões e releases

O histórico fica no [CHANGELOG.md](CHANGELOG.md), no formato [Keep a Changelog 1.1.0](https://keepachangelog.com/pt-BR/1.1.0/) com [SemVer](https://semver.org/lang/pt-BR/). Quem instala via Git sem fixar versão (`#main`) recebe cada push na `main`, então registre a mudança no mesmo commit.

- **Toda mudança que afeta quem usa o pacote** ganha um item em `## [Não publicado]`, na seção certa, nesta ordem: `Adicionado`, `Modificado`, `Obsoleto`, `Removido`, `Corrigido`, `Segurança`. Escreva para o consumidor (plugin, helper, chave do YAML ou comando em crase) e comece com `**Incompatível:**` o que quebra compatibilidade. Refactor, lint e formatação não entram.
- **Qual número subir:**
  - MAJOR: export, plugin, comando ou chave do `danger-bot.yaml` removido ou renomeado; comportamento padrão alterado para quem não configura nada; requisito novo (Node, Danger, dependência instalada pelo consumidor).
  - MINOR: plugin, regra, helper, comando ou chave do YAML novos. Regra nova que reprova (`sendFormattedFail`) pode quebrar PRs que passavam: diga isso no item.
  - PATCH: correção de falso positivo ou negativo, texto de mensagem, docs.
- **Fechar uma versão:**
  1. No `CHANGELOG.md`, troque `## [Não publicado]` por `## [X.Y.Z] - AAAA-MM-DD`, abra um `## [Não publicado]` vazio acima e atualize os links do fim (`[Não publicado]` compara `vX.Y.Z...HEAD`; `[X.Y.Z]` compara a tag anterior com `vX.Y.Z`).
  2. Mesmo número no `package.json`, no badge do `README.md`, na saída do `info` em `docs/CLI.md` e na do `npm list` em `docs/INSTALACAO.md`. O `PATCH_VERSION` do patch lê o `package.json`.
  3. Commit `chore(release): vX.Y.Z` e `git push origin main`. O CI cria a tag anotada `vX.Y.Z` nesse commit depois que as verificações passam; se a tag já existir, não faz nada. Criar a tag à mão (`git tag -a vX.Y.Z -m "vX.Y.Z"` e `git push origin main vX.Y.Z`) continua funcionando. Sem a seção `## [X.Y.Z]` no CHANGELOG, a tag sai assim mesmo, com um aviso no log do CI.
- As tags `vX.Y.Z` começam na 4.0.1. As versões anteriores estão no CHANGELOG com links por hash de commit.

## Arquitetura

### Fluxo de uma execução

1. O `dangerfile.ts` do projeto chama `executeDangerBot(allFlutterPlugins, callbacks?)` ([src/types.ts](src/types.ts)).
2. `loadConfig()` lê `danger-bot.yaml`/`.yml` da raiz (cwd) — [src/config.ts](src/config.ts).
3. `ignore_files` (globs `*`, `**`, `?`) é aplicado **mutando** `danger.git.modified_files`/`created_files`: nenhum plugin vê os arquivos ignorados.
4. `local_plugins` são carregados com `importModule()` (`import()` nativo) e entram **antes** do `google-chat-notification`, que é sempre movido para o fim.
5. `runPlugins()` registra os ativos (`setActivePlugins`) e roda **em sequência**. Um plugin que lança erro para a execução e chama `onError`.
6. `flushSummaries()` roda no `finally` (mesmo com erro) e publica os resumos de fail/warn. Em seguida, no GitHub, `moveOutOfDiffComments()` ([src/inline-diff.ts](src/inline-diff.ts), interno) tira do inline os resultados cuja linha não está no diff do PR: eles vão para o comentário principal com o link da linha.
7. A Promise da execução é registrada com o `schedule()` do Danger, que espera ela terminar antes de publicar os comentários.

### Modelo Dart ([src/dart/](src/dart/)) — obrigatório nos plugins Flutter

Os plugins **não leem Dart com regex**. Eles usam o modelo compartilhado: o arquivo é lido e analisado uma vez (tokens, não linhas) e o plugin trabalha só com propriedades. Referência da API: [docs/MODELO_DART.md](docs/MODELO_DART.md). Como montar um plugin com ele (passo a passo, "preciso de... → use", o que não fazer, exemplos, checklist de revisão): [docs/CRIANDO_PLUGINS.md](docs/CRIANDO_PLUGINS.md).

| Classe                                                              | O que dá                                                                                                                                                                                                                                                                                                                                                                              |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `DartFile`                                                          | Ponto de entrada: `DartFile.changed()` (arquivos `.dart` do PR, sem testes/gerados), `read(caminho)`, `readWithDiff(caminho)` (linhas adicionadas); `classes`, `enums`, `mixins`, `extensions`, `functions`, `variables`, `imports`/`exports`, `comments`, `strings`, `identifiers`, `calls()`/`closures()`/`tryStatements()`/`localVariables()` (o arquivo inteiro), `isCode(linha)` |
| `DartPath`                                                          | Só o caminho: `layer`/`inLayer()`, `layerFolder`/`inFolder()`, `isTest`, `isGenerated`, `isBarrel`, `category`, `feature`/`featurePath` (pasta em `paths.features`), `expectedTestPath`/`hasTest()`/`findTest()`, `package` (`DartPackage`)                                                                                                                                           |
| `DartClass`                                                         | class, enum, mixin, extension, extension type, mixin application: modificadores (`isAbstract`, `isSealed`, `isFinal`, `isBase`, `isInterface`, `isMixinClass`), `superclass`/`interfaces`/`mixins`, `fields`, `methods`, `constructors`, `primaryConstructor`, `enumValues`, `hasMember()`, `isComplete`                                                                              |
| `DartField` / `DartLocalVariable` / `DartTopLevelVariable`          | `type`, `nullability`, `isFinal`/`isLate`/`isStatic`/`isConst`, `initializer`, `origin` (corpo ou primary constructor); locais: `isLoopVariable`, `isPatternVariable`, `insideClosure`                                                                                                                                                                                                |
| `DartMethod` / `DartFunction` / `DartConstructor` / `DartParameter` | assinatura, `returnType`, `parameters`, `isAsync`, `isOverride`, `body`                                                                                                                                                                                                                                                                                                               |
| `DartType`                                                          | `canonical`, `name`, `typeArguments`, `isString`/`isBool`/`isNumeric`/`isFuture`..., `unwrapFuture()`, `equals()`                                                                                                                                                                                                                                                                     |
| `DartBody`                                                          | `statements`, `calls`, `awaits`, `returns`, `closures`, `tryStatements`, `localVariables`, `references()`, `memberAccesses()`                                                                                                                                                                                                                                                         |
| `DartCall` / `DartExpression` / `DartString` / `DartComment`        | callee, receptor, cascata, argumentos; tipo da expressão, itens de lista; papel da string; diretiva do comentário                                                                                                                                                                                                                                                                     |

Enums (string): `DartLayer`, `DartLayerFolder`, `FileCategory`, `Presence`, `Nullability`, `DartMemberKind`, `DartTypeKind`... O valor é o texto do código/caminho (`DartLayer.Domain === "domain"`).

Regras que o modelo garante (e que o plugin não pode desfazer):

- **Linhas e textos de antes:** `fs.readFileSync` + `split("\n")`, linhas base 1; `node.line` vai no comentário inline e `node.lineText` é o "código real" do `problem.wrong`.
- **Desconhecido nunca vira `false`:** tipo não escrito → `type === null`, `nullability === Nullability.Unknown`. Compare com o enum, nunca com `!`.
- **Ausência só com certeza:** regra "falta X" usa `cls.hasMember(...) === Presence.Absent` ou `cls.isComplete`; trecho não reconhecido vira `DartUnknownMember` e deixa a classe incompleta.
- **Sem sinônimos:** `inFolder(DartLayerFolder.UseCases)` = `includes("/usecases/")`; `usecase` (singular) só com `inFolder("usecase")`. `isTest` é a pasta de testes do pacote (fora de `lib/`); "qualquer `/test/` no caminho" é `inFolder("test")`.
- **Nunca lança exceção:** arquivo truncado/inexistente devolve listas vazias e `parseErrors`.
- **Fatos, não decisões:** o modelo diz o que o código é; allowlists, limites e severidade ficam no plugin.

No plugin é **proibido**: contar `{`/`}`, pular comentário ou string à mão, regex para achar classe/campo/método/import/chamada, `split("\n")` para varrer código, e usar membros `@internal` (`file.lexed`, `rawMember`...). Regex só para o **conteúdo da regra**, aplicada a fatos do modelo (o formato de `field.name`, o padrão de um segredo em `string.value`). Se faltar algo no modelo, acrescente nele (com teste em `tests/dart-model.test.cjs`), não no plugin.

O `npm run lint` barra esses padrões em `src/plugins/` (`no-restricted-syntax` e `no-restricted-imports` no `eslint.config.js`): `split("\n")` sobre `source`/`text`, `readFileSync` com caminho variável, regex em `source`/`text`/`lineText`, comparação com `"{"`/`"}"`, membros `@internal`, imports de `dart/internal` e os helpers legados. O primary-constructors fica de fora, porque reescreve o código e trabalha com os tokens. Uso legítimo (saída de ferramenta, arquivo que não é Dart, regex no texto de um comentário) leva `// eslint-disable-next-line no-restricted-syntax` com o motivo.

Internos: `src/dart/internal/` tem o lexer e o parser (também usados pelo primary-constructors). Os helpers antigos `normalizePrimaryConstructorHeaders`, `findPrimaryConstructors`, `primaryConstructorFieldsByLine`, `getDartFiles`, `isInLayer` continuam exportados para plugins locais antigos, mas código novo usa o modelo.

### Mensagens e quando o build falha ([src/helpers.ts](src/helpers.ts))

- `sendFail/sendWarn(msg, file, line)` (com arquivo e linha) **não** chamam `fail()`/`warn()` na hora: publicam um comentário inline via `markdown()` e guardam a ocorrência num resumo indexado pela **primeira linha da mensagem** (o título).
- `flushSummaries()` emite um `fail`/`warn` por título na tabela principal: até 3 ocorrências listam os arquivos, acima disso só a contagem. **É esse `fail` que reprova o build.** Por isso o título deve ser fixo: dados variáveis no título quebram o agrupamento.
- Sem `file`/`line`, `sendFail`/`sendWarn` chamam `fail()`/`warn()` direto.
- Mensagens idênticas (tipo + arquivo + linha + texto) são descartadas no mesmo processo (`isDuplicate`).
- Antes do flush, as ocorrências inline não estão em `results.fails`. Quem precisa do total usa `getPendingSummaryCounts()`.
- **GitHub: linha fora do diff.** O Danger manda os comentários de linha numa review só, e o GitHub recusa a review inteira se uma linha não está no diff (`Position could not be resolved` no log): todos iriam para o comentário principal, sem arquivo nem linha. Por isso, no fim do `executeDangerBot`, os que estão fora do diff (adicionadas e de contexto contam como dentro) viram resultado do comentário principal com `📍 [arquivo linha N](link) (fora do diff do PR)` depois do título. Plugin que aponta código antigo de um arquivo alterado não derruba os outros comentários; mesmo assim, prefira apontar só o que o PR adiciona (`readWithDiff` + `isAdded`).

### Build CommonJS e `import()`

- Com `module: CommonJS` o TypeScript troca `import(x)` por `require(x)`. Pacotes **só-ESM** (`eld`, `dictionary-pt`) e URLs `file://` falham assim. Use `importModule()` de [src/native-import.ts](src/native-import.ts). Pacotes CommonJS (`wordpos`, `compromise`, `nodehun`) usam `require` normal.
- Dentro do pacote os plugins importam de `"@types"` (alias de `src/types.ts`, resolvido pelo `tsc-alias`). Plugins locais do projeto importam de `"@felipeduarte26/danger-bot"`.
- `dist/` é **commitado**: consumidores instalam via git (`#main` ou tag), sem build. Depois de mudar `src/`, rode o build e commite o `dist/`.

### Danger real × dry-run ([bin/commands/dry-run.js](bin/commands/dry-run.js))

O dry-run monta um mock de `global.danger` a partir de `git diff <merge-base>...HEAD`. Diferenças que importam:

|                                                     | Danger real (CI)                             | dry-run                                                                                                                          |
| --------------------------------------------------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `change.content` do `structuredDiffForFile`         | mantém o prefixo `+`/`-`/espaço              | sem prefixo                                                                                                                      |
| linha de mudança `normal`                           | `ln2`                                        | `ln`                                                                                                                             |
| `git.insertions/deletions`                          | **não existem** — use `await getLineStats()` | existem                                                                                                                          |
| `github.pr.body` / `bitbucket_cloud.pr.description` | descrição real                               | vazia (o pr-validation sempre reclama)                                                                                           |
| plugins pulados por padrão                          | —                                            | flutter-analyze, flutter-test-runner, test-coverage-summary, google-chat-notification, ai-code-review, spell-checker, pr-summary |

Detalhes do filtro `--plugins`:

- Ele usa **substring**: `spell-checker` também roda o `spell-checker-ptbr`.
- Ele desliga a lista de pulados.
- Sem rede, o `identifier-language` trava no Google Translate. Use `--plugins` sem ele, ou pré-carregue um `fetch` que rejeita: `node --import ./nofetch.mjs bin/cli.js dry-run ...`, com `globalThis.fetch = () => Promise.reject(new Error("offline"))`.

### Patches no Danger ([scripts/patch-danger.cjs](scripts/patch-danger.cjs))

O postinstall substitui strings exatas no `node_modules/danger/distribution`:

- tradução pt-BR;
- branding (nome, link e logo) lido do `danger-bot.yaml` em tempo de execução (ver abaixo);
- resumo em 3 cenários: fails → problemas; só warnings → "Aprovado!"; limpo → "Parabéns!";
- comentários inline do Bitbucket Cloud no estilo Danger Ruby (link invisível com dangerID + arquivo/linha);
- remoção do check de `uuid` para não duplicar comentários;
- GitHub/GitLab: erros, avisos, mensagens e os relatórios do `sendReport` numa tabela só (`dangerBotTable`; o markdown que começa com o `TABLE_ROWS_MARKER` entra como linhas). A página de PR do GitHub ignora o `width="100%"` das células, e em tabelas separadas cada uma ficava com a largura do próprio conteúdo. Erros com ❌ (o 🚀 fica só no rodapé). Largura: o CSS do GitHub deixa a tabela com `width: max-content; max-width: 100%` e remove `style` e `<col>`; uma imagem transparente (`assets/spacer.png`, `width="10000" height="0"`) no primeiro `<th width="100%">` faz a tabela ocupar a largura do comentário, sem aparecer;
- GitHub: quando o PR ainda não tem o comentário principal e há comentários de linha, um resumo provisório ("⏳ Analisando o PR...") é criado antes da revisão inline e atualizado no fim. Sem isso o resumo nascia depois da revisão e ficava abaixo dos comentários de linha (o Danger publica a revisão primeiro);
- `DANGER_BITBUCKETCLOUD_REPO_ACCESSTOKEN` passa a usar o template inline do Bitbucket.

Como funciona:

- Cada substituição é `[rótulo, original, novo]` e parte sempre do **original do Danger**, guardado em `<arquivo>.backup` na primeira vez. Reaplicar é seguro, e os textos `original` são os do Danger sem patch.
- **Branding:** entra só no rodapé (`Gerado por 🚀 <nome> no commit <hash>`; com `logo`, a imagem no lugar do 🚀: `<img height="16">` no GitHub/GitLab, `![](url)` no Bitbucket), nos links invisíveis e no status do build; a frase de abertura com erros usa sempre o nome do produto (`PRODUCT_NAME`: "Danger Bot encontrou alguns problemas…"). Os textos novos usam `__dangerBotBranding.name`/`.url`. O script injeta no topo de cada arquivo que os usa uma declaração que chama `getBranding()` do `dist/branding.js` (caminho relativo ao arquivo do Danger), com fallback para o padrão. Por isso mudar o `branding` do YAML vale na próxima execução, sem reinstalar.
- Ele grava `node_modules/danger/.danger-bot-patched` com `PATCH_VERSION`, que é o `version` do `package.json`. **Ao mudar os patches, suba a versão do pacote**, senão o marker impede a reaplicação nas instalações já patcheadas.
- Trecho que não casa vira `⚠️ trecho nao encontrado (<rótulo>)` no log e um aviso de patch incompleto no fim. Ao atualizar o Danger, rode o script e corrija os textos `original` que deixaram de casar.
- O GitLab usa o `githubIssueTemplate`; não há patch específico para ele.
- Para conferir uma instalação: `cat node_modules/danger/.danger-bot-patched` e `grep -c "__dangerBotBranding" node_modules/danger/distribution/runner/templates/*.js`.

### CLI ([bin/cli.js](bin/cli.js), alias `db`)

| Comando                                                          | Para que serve                                                                                                                                                                                                                                                                                |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dry-run`/`run`, `init`, `gen`                                   | Para o projeto consumidor. `init` gera o `danger-bot.yaml` e `gen` gera o `dangerfile.example.ts`                                                                                                                                                                                             |
| `list`/`ls`, `info`, `create-plugin`/`new`, `remove-plugin`/`rm` | Leem `src/plugins/` do cwd: rode na raiz deste repo                                                                                                                                                                                                                                           |
| `inspect <arquivo.dart>`                                         | Mostra o que o modelo Dart vê num arquivo, com os nomes das propriedades: `file.path`, diretivas, classes e membros, `calls()`, `strings`, `comments`, `localVariables()`, erros. `--only <seções>`, `--line N` (só o que está na linha), `--json`. Roda no projeto consumidor (lê o `dist/`) |
| `validate <arquivo>`                                             | Confere o mínimo de um arquivo de plugin (import e `export default` do `createPlugin`, `name`, `description`, `enabled`) e sai com código 1 se faltar algo. Funciona em qualquer lugar; não verifica o padrão das mensagens                                                                   |

`create-plugin` e `remove-plugin` são interativos (readline): stdin em pipe não funciona, porque o `rl.question` só lê a primeira linha. Para automatizar, use um script que escreve cada resposta quando aparece um prompt terminando em `: `.

O `create-plugin` pergunta o tipo de regra e gera o `.ts` do template correspondente (`bin/templates/plugins/<tipo>.ts.tpl`), sempre sobre o modelo Dart e no padrão das mensagens:

- `call` (Call): `file.calls()`, `WRONG_CALL`/`RIGHT_CALL` — é o [template](#template-arquivo-inteiro) abaixo;
- `class` (Class/structure): `file.classes` + `cls.hasMember(...) !== Presence.Absent`, `TARGET_FOLDER`/`REQUIRED_MEMBER`;
- `diff` (Text added in the PR): `readWithDiff` + `file.strings` + `isAdded`, `sendFormattedWarn`, `TARGET_CALLEE`;
- `path` (Path/file): só `file.path`, `TARGET_FOLDER`/`REQUIRED_SUFFIX`.

O README sai na estrutura de [README do plugin](#convenções-dos-plugins-existentes), com a severidade e o exemplo do tipo. Troque os exemplos pela regra real; o que ficar do exemplo vai para o PR.

No resumo do dry-run, `erro(s)` conta os `fail` que reprovariam o build. Os comentários inline (de `fail` e de `warn`) aparecem numa seção à parte e não reprovam nada sozinhos: o que reprova é o resumo que o `flushSummaries()` gera.

## Criando um plugin

Guia do desenvolvedor: [docs/CRIANDO_PLUGINS.md](docs/CRIANDO_PLUGINS.md). Siga-o ao criar ou revisar um plugin: o plugin só filtra arquivos, aplica a regra sobre fatos do modelo e manda a mensagem padrão. Nada de função de parse ou regex própria por plugin: o que faltar vai para o `src/dart/`, com teste.

Toda mensagem de plugin segue o [padrão obrigatório das mensagens](#padrão-obrigatório-das-mensagens): helpers `sendFormatted*`, código real do erro, a correção, a ação, o objetivo e o link de referência.

### Fluxo completo (do pedido à entrega)

Ao receber o pedido de uma regra nova (no pacote ou num projeto consumidor), faça tudo, nesta ordem, sem esperar outra instrução. Pergunte só o que muda o que a regra aponta e não dá para decidir pelo código ou pela doc do projeto (ex.: em que pastas ela vale); o resto, decida e conte no relatório.

1. **Entenda a regra e o alvo:** o que é certo e o que é errado (com um exemplo real do projeto), em que pastas vale, a severidade (`fail` só para regra escrita no padrão do time; heurística é `warn`) e onde ela mora:
   - **no pacote** (`src/plugins/flutter/`): vale para todos os consumidores, então tem de servir a qualquer projeto Clean Architecture, não só ao esfera;
   - **regra local do projeto**: o que é da arquitetura de um projeto só. Pode ser importada no `dangerfile.ts` do projeto (lista `LOCAL_RULES`, como na wiipo-flutter-bridge: o Danger transpila, então vale TypeScript completo e import sem extensão, mas o `dry-run` não roda) ou apontada em `local_plugins` (só sintaxe apagável e import com extensão; o `dry-run` roda).
2. **Veja se já existe:** os 48 plugins e as regras locais do projeto. Plugin do pacote que quase serve mas dá falso positivo no projeto: desligue-o no `dangerfile.ts` do projeto e escreva a regra local.
3. **Confira o modelo no projeto alvo:**
   - rode o `inspect` num arquivo real certo e num errado, e confirme que os fatos que a regra vai usar existem e batem;
   - o modelo nasceu no esfera: fato de caminho (`feature`, `featurePath`, `layer`, `inLayer`, `isBarrel`, `isTest`, `expectedTestPath`) tem de ser conferido na estrutura do projeto. Módulos fora de `lib/features/` vão em `paths.features` no `danger-bot.yaml`;
   - faltou um fato: acrescente no `src/dart/`, com teste, em vez de usar regex na regra.
4. **Escreva** com o [template](#template-arquivo-inteiro) e o [padrão das mensagens](#padrão-obrigatório-das-mensagens):
   - só fatos do modelo e título fixo;
   - o código real no Errado e a mesma linha corrigida no Correto;
   - um apontamento por causa: se uma falha implica outra, aponte só a raiz;
   - o link da doc do projeto ou do Dart.
5. **Valide.** Nada é entregue sem estes passos:
   - **pacote:** `npm run lint`, `npm run type-check`, `npm run build` e `npm test`. Mudou o `src/dart/` ou o comportamento padrão: compare o `dist/` antigo com o novo; sem configuração nova, a saída tem de ser idêntica;
   - **regra local:** o type-check do projeto (se ele tiver `tsconfig`) e o `--lint` do rule-check;
   - **projeto real inteiro:** [`tools/rule-check`](tools/rule-check/README.md) com `--widths 40,160`. Confira **cada** achado (um só errado já é falso positivo a corrigir), e as larguras têm de dar `igual`;
   - **casos montados:** uma pasta temporária com a estrutura do projeto, também passada no rule-check. Inclua o que deve ser apontado **e** o que não deve: barrel, classe privada, enum, extension, gerado, teste, nomes parecidos, código quebrado em várias linhas.
6. **Registre e documente:** no pacote, siga o [checklist de entrega](#checklist-de-entrega-plugin-novo-ou-alterado); numa regra local, ponha-a em `LOCAL_RULES` (ou em `local_plugins`) e no README das regras do projeto.
7. **Relate ao usuário:**
   - o que a regra verifica e as decisões tomadas, com o motivo;
   - os números: quantos achados no projeto real (e quais), os casos certos e errados e as larguras;
   - o que ficou de fora.

   Não faça push sem pedido.

**Prefira `node bin/cli.js create-plugin`.** Ele cria a pasta, o `index.ts` e o README, e registra o plugin em `src/index.ts` (falta só colocá-lo num array de categoria). O `remove-plugin` desfaz tudo.

### Estrutura

```
src/plugins/flutter/<nome-kebab>/
├── <nome-kebab>.ts   # export default createPlugin(...)
├── index.ts          # export { default } from "./<nome-kebab>";
└── README.md
```

### Registro (4 lugares — o que a CLI faz)

1. `src/plugins/flutter/index.ts`: `export { default as meuPluginPlugin } from "./meu-plugin";`
2. `src/index.ts`, bloco `export { ... } from "./plugins/flutter";` — sem isso `import { meuPluginPlugin }` vem `undefined`.
3. `src/index.ts`, `allFlutterPlugins`: `require("./plugins/flutter/meu-plugin").default,` **antes** do `google-chat-notification`. Use sempre `require().default` nesse array: variável importada causa `ReferenceError: Cannot access 'flutter_2' before initialization`.
4. `src/index.ts`: o nome no `import { ... } from "./plugins/flutter"` e no array de categoria (`domainLayerPlugins`, `dataLayerPlugins`, `presentationLayerPlugins`, `cleanArchitecturePlugins`, `codeQualityPlugins`, `performancePlugins`, `testPlugins`).

### Template (arquivo inteiro)

Todo plugin Flutter lê o código pelo [modelo Dart](#modelo-dart-srcdart--obrigatório-nos-plugins-flutter) (é o que o `create-plugin` gera). Toda mensagem segue o [padrão obrigatório](#padrão-obrigatório-das-mensagens): código real do erro, a mesma linha corrigida, ação, objetivo e referência.

```typescript
/**
 * Meu Plugin
 * O que verifica e por quê (1-3 linhas). Exceções que evitam falso positivo.
 */
import { DartFile, createPlugin, sendFormattedFail } from "@types";

const WRONG_CALL = "padraoProblematico";
const RIGHT_CALL = "padraoCorreto";

export default createPlugin(
  {
    name: "meu-plugin", // kebab-case, igual ao nome da pasta
    description: "O que o plugin faz",
    enabled: true,
  },
  async () => {
    // .dart criados/modificados no PR, sem testes e sem arquivos gerados
    for (const file of DartFile.changed()) {
      for (const call of file.calls()) {
        // `call.receiver === null`: só a chamada solta, não `obj.padraoProblematico()`
        if (call.name !== WRONG_CALL || call.receiver !== null) continue;

        const wrong = call.compact; // a chamada REAL, em uma linha (igual com quebra de linha)
        const fixed = wrong.replace(`${WRONG_CALL}(`, `${RIGHT_CALL}(`); // a mesma chamada, corrigida

        sendFormattedFail({
          title: "TITULO FIXO EM CAPS", // chave do resumo: sem dados variáveis
          description:
            "Por que `padraoProblematico()` é um problema (1-2 linhas, **negrito** no essencial).",
          problem: {
            wrong,
            correct: fixed,
            wrongLabel: "Efeito do código atual",
            correctLabel: "O que muda com a correção",
          },
          action: { text: "Substitua por:", code: fixed },
          objective: "Benefício da correção em uma frase.",
          reference: { text: "Nome da doc oficial", url: "https://api.flutter.dev/..." },
          file: file.path.path,
          line: call.line,
        });
      }
    }
  }
);
```

Outras entradas comuns (tabela "preciso de... → use" em [docs/CRIANDO_PLUGINS.md](docs/CRIANDO_PLUGINS.md#preciso-de--use)):

```typescript
for (const file of DartFile.changed()) {
  if (!file.path.inFolder(DartLayerFolder.Entities) || file.path.isBarrel) continue;
  for (const cls of file.classes) {
    // classes (com primary constructor já resolvido)
    for (const field of cls.fields) {
      /* field.type?.isString, field.isFinal, field.nameLine */
    }
    for (const method of cls.methods) {
      /* method.isOverride, method.returnType, method.body?.calls */
    }
  }
  for (const imp of file.imports) {
    /* imp.uriKind, imp.packagePath */
  }
}
```

**Só linhas adicionadas** (o padrão de comments-checker, spell-checker, spell-checker-ptbr e ai-code-review):

```typescript
const file = await DartFile.readWithDiff(caminho);
for (const comment of file.comments) {
  if (!file.isAdded(comment.line)) continue;
  /* ... */
}
```

`readWithDiff` lê o `structuredDiffForFile` do Danger e já trata as diferenças do CI (prefixo `+`, `ln`/`ln2`).

**Plugin local do projeto** — um arquivo `.ts`/`.js` apontado em `local_plugins` ou importado no `dangerfile.ts` do projeto (ver o [fluxo](#fluxo-completo-do-pedido-à-entrega)). O mesmo formato, importando do pacote:

```typescript
import { DartFile, createPlugin, sendFormattedWarn } from "@felipeduarte26/danger-bot";
export default createPlugin(
  { name: "regra-local", description: "...", enabled: true },
  async () => {
    for (const file of DartFile.changed()) {
      for (const cls of file.classes) {
        /* ... */
      }
    }
  }
);
```

Em `local_plugins`, o Node carrega o `.ts` direto ([type stripping](https://nodejs.org/api/typescript.html)), sem compilar. Ao escrever o plugin:

- só sintaxe apagável: tipos e interfaces; `enum`, `namespace` e parameter properties dão `ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX` (usar os enums do pacote, como `DartLayer.Domain`, funciona; declarar um enum próprio, não);
- import relativo **com extensão**: `import { x } from "../shared/util.ts"`; sem ela dá `ERR_MODULE_NOT_FOUND`.

As regras de carregamento estão em [Configuração no projeto consumidor](#configuração-no-projeto-consumidor).

### Padrão obrigatório das mensagens

**Todo problema apontado num arquivo/linha usa `sendFormattedFail` (regra) ou `sendFormattedWarn` (heurística).** Nunca use `sendFail`/`sendWarn` com template literal montado à mão. O exemplo de referência é o [mediaquery-modern.ts](src/plugins/flutter/mediaquery-modern/mediaquery-modern.ts) (veja o `sendFormattedFail` do `MediaQuery.of(...).<prop>`, que acha a chamada pelo modelo Dart: `file.calls()` e `call.postfixMember`):

| Campo                         | O que colocar                                                                                      | No mediaquery-modern                                                                          |
| ----------------------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `title`                       | Problema em CAPS, sem emoji e **fixo** (é a chave do resumo)                                       | `"MEDIAQUERY.OF() — USE API MODERNA"`                                                         |
| `description`                 | Por que é problema, citando o trecho detectado                                                     | `` `MediaQuery.of(...).${property}` causa rebuilds desnecessários. ``                         |
| `problem.wrong`               | O **código real** do erro (linha ou trecho do arquivo)                                             | `direct.lineText` (a linha real; `direct.compact` se a chamada quebra linha)                  |
| `problem.correct`             | O **mesmo código já corrigido**                                                                    | `wrong.replace(access, alternative)` (a mesma linha, com a API específica)                    |
| `wrongLabel` / `correctLabel` | O efeito de cada versão                                                                            | `"Rebuild quando QUALQUER propriedade muda"` / `` `Rebuild apenas quando ${property} muda` `` |
| `action`                      | `text`: o que fazer; `code`: a correção pronta para copiar                                         | `` `Substitua por \`${alternative}\`:` `` + a linha corrigida                                 |
| `objective`                   | O benefício em uma frase                                                                           | `"Melhor **performance** com rebuilds mais eficientes."`                                      |
| `reference`                   | Link oficial (dart.dev, docs.flutter.dev, api.flutter.dev, linter rules...) **sempre que existir** | `MediaQuery-class.html` na api.flutter.dev                                                    |
| `file` / `line`               | Para o comentário inline na linha do problema                                                      | `file.path.path`, `direct.line`                                                               |

Quando não der para mostrar a linha real:

- **Regra estrutural** (nome de arquivo, pasta, classe ou método ausente): use os nomes reais do arquivo (ex.: `wrong: fileName` e ``correct: `${fileName.replace(".dart", "")}_entity.dart` ``) ou um esqueleto com o nome real da classe (`class ${cls.name} { }`). Veja domain-entities e data-datasources.
- **Dado sensível** (security-checker): não repita o segredo no PR; use um exemplo genérico.
- **Sem documentação confiável:** só então omita `reference`.

Os outros helpers ficam para mensagens **sem** linha de código associada:

- `sendFail`/`sendWarn` sem arquivo — resumo de uma linha no formato `**TÍTULO** — detalhe`. Ex.: pr-size-checker, o total do flutter-analyze, flutter-test-runner, changelog-checker.
- `sendReport` — relatórios em seções com tabelas (pr-summary, test-coverage-summary): no GitHub/GitLab entram na tabela única do comentário, com a mesma largura de erros/avisos/mensagens; no Bitbucket sai o markdown passado junto.
- `sendMarkdown` — markdown livre. Também serve para repassar a saída de uma ferramenta externa linha a linha, com o link da regra: é o que o flutter-analyze faz com cada diagnóstico, somando um `sendFail` de resumo.
- `sendMessage` — informação neutra.

`sendFormattedFail`/`sendFormattedWarn` montam este layout:

```
TITULO EM CAPS (sem emoji, sem ##)

Descrição curta.

### ⚠️ Problema Identificado
❌ **Errado** + bloco de código
✅ **Correto** + bloco de código

### 🎯 AÇÃO NECESSÁRIA
texto opcional + bloco de código

### 🚀 Objetivo
frase curta
📖 [link de referência](url)
```

`problem.language`/`action.language` têm padrão `dart`; use `"text"` para árvores de pastas.

**Severidade:** `fail` para regra do padrão do time. `warn` para heurística sujeita a falso positivo (ex.: print-statement-detector, avoid-setstate-after-async). `message`/`sendMarkdown` para informação (resumos, tabelas).

### Convenções dos plugins existentes

- **Exclusões padrão:** `DartFile.changed()` já tira testes (`path.isTest`) e gerados (`path.isGenerated`: `.g`, `.freezed`, `.mocks`... e as pastas `generated/`, `.dart_tool/`, `build/`); barrel files com `file.path.isBarrel` (nome do arquivo igual ao da pasta) ou `<camada>s.dart` pelo `fileName`.
- **Camada e papel:** `file.path.inLayer(DartLayer.Domain)`, `file.path.inFolder(DartLayerFolder.Entities)` (a mesma regra de `includes("/domain/")`).
- **Classes, campos e métodos:** sempre pelo modelo (`file.classes`, `cls.fields`, `cls.methods`...). O primary constructor (Dart 3.13) já está resolvido: os parâmetros declarantes aparecem em `cls.fields` (`origin === DartFieldOrigin.PrimaryConstructor`) e `cls.header` é o cabeçalho clássico.
- **Ordem das mensagens:** é a ordem dos arquivos. `DartFile.changed()` devolve modificados e depois criados; `changed({ createdFirst: true })` inverte.
- **Duplicidade entre plugins:** use `isPluginActive("outro-plugin")` para não repetir checagem (ex.: o changelog-checker não roda quando o pr-validation está ativo).
- **Logs de debug:** use `verboseLog(...)`, que só aparece com `settings.verbose: true` ou `dry-run -v`.
- **README do plugin:**
  - estrutura: título, parágrafo do que faz, `## O que verifica`, `## Severidade` (`- **Tipo:** \`fail\``), `## Exemplo`(❌ Errado / ✅ Correto em dart),`## Referências`;
  - confira se o exemplo "✅ Correto" passa nos **outros** plugins (ex.: `bool refresh` é reprovado pelo boolean-naming-convention).

### Checklist de entrega (plugin novo ou alterado)

1. Registro nos [4 lugares](#registro-4-lugares--o-que-a-cli-faz): a CLI faz os três primeiros; o array de categoria é manual.
2. O código Dart é lido pelo [modelo](#modelo-dart-srcdart--obrigatório-nos-plugins-flutter): nada de regex/contagem de chaves para achar classes, campos, métodos, chamadas, comentários ou strings. Se o modelo não tiver o que a regra precisa, acrescente no `src/dart/` com teste em `tests/dart-model.test.cjs` e rode `npm test`.
3. README do plugin na estrutura de [README do plugin](#convenções-dos-plugins-existentes).
4. Plugin novo, nos docs:
   - linha na tabela da categoria em `README.md` (`## Plugins`) e em `docs/GUIA_PLUGINS.md` (`## Lista completa de plugins`);
   - se entrou num array de categoria, a lista desse array em `README.md` (`## Importacao por Categoria`), `docs/API.md` e `docs/FAQ.md`;
   - o total de plugins em `docs/API.md`, `docs/FAQ.md`, `docs/CLI.md` e em [Plugins existentes](#plugins-existentes-48) (título e lista).
5. Item em `## [Não publicado]` no `CHANGELOG.md` (ver [Versões e releases](#versões-e-releases)).
6. `npm run lint`, `npm run type-check`, `npm run build` e `npm test`, com o `dist/` no mesmo commit do `src/`.
7. Teste no projeto real com o `tools/rule-check` (`--widths 40,160`, cada achado conferido) e nos casos montados, com o que deve ser reportado e o que não deve. Para o que o rule-check não cobre (saída de ferramenta, dados do PR), use o dry-run ou o harness.

## Helpers disponíveis

Todos são exportados por `@felipeduarte26/danger-bot` (e por `"@types"` dentro do pacote). Referência completa em [docs/HELPERS.md](docs/HELPERS.md) e [docs/API.md](docs/API.md). Para ler código Dart, use o [modelo Dart](#modelo-dart-srcdart--obrigatório-nos-plugins-flutter) (`DartFile`, `DartPath`...); os helpers marcados como legado continuam exportados só por compatibilidade com plugins locais antigos.

| Helper                                                                                                                  | O que faz                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `getDanger()`                                                                                                           | Objeto `danger` global (tipado `ExtendedDangerDSLType`)                                     |
| `sendFail` / `sendWarn` / `sendMessage` (`msg, file?, line?`)                                                           | Publicam; com arquivo/linha viram inline + resumo                                           |
| `sendFormattedFail` / `sendFormattedWarn` (`FormattedMessageOptions`)                                                   | Layout padrão (título, problema, ação, objetivo, referência)                                |
| `sendMarkdown(msg, file?, line?)`                                                                                       | Markdown livre (tabelas, relatórios)                                                        |
| `sendReport(sections, markdown)`                                                                                        | Relatório em seções: tabela única no GitHub/GitLab, markdown no Bitbucket                   |
| `scheduleTask(fn)`                                                                                                      | Agenda tarefa no `schedule()` do Danger                                                     |
| `getAllChangedFiles()`                                                                                                  | Criados + modificados, respeitando `ignore_files`                                           |
| `getDartFiles()` **async**                                                                                              | Legado: `.dart` existentes no disco, **sem** `_test.dart` (use `DartFile.changed()`)        |
| `getDartFilesInDirectory(dir)` / `getDomainDartFiles()` / `getDataDartFiles()` / `getPresentationDartFiles()` **async** | Subconjuntos do `getDartFiles()`                                                            |
| `getFilesMatching(re)` / `getFilesByExtension(ext)` / `hasFilesMatching(re)`                                            | Filtros sobre `getAllChangedFiles()`                                                        |
| `getFileContent(file)` / `fileContainsPattern(file, re)` **async**                                                      | Conteúdo depois do PR (`diffForFile().after`, senão o disco)                                |
| `isInLayer(file, "domain" \| "data" \| "presentation")`                                                                 | Legado: `file.includes("/<camada>/")` (use `DartPath.of(file).inLayer(DartLayer.Domain)`)   |
| `getPRTitle()` / `getPRDescription()`                                                                                   | GitHub ou Bitbucket Cloud                                                                   |
| `getLineStats()` **async**                                                                                              | `{ added, removed }` somando `diffForFile` (funciona no CI). `getLinesChanged()` é obsoleto |
| `isPluginActive(name)` / `setActivePlugins(names)`                                                                      | Plugins que rodam nesta execução                                                            |
| `getPendingSummaryCounts()`                                                                                             | Fails/warns inline ainda não publicados                                                     |
| `flushSummaries()`                                                                                                      | Publica os resumos (o `executeDangerBot` já chama)                                          |
| `verboseLog(...)` / `isVerbose()`                                                                                       | Log condicional                                                                             |
| `setIgnoredFiles` / `getIgnoredFiles` / `isFileIgnored`                                                                 | Regra de `ignore_files` (globs)                                                             |
| `createPlugin(config, run)` / `runPlugins(plugins)` / `executeDangerBot(plugins, callbacks?)`                           | Núcleo                                                                                      |
| `loadConfig()` / `loadLocalPlugins(paths)`                                                                              | Leitura do `danger-bot.yaml`                                                                |
| `normalizePrimaryConstructorHeaders` / `findPrimaryConstructors` / `primaryConstructorFieldsByLine`                     | Legado: primary constructors em texto (o modelo já resolve: `cls.fields`, `cls.header`)     |
| `importModule(specifier)` (só dentro do pacote, `src/native-import.ts`)                                                 | `import()` nativo para pacotes só-ESM                                                       |
| `getLineAuthor(file, line)` / `formatBlameLine(file, line)` / `isBlameEnabled()`                                        | Autoria via `git blame` nos comentários inline (só Bitbucket)                               |

Callbacks do `executeDangerBot`:

- `onBeforeRun` — retornar `false` cancela;
- `onSuccess`;
- `onError(error)`;
- `onFinally`.

## Plugins existentes (48)

Antes de criar um plugin, veja se a regra já existe. Arrays em [src/index.ts](src/index.ts); descrição de cada um no README da pasta e em [docs/GUIA_PLUGINS.md](docs/GUIA_PLUGINS.md).

- **PR:** pr-summary, pr-size-checker, pr-validation, changelog-checker, merge-conflict-checker
- **Domain:** domain-entities, domain-failures, repositories, domain-usecases (exige o sufixo `UseCase` em PascalCase)
- **Data:** data-datasources, data-models, model-entity-inheritance
- **Presentation:** presentation-viewmodels, presentation-try-catch-checker, presentation-encapsulation
- **Arquitetura/nomes:** clean-architecture, folder-naming-convention, file-naming, class-naming-convention, boolean-naming-convention, barrel-files-enforcer
- **Qualidade Dart:** late-final-checker, memory-leak-detector, comments-checker, build-doc-checker, security-checker, identifier-language, spell-checker, spell-checker-ptbr, avoid-god-class, avoid-setstate-after-async, date-type-checker, print-statement-detector, empty-catch-detector, future-wait-modernizer, positional-bool-params, private-named-params, primary-constructors (só roda com `sdk` mínimo ≥ 3.13 no pubspec), ai-code-review (desabilitado por padrão)
- **Flutter/performance:** flutter-analyze, flutter-performance, flutter-widgets, mediaquery-modern, column-row-spacing
- **Testes:** test-file-checker, flutter-test-runner, test-coverage-summary
- **Notificação:** google-chat-notification (sempre o último)

## Testando um plugin

**Antes de escrever a regra**, veja o que o modelo dá para um arquivo real: `node bin/cli.js inspect <arquivo.dart>` (`--line N` para uma linha, `--only calls,strings` para filtrar).

**Num projeto real, para falso positivo** (qualquer projeto; plugin do pacote pelo nome ou regra local pelo caminho):

```bash
npm run build
node tools/rule-check/check.cjs --project ../meu-app --rule meu-plugin --widths 40,160
node tools/rule-check/check.cjs --project ../meu-app --rule ../meu-app/danger/rules/x.ts --widths 40,160 --lint
```

Roda a regra com todos os `.dart` do projeto como criados no PR (cwd = o projeto, então o `danger-bot.yaml` dele vale), compara os achados com o código formatado em 40 e 160 colunas e, com `--lint`, aplica as proibições do lint do pacote à regra local. Detalhes e limites em [tools/rule-check/README.md](tools/rule-check/README.md). Regra local importada no `dangerfile.ts`, contra um PR aberto: `DANGER_GITHUB_API_TOKEN=$(gh auth token) npx danger pr --dangerfile danger/dangerfile.ts <url-do-PR>`, no projeto (só imprime).

**No dry-run** (precisa estar numa branch diferente da base):

```bash
npm run build
node bin/cli.js dry-run --project ../esfera-web --base develop --plugins meu-plugin -v
```

**Harness isolado** (mock dos globais do Danger + plugin do `dist/`). Salve num diretório temporário, nunca no repo:

```javascript
// run.cjs — uso: node run.cjs <dist> <plugin> <arquivos.dart...>
const fs = require("fs");
const [dist, plugin, ...files] = process.argv.slice(2);
const out = [];
global.danger = {
  git: {
    modified_files: [],
    created_files: files,
    deleted_files: [],
    // simula "arquivo inteiro adicionado", no formato do Danger real (prefixo "+")
    structuredDiffForFile: async (f) => ({
      chunks: [
        {
          changes: fs
            .readFileSync(f, "utf8")
            .split("\n")
            .map((l, i) => ({ type: "add", content: "+" + l, ln: i + 1 })),
        },
      ],
    }),
    diffForFile: async (f) => ({ after: fs.readFileSync(f, "utf8") }),
  },
};
for (const k of ["fail", "warn", "message"])
  global[k] = (m) => out.push(`${k}: ${m.split("\n")[0]}`);
global.markdown = (m, f, l) => out.push(`inline ${f}:${l}: ${m.split("\n")[0]}`);
require(`${dist}/plugins/flutter/${plugin}`)
  .default.run()
  .then(() => console.log(out));
```

Teste o caso que deve ser reportado **e** o que não deve. Para mudanças em parsers, compare o resultado antigo com o novo no mesmo diff: crie um `git worktree` do HEAD com `node_modules` linkado e rode o dry-run das duas versões num clone do esfera-web.

**Mudanças no modelo Dart** (`src/dart/`) ou refatoração de plugin: use a ferramenta de paridade em [tools/parity/](tools/parity/README.md), que roda os plugins de duas versões sobre o mesmo esfera e compara tudo o que publicam (dados em `.parity/`, ignorada pelo git):

```bash
tools/parity/setup.sh <ref-de-referência>      # uma vez: clone do esfera, cenários e baseline (~5 min)
tools/parity/build.sh novo && tools/parity/ab.sh novo [plugin...]
tools/parity/cmp-all.sh novo --only <plugin> --detail <plugin>
node tools/parity/self-consistency.cjs novo <plugin>
```

1. caso novo em `tests/dart-model.test.cjs` e `npm run build && npm test`;
2. cenários reais (o esfera inteiro e PRs reais) com saída idêntica — mensagem e linha —, salvo correção explicada;
3. autoconsistência: o esfera passado no `dart format` com 40 e 160 colunas tem de dar os mesmos achados — o resultado não pode depender de quebra de linha.

## Configuração no projeto consumidor

`danger-bot.yaml` na raiz (gerado por `danger-bot init`; detalhes em [docs/CONFIGURACAO.md](docs/CONFIGURACAO.md)):

```yaml
branding: # nome, link e logo nos comentários e no status (default: Danger Bot + repo do GitHub, sem logo)
  name: "Minha Empresa"
  url: "https://minhaempresa.com"
  logo: "https://minhaempresa.com/logo.png" # opcional: no lugar do 🚀 no rodapé e no card do Google Chat
local_plugins: # arquivos .ts/.js ou pastas (exceto index.*)
  - ./danger/plugins/
ignore_files: # caminho exato ou glob: lib/legacy/**, **/old_page.dart, lib/x/*.dart
  - lib/features/old_module/legacy_page.dart
paths:
  features: [lib/features] # pastas das features: DartPath.feature/featurePath (default: qualquer features/)
settings:
  verbose: false
  gemini_api_keys: [] # ai-code-review (ou env GEMINI_API_KEYS / GEMINI_API_KEY)
  google_chat_webhook: "https://chat.googleapis.com/v1/spaces/..." # ou env GOOGLE_CHAT_WEBHOOK
```

**Leitura do arquivo** ([src/config.ts](src/config.ts)):

- `danger-bot.yaml` ou `.yml` no **cwd** do processo (a raiz do projeto, onde roda o `danger ci` ou o dry-run).
- YAML inválido não quebra a execução: vira `⚠️ Erro ao ler config` no log e a configuração **inteira** é ignorada (sem ignore, sem plugins locais, sem keys).
- `loadConfig()` loga `📄 Danger Bot config carregado` a cada chamada (o executeDangerBot e plugins como ai-code-review e google-chat-notification chamam). `readConfig()` é a versão silenciosa.
- Chave desconhecida é ignorada sem aviso.

**Chaves:**

- **`branding`** — nome, link e logo nos comentários e no status do build ([src/branding.ts](src/branding.ts), lido pelo Danger via patch). Campo inválido cai no padrão. O `logo` precisa ser um link público, sem aspas, `<`, `>` nem parênteses (ele vai num `<img src>` e num `![](...)`). Detalhes em [Patches no Danger](#patches-no-danger-scriptspatch-dangercjs) e em [docs/CONFIGURACAO.md](docs/CONFIGURACAO.md#branding).
- **`local_plugins`** — plugins do próprio projeto, sem publicar no pacote:
  - cada item é um arquivo ou uma pasta, relativo à raiz; pasta carrega só os `.ts`/`.js` do primeiro nível (não é recursiva; `.mjs`/`.cjs` ficam de fora) e pula `index.*`;
  - o módulo precisa exportar um plugin (`config.name` + `run()`) como `export default` ou `module.exports`; `.js` pode ser ESM ou CommonJS;
  - rodam **depois** dos plugins passados ao `executeDangerBot` e **antes** do google-chat-notification, compartilhando o estado do pacote (resumos, dedupe);
  - caminho inexistente vira `⚠️ Plugin local não encontrado`; erro de carregamento (sintaxe não apagável, import relativo sem extensão) vira `❌ Erro ao carregar <arquivo>` e o plugin é **pulado**. Nos dois casos nada aparece na PR: só no log do CI;
  - os arquivos ficam no repositório do projeto. No esfera-web o YAML vem do Bitrise, mas os plugins apontados por ele precisam estar commitados;
  - o import de `@felipeduarte26/danger-bot` é resolvido a partir do arquivo do plugin, então o pacote precisa estar no `node_modules` do projeto. No CI está; no dry-run com a CLI via `npm link` e sem `package.json` no projeto (TESTE_LOCAL, cenário A), o plugin falha com `Cannot find package '@felipeduarte26/danger-bot'`.
- **`paths.features`** — pastas que agrupam as features (ou módulos) do projeto, para o `DartPath` ([src/dart/path.ts](src/dart/path.ts)):
  - a pasta logo abaixo é o `file.path.feature`, e o caminho até ela, o `featurePath` (`lib/modules/waapi`);
  - cada item é um caminho (`lib/modules`) ou um nome de pasta (`modules`), achado em qualquer ponto do caminho (vale em monorepo); com vários, vale o primeiro da lista que aparece;
  - a lista **substitui** o padrão (`[features]`, `DEFAULT_FEATURE_FOLDERS`): com `[lib/modules]`, `features/` deixa de contar;
  - item inválido é ignorado; sem item válido (ou sem a chave), vale o padrão, igual ao comportamento de antes da chave;
  - lida uma vez por execução (o cache sai no `clearDartPathCaches()`). Camadas, pastas de testes e gerados continuam fixos: são convenção do Dart e da Clean Architecture, e os plugins também os usam por conta própria.
- **`ignore_files`** — remove os arquivos de `danger.git.modified_files`/`created_files` antes de qualquer plugin (os `deleted_files` ficam). Caminho exato ou glob relativo à raiz: `*` não cruza `/`, exceto num `/*` final, que pega a pasta inteira com subpastas; `**` cruza pastas; `?` é um caractere.
- **`settings.verbose`** — logs `[verbose]` (o mesmo que o `-v` do dry-run).
- **`settings.blame`** — (default `true`) apenas no Bitbucket: adiciona aos comentários inline quem alterou a linha por último via `git blame` (`👤 Última alteração: **Nome** · dd/mm/aaaa · \`abc1234\``). `false`desliga. Precisa de`clone: depth: full`. Fora do Bitbucket (GitHub, GitLab, dry-run) não tem efeito.
- **`settings.gemini_api_keys`** — keys do ai-code-review, somadas às env `GEMINI_API_KEYS`/`GEMINI_API_KEY`.
- **`settings.google_chat_webhook`** — webhook do google-chat-notification (precisa começar com `https://`); alternativa: env `GOOGLE_CHAT_WEBHOOK`.

Keys e webhook são segredos: um `danger-bot.yaml` com eles não deve ir para o git. O esfera-web mantém o arquivo no `.gitignore` e no Generic File Storage do Bitrise.

Para desligar plugins, use o `dangerfile.ts` (não há opção no YAML):

```typescript
import { allFlutterPlugins, executeDangerBot } from "@felipeduarte26/danger-bot";

const disabled = ["ai-code-review", "flutter-test-runner"];
const plugins = allFlutterPlugins.map((p) => {
  if (disabled.includes(p.config.name)) p.config.enabled = false;
  return p;
});

executeDangerBot(plugins);
```

`cSpell.words` do `.vscode/settings.json` do projeto é lido pelo spell-checker e pelo identifier-language: é ali que entram marcas e termos de domínio (ex.: `enphase`).

## Pipeline (CI)

Exemplos completos por plataforma em [docs/pipelines/](docs/pipelines/README.md): GitHub Actions e GitLab no README, [Bitbucket Pipelines](docs/pipelines/BITBUCKET_PIPELINES.md) em arquivo próprio. Eles seguem as regras abaixo, conferidas no código do Danger 14 e dos plugins. Ao montar ou corrigir uma pipeline, valide cada item.

### Requisitos comuns

- **Node ≥ 25.2.1** (`engines`).
- **`package.json` do consumidor** (projeto Flutter costuma não ter; crie na raiz):

  ```json
  {
    "private": true,
    "devDependencies": {
      "danger": "^14.0.7",
      "@felipeduarte26/danger-bot": "git+https://github.com/felipeduarte26/danger-bot.git#main",
      "typescript": "^5.9.3"
    }
  }
  ```

  - `danger` fora da faixa do `peerDependencies` faz o `npm install` falhar com `ERESOLVE`. **Ao mudar o peer do Danger ou o `engines` deste pacote, atualize as pipelines dos consumidores:** elas fixam essas versões e não acompanham o `#main`.
  - O Danger não traz transpilador (`typescript` e Babel são só `devDependencies` dele). Sem `typescript` no projeto, o `dangerfile.ts` é executado sem transpilar e quebra no `import`.
  - Sem `package-lock.json` commitado, use `npm install`; o `npm ci` exige o lock.
  - `--ignore-scripts` pula os patches do postinstall. Para reaplicar: `rm -f node_modules/danger/.danger-bot-patched && npm rebuild @felipeduarte26/danger-bot`.

- **Imagem com Node 25 e Flutter.** Sem imagem pronta, parta da do Flutter (`ghcr.io/cirruslabs/flutter:<versão>`) e instale o Node com nvm no mesmo script. Sem Flutter no PATH, desligue esses plugins no `dangerfile.ts`, senão:
  - o flutter-analyze publica **"✅ Nenhum problema encontrado"** sem ter analisado nada;
  - o flutter-test-runner fica em silêncio;
  - o test-coverage-summary diz "indisponível".
- **Código gerado:** se o projeto não versiona `*.g.dart`/`*.freezed.dart` (o esfera-web não versiona), rode `flutter pub get` e `dart run build_runner build --delete-conflicting-outputs` antes do Danger. Sem isso os testes não compilam e o flutter-test-runner reprova a PR.
- **Histórico completo do git:** o merge-conflict-checker faz `git fetch origin` e `git merge-tree` contra `origin/<destino>`.
- **Rede de saída:**
  - identifier-language → Google Translate;
  - ai-code-review → Gemini;
  - google-chat-notification → webhook;
  - merge-conflict-checker → `git fetch origin`.
- **Secrets opcionais:** `GEMINI_API_KEYS`/`GEMINI_API_KEY` e `GOOGLE_CHAT_WEBHOOK` (ou no `danger-bot.yaml`).
- **Detecção da plataforma:** o Danger escolhe pelas variáveis presentes, nesta ordem: Bitbucket Server → Bitbucket Cloud → GitLab → GitHub. Uma variável de outra plataforma no ambiente desvia a execução.

### GitHub Actions

- **Disparo:** `on: pull_request`. O `branches:` desse evento filtra a branch de **destino**.
- **Token:** `GITHUB_TOKEN` automático, com `permissions: contents: read`, `issues: read`, `pull-requests: write` e `statuses: write`. Sem `issues: read`, o Danger registra `Request failed [403] ... issues/<n>` no log ao ler o PR pela API de issues (labels); o comentário sai assim mesmo. Os comentários saem como `github-actions[bot]`; para outro usuário, use um PAT em `DANGER_GITHUB_API_TOKEN`.
- **Checkout:** `fetch-depth: 0` e `ref: ${{ github.event.pull_request.head.sha }}`. O padrão do `pull_request` é o merge commit, e os plugins leem do disco o conteúdo dos arquivos.
- **PR de fork:** o `GITHUB_TOKEN` é só leitura e o Danger não comenta. `pull_request_target` resolve, mas roda código da PR com acesso aos secrets: só em repositório interno.
- **merge-conflict-checker:** com conflito o GitHub não dispara o `pull_request`, então ele não roda nesse caso.

### GitLab CI

- **Disparo:** `rules: - if: $CI_PIPELINE_SOURCE == "merge_request_event"`. Para filtrar o destino, some `&& $CI_MERGE_REQUEST_TARGET_BRANCH_NAME == "develop"`. O Danger só reconhece o MR com `CI_MERGE_REQUEST_IID`, que existe apenas em pipelines de merge request.
- **Token:** `DANGER_GITLAB_API_TOKEN` (project ou personal access token, escopo `api`). O `CI_JOB_TOKEN` não comenta.
  - Marque a variável como **Masked**, não como **Protected**: variável protegida não chega a MR de branch não protegida.
- **Self-hosted:** o host vem de `CI_API_V4_URL`, automático no runner, ou de `DANGER_GITLAB_HOST`.
- **Histórico:** `GIT_DEPTH: 0` (o padrão do runner é raso).
- **Limitação atual do pacote:** `getPRTitle()`, `getPRDescription()` e o pr-validation só leem GitHub e Bitbucket Cloud.
  - No GitLab a descrição chega vazia e o pr-validation reprova todo MR com "DESCRIÇÃO DO PR MUITO CURTA".
  - O google-chat-notification sai sem link e com o título genérico.
  - Desligue o pr-validation no GitLab até o suporte ser adicionado (`danger.gitlab.mr.title`, `.description` e `.web_url`).

### Bitbucket Pipelines (Bitbucket Cloud)

- **Disparo:** `pipelines: pull-requests:`. A chave filtra a branch de **origem**, não o destino. Para rodar só em PR para `develop`, saia do script quando `$BITBUCKET_PR_DESTINATION_BRANCH` for outro.
- **Token:** `DANGER_BITBUCKETCLOUD_REPO_ACCESSTOKEN`, um **repository access token** (Repository settings → Access tokens; escopos Pull requests Read/Write e Repositories Read). Não é App password: App password vai no par `DANGER_BITBUCKETCLOUD_USERNAME`/`PASSWORD`.
- **`DANGER_BITBUCKETCLOUD_UUID` é obrigatório com access token.** Sem ele o Danger consulta `/2.0/user`, que o access token não acessa, e falha. Basta um UUID entre chaves (ex.: o do workspace): os comentários antigos são achados pelo dangerID (`--id`), não pelo UUID.
- **Precedência de credenciais:** OAuth (`DANGER_BITBUCKETCLOUD_OAUTH_KEY`/`SECRET`) → usuário (`DANGER_BITBUCKETCLOUD_USERNAME`/`PASSWORD`) → access token. Com `USERNAME` no ambiente, o token é ignorado.
- **Histórico:** `clone: depth: full`.
- **Variáveis:** as de repositório marcadas como Secured chegam nos pipelines de PR do próprio repositório, não nos de fork.

## Armadilhas conhecidas

- **`dist/` formatado no build:** o `npm run build` passa o Prettier no `dist/`, então a saída é igual à que o lint-staged commita e um build sem mudança no `src/` não deixa diff. Não rode o `tsc` sozinho para gerar o `dist/`: a saída crua aparece como alteração em todos os arquivos.
- **Prettier em lote:** `npx prettier --write "src/**/*.ts"` reformata arquivos que você não mexeu (alguns `index.ts`), e o `README.md` não está prettier-limpo. Formate só os arquivos alterados.
- **eld e Hunspell desligados de propósito:**
  - eld no identifier-language e Hunspell (`HUNSPELL_ENABLED = false`) no spell-checker-ptbr;
  - medido no esfera-web, ligá-los levava de 181 para 2.022 e de 5 para 78 falhas, quase todas falsos positivos;
  - religar exige recalibrar as heurísticas, não só mudar a flag;
  - no spell-checker, o eld só rotula uma palavra como "não está em inglês" quando detecta pt/es.
- **cspell:**
  - spell-checker e identifier-language chamam `./node_modules/.bin/cspell`, relativo ao **cwd** do projeto: sem `node_modules` lá (ex.: dry-run num projeto Flutter sem `package.json`), o passo não roda;
  - o `--root <tmpdir>` é obrigatório: o cspell 10 ignora arquivos fora da raiz.
- **Danger runtime:**
  - `executeDangerBot` precisa continuar registrado no `schedule()` e com `flushSummaries()` no `finally`;
  - o `google-chat-notification` lê `global.results` mais `getPendingSummaryCounts()`.
- **Testes e gerados:** `DartFile.changed()` exclui os dois; `changed({ includeTests: true, includeGenerated: true })` traz tudo. O legado `getDartFiles()` é assíncrono e só exclui `_test.dart`.
- **`path.isTest` × `/test/`:** `isTest` é a pasta de testes do pacote (fora de `lib/`); o esfera tem uma feature `lib/features/test/`, que é código de produção. Quem precisa da regra antiga ("qualquer `/test/` no caminho") usa `inFolder("test")`.
- **Mudança no `domain-usecases`:** ele passou a analisar os `*_usecase.dart` (antes um filtro excluía todos) e reprova `Usecase` como casing errado. PRs que tocam usecases antigos com `Usecase` falham.
- **Traduções do flutter-analyze:** as regras de lint ficam na tabela `translations` de `flutter-analyze.ts`; os diagnósticos do analyzer, em `tools/analyzer-translations/diagnostics.pt-BR.json`, que o `sync.cjs` transforma em `analyzer-diagnostics.ts` (gerado: não edite à mão). Ao atualizar o Flutter/Dart, ou quando o log do CI mostrar `flutter-analyze: sem tradução para ...`, rode `node tools/analyzer-translations/sync.cjs --check` ([README](tools/analyzer-translations/README.md)): ele compara a lista oficial de lints e os `messages.yaml` do analyzer do cache do pub com as traduções.
- **Antes de mexer em heurísticas**, valide contra código real do time (esfera-web) num clone/cópia em diretório temporário. Nunca altere o repositório do projeto original.

## Referências

- Danger JS: [docs](https://danger.systems/js/) · [getting started](https://danger.systems/js/guides/getting_started.html) · [Bitbucket Cloud](https://danger.systems/js/usage/bitbucket_cloud.html) · [repo](https://github.com/danger/danger-js)
- Dart:
  - [Effective Dart](https://dart.dev/effective-dart): [style](https://dart.dev/effective-dart/style), [design](https://dart.dev/effective-dart/design), [documentation](https://dart.dev/effective-dart/documentation), [usage](https://dart.dev/effective-dart/usage)
  - análise: [linter rules](https://dart.dev/tools/linter-rules) · [diagnostics](https://dart.dev/tools/diagnostics)
  - linguagem: [primary constructors](https://dart.dev/language/primary-constructors) · [class modifiers](https://dart.dev/language/class-modifiers) · [records](https://dart.dev/language/records) · [private named parameters](https://dart.dev/to/private-named-parameters)
- Flutter: [performance best practices](https://docs.flutter.dev/perf/best-practices) · [testing](https://docs.flutter.dev/testing) · [API](https://api.flutter.dev/)
- Arquitetura: [The Clean Architecture (Uncle Bob)](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) · [SRP](https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html)
- Ferramentas: [cspell](https://cspell.org/) · [eld](https://github.com/nitotm/efficient-language-detector-js) · [Node.js TypeScript (type stripping)](https://nodejs.org/api/typescript.html) · [Conventional Commits](https://www.conventionalcommits.org/)
- Integrações: [Google Chat webhooks](https://developers.google.com/chat/how-tos/webhooks) · [Gemini API](https://ai.google.dev/) · [Google AI Studio (keys)](https://aistudio.google.com/apikey)
- Docs do projeto: [GUIA_PLUGINS](docs/GUIA_PLUGINS.md) · [HELPERS](docs/HELPERS.md) · [API](docs/API.md) · [ARQUITETURA](docs/ARQUITETURA.md) · [CONFIGURACAO](docs/CONFIGURACAO.md) · [TESTE_LOCAL](docs/TESTE_LOCAL.md) · [CLI](docs/CLI.md) · [COMMITS](docs/COMMITS.md)
