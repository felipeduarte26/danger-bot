# analyzer-translations: as mensagens do flutter-analyze em pt-BR

O `flutter analyze` escreve em inglês. O plugin [flutter-analyze](../../src/plugins/flutter/flutter-analyze/README.md) troca cada mensagem pela tradução:

- **regras de lint** (e alguns diagnósticos comuns, sem os nomes): a tabela `translations` de `flutter-analyze.ts`;
- **diagnósticos do analyzer** (erros de compilação e avisos, como `undefined_named_parameter`): `diagnostics.pt-BR.json`, que este script transforma em `src/plugins/flutter/flutter-analyze/analyzer-diagnostics.ts`.

```bash
node tools/analyzer-translations/sync.cjs --check   # relata o que falta; sai com 1 se faltar algo
node tools/analyzer-translations/sync.cjs --todo    # as frases sem tradução, em JSON, prontas para traduzir
node tools/analyzer-translations/sync.cjs           # relata e gera analyzer-diagnostics.ts
```

Depois de gerar: `npm run build` e `npm test`. O teste `tests/flutter-analyze.test.cjs` monta a mensagem de cada frase traduzida, como o `flutter analyze` imprime, e confere que sai a tradução com os nomes preenchidos.

## De onde vêm os dados

| O quê                    | Fonte                                                                                                                                                               |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Diagnósticos             | `messages.yaml` dos pacotes `analyzer` (9+) e `_fe_analyzer_shared` (85+, só as entradas com `analyzerCode`) do cache do pub (`~/.pub-cache/hosted/pub.dev`)       |
| Regras de lint           | `pkg/linter/tool/machine/rules.json` do [Dart SDK](https://github.com/dart-lang/sdk), baixado na hora (ou `--rules <arquivo>`)                                      |
| Traduções de diagnóstico | `diagnostics.pt-BR.json` (este diretório)                                                                                                                           |
| Traduções de lint        | a tabela `translations` de `src/plugins/flutter/flutter-analyze/flutter-analyze.ts`                                                                                 |

O script lê **todas** as versões do cache a partir dessas, porque cada projeto roda uma versão do Flutter e a frase de um diagnóstico às vezes muda de uma versão para outra. Para ter versões novas no cache, rode `flutter pub get` em algum projeto com um Flutter mais novo, ou `dart pub cache add analyzer --version <x.y.z>`.

## O formato do JSON

Os marcadores são os da frase original, na ordem de `parameters` do `messages.yaml`: `{0}`, `{1}`... A tradução usa os mesmos, e o plugin preenche com o que a mensagem real cita (nome entre aspas vira crase na tradução; tipo de membro sem aspas, como `method`, vira `método`).

```json
{
  "undefined_named_parameter": {
    "The named parameter '{0}' isn't defined.": "O parâmetro nomeado `{0}` não existe.",
    "The named parameter '_{0}' should use the corresponding public name '{0}' at the callsite.": "Na chamada, o parâmetro nomeado `_{0}` deveria usar o nome público correspondente, `{0}`."
  },
  "super_formal_parameter_without_associated_named": "Este parâmetro nomeado `super.` não existe no construtor da superclasse."
}
```

- **Texto simples:** o código tem uma frase só.
- **Objeto `frase original → tradução`:** o código tem várias frases (casos diferentes do mesmo diagnóstico ou o texto de outra versão). Cada frase precisa da sua: o `--check` aponta as que faltam.

Escreva a tradução com as suas palavras, curta, com os nomes e as palavras do Dart (`const`, `late`, `super.`) em crase.

## O que o `--check` relata

| Seção                                        | O que fazer                                                                                          |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Lints sem tradução                           | Acrescentar na tabela `translations` de `flutter-analyze.ts` (removidos não contam)                  |
| Frases de diagnósticos com página sem tradução | Acrescentar no JSON (o `--todo` lista no formato dele)                                               |
| Traduções de códigos que não existem mais    | Apagar do JSON, se o código saiu de todas as versões do cache                                        |
| Frases traduzidas que não existem mais       | Conferir: a frase mudou de texto? Traduza a nova (a antiga pode ficar, para quem usa a versão antiga) |
| Traduções com marcadores diferentes          | Corrigir os `{n}` da tradução                                                                        |
| Sem página e sem tradução                    | Informativo: saem com o aviso *Mensagem do analyzer, ainda sem tradução* (erros de sintaxe, FFI...)  |

Um nome que é lint e diagnóstico ao mesmo tempo (hoje só `unnecessary_final`) é tratado como lint: o link vai para a página da regra.
