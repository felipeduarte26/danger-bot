# Flutter Analyze

Executa `flutter analyze` **somente** nos arquivos `.dart` criados/modificados (exclui `.g.dart`, `.freezed.dart`, `.mocks.dart`). Usa `--fatal-warnings` e `--fatal-infos`. Cada diagnóstico relevante vira **`fail`** no PR com mensagem traduzida quando há mapeamento.

## O que verifica

- Saída do analyzer filtrada às linhas que citam os arquivos alterados
- Parsing de severidade `error` / `warning` / `info`, arquivo, linha e regra
- Mensagens em pt-BR:
  - as regras de lint e os diagnósticos comuns da tabela do plugin, inclusive os do Dart 3.13 (primary constructors: `use_primary_constructors`, `use_declaring_parameters`, `unnecessary_primary_constructor_body`, `empty_container_bodies` e os erros de compilação como `primary_constructor_body_without_declaration`) e `migrate_design_widgets` (Flutter);
  - todos os diagnósticos do analyzer com página em dart.dev, gerados por [tools/analyzer-translations](../../../../tools/analyzer-translations/README.md), com os nomes que a mensagem cita: `The named parameter 'x' isn't defined` vira ``O parâmetro nomeado `x` não existe.``;
  - sem tradução, a mensagem original com o aviso *Mensagem do analyzer, ainda sem tradução*, e o código vai para o log do CI (`flutter-analyze: sem tradução para ...`)
- Link para a documentação: `dart.dev/tools/diagnostics/...` para diagnósticos do compilador, `dart.dev/tools/linter-rules/...` para lints. Códigos sem página oficial (ex.: `use_primary_constructors`, que ainda está em teste, e os diagnósticos sem documentação) mostram só o nome da regra

## Severidade

- **Tipo:** `fail` (e `message` quando não há problemas ou não há Dart alterado)

## Exemplo

```dart
// ❌ Errado (ex.: unused_import)
import 'dart:io';

void main() {}

// ✅ Correto
void main() {}
```

## Traduções

As regras de lint ficam na tabela `translations` de `flutter-analyze.ts`; os diagnósticos do analyzer, em `tools/analyzer-translations/diagnostics.pt-BR.json`, que gera `analyzer-diagnostics.ts`. Ao atualizar o Flutter/Dart ou quando o log do CI mostrar um código sem tradução, rode `node tools/analyzer-translations/sync.cjs --check` e siga o [README da ferramenta](../../../../tools/analyzer-translations/README.md).

## Referências

- [Dart diagnostic messages](https://dart.dev/tools/diagnostic-messages)
- [Linter rules](https://dart.dev/tools/linter-rules)
