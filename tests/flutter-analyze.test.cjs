/**
 * Tradução das mensagens do flutter-analyze (src/plugins/flutter/flutter-analyze). Rodam sobre o
 * build: `npm test` (ou `DANGER_BOT_DIST=<pasta> node --test tests/`).
 */
"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");

const dist = process.env.DANGER_BOT_DIST
  ? path.resolve(process.env.DANGER_BOT_DIST)
  : path.join(__dirname, "..", "dist");
const plugin = path.join(dist, "plugins/flutter/flutter-analyze");
const { translateFlutterAnalyzeMessage: translate, getDocumentationLink: link } = require(
  path.join(plugin, "flutter-analyze")
);
const { DIAGNOSTIC_TRANSLATIONS } = require(path.join(plugin, "analyzer-diagnostics"));

const NO_TRANSLATION = "Mensagem do analyzer, ainda sem tradução:";

test("os erros de compilação do PR saem em pt-BR, com os nomes, e com o link do diagnóstico", () => {
  // como o `flutter analyze` imprime: sem o ponto final
  assert.equal(
    translate(
      "The named parameter 'inlineConfirmationController' isn't defined",
      "undefined_named_parameter"
    ),
    "O parâmetro nomeado `inlineConfirmationController` não existe."
  );
  assert.equal(
    translate(
      "No associated named super constructor parameter",
      "super_formal_parameter_without_associated_named"
    ),
    "Este parâmetro nomeado `super.` não existe no construtor da superclasse."
  );
  assert.equal(
    link("undefined_named_parameter"),
    "https://dart.dev/tools/diagnostics/undefined_named_parameter"
  );
  assert.equal(
    link("super_formal_parameter_without_associated_named"),
    "https://dart.dev/tools/diagnostics/super_formal_parameter_without_associated_named"
  );
});

test("código com várias frases usa a tradução da frase que veio", () => {
  assert.equal(
    translate(
      "The class 'Foo' doesn't have a constructor named 'bar'",
      "undefined_constructor_in_initializer"
    ),
    "A classe `Foo` não tem um construtor chamado `bar`."
  );
  assert.equal(
    translate(
      "The class 'Foo' doesn't have an unnamed constructor",
      "undefined_constructor_in_initializer"
    ),
    "A classe `Foo` não tem um construtor sem nome."
  );
});

test("o tipo do membro, que o analyzer escreve sem aspas, também é traduzido", () => {
  assert.equal(
    translate(
      "The method 'load' is always abstract in the supertype",
      "abstract_super_member_reference"
    ),
    "O membro `load` (método) é sempre abstrato no supertipo."
  );
});

test("lints e diagnósticos da tabela continuam com o texto dela", () => {
  assert.equal(
    translate("Unused import: 'x.dart'", "unused_import"),
    "Import não utilizado — remova"
  );
  assert.equal(
    translate("Avoid calling 'toString()' on 'runtimeType'", "no_runtimetype_tostring"),
    "Evite chamar `toString()` em `runtimeType`"
  );
  assert.equal(
    link("no_runtimetype_tostring"),
    "https://dart.dev/tools/linter-rules/no_runtimetype_tostring"
  );
  // nome que é lint e diagnóstico ao mesmo tempo: fica com a página do lint
  assert.equal(link("unnecessary_final"), "https://dart.dev/tools/linter-rules/unnecessary_final");
});

test("sem tradução: a mensagem original com o aviso, e sem link quando o diagnóstico não tem página", () => {
  assert.equal(
    translate("Something new happened", "a_code_from_the_future"),
    `${NO_TRANSLATION} Something new happened`
  );
  // frase de outra versão do analyzer, que não bate com nenhuma das conhecidas
  assert.equal(
    translate("The named parameter is weird", "undefined_named_parameter"),
    `${NO_TRANSLATION} The named parameter is weird`
  );
  assert.equal(link("expected_token"), null);
});

test("toda frase gerada é reconhecida e sai com os nomes preenchidos", () => {
  const failures = [];
  for (const [code, pairs] of Object.entries(DIAGNOSTIC_TRANSLATIONS)) {
    for (const [translation, original] of pairs) {
      const value = (index) => `Nome${index}`;
      // a mensagem como o `flutter analyze` imprime: os valores no lugar dos {n} e sem o ponto final
      const message = original.replace(/\{(\d+)\}/g, (_, i) => value(i)).replace(/\.$/, "");
      const expected = translation.replace(/\{(\d+)\}/g, (_, i) => value(i));
      const actual = translate(message, code);
      if (actual !== expected)
        failures.push(`${code}: ${message}\n    esperado: ${expected}\n    veio:     ${actual}`);
    }
  }
  assert.deepEqual(failures, []);
});
