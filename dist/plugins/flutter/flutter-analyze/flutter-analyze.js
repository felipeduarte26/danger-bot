"use strict";
var __createBinding =
  (this && this.__createBinding) ||
  (Object.create
    ? function (o, m, k, k2) {
        if (k2 === undefined) k2 = k;
        var desc = Object.getOwnPropertyDescriptor(m, k);
        if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
          desc = {
            enumerable: true,
            get: function () {
              return m[k];
            },
          };
        }
        Object.defineProperty(o, k2, desc);
      }
    : function (o, m, k, k2) {
        if (k2 === undefined) k2 = k;
        o[k2] = m[k];
      });
var __setModuleDefault =
  (this && this.__setModuleDefault) ||
  (Object.create
    ? function (o, v) {
        Object.defineProperty(o, "default", { enumerable: true, value: v });
      }
    : function (o, v) {
        o["default"] = v;
      });
var __importStar =
  (this && this.__importStar) ||
  (function () {
    var ownKeys = function (o) {
      ownKeys =
        Object.getOwnPropertyNames ||
        function (o) {
          var ar = [];
          for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
          return ar;
        };
      return ownKeys(o);
    };
    return function (mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null)
        for (var k = ownKeys(mod), i = 0; i < k.length; i++)
          if (k[i] !== "default") __createBinding(result, mod, k[i]);
      __setModuleDefault(result, mod);
      return result;
    };
  })();
Object.defineProperty(exports, "__esModule", { value: true });
exports.translateFlutterAnalyzeMessage = translateFlutterAnalyzeMessage;
exports.getDocumentationLink = getDocumentationLink;
/**
 * Flutter Analyze Plugin
 * Roda `flutter analyze` nos arquivos .dart criados/modificados e publica cada
 * diagnóstico como comentário inline (mensagem traduzida + link da regra), com um
 * `fail` de resumo.
 *
 * Analisa todo .dart existente no disco, exceto `_test.dart` e os gerados de
 * SKIPPED_GENERATED_SUFFIXES. Helpers e fixtures em test/ e os gerados de outras
 * ferramentas (.gen.dart, l10n/generated/) continuam sendo analisados.
 */
const child_process_1 = require("child_process");
const fs = __importStar(require("fs"));
const _types_1 = require("../../../types.js");
const analyzer_diagnostics_1 = require("./analyzer-diagnostics");
/** Gerados que não vão para o analyze (lista do plugin, menor que `DartPath.isGenerated`). */
const SKIPPED_GENERATED_SUFFIXES = [".g.dart", ".freezed.dart", ".mocks.dart"];
/** Códigos que saíram sem tradução nesta execução (vão para o log do CI). */
const untranslated = new Set();
exports.default = (0, _types_1.createPlugin)(
  {
    name: "flutter-analyze",
    description: "Executa flutter analyze e reporta problemas",
    enabled: true,
  },
  async () => {
    const { git } = (0, _types_1.getDanger)();
    const dartFiles = [...git.modified_files, ...git.created_files].filter((f) => {
      const file = _types_1.DartPath.of(f);
      return (
        file.isDart &&
        !file.fileName.endsWith("_test.dart") &&
        !SKIPPED_GENERATED_SUFFIXES.includes(file.compoundSuffix ?? "") &&
        fs.existsSync(f)
      );
    });
    if (dartFiles.length === 0) {
      (0, _types_1.sendMessage)(
        "ℹ️ **Flutter Analyze**: Nenhum arquivo Dart alterado para analisar."
      );
      return;
    }
    untranslated.clear();
    try {
      const analyzeCmd = `flutter analyze ${dartFiles.join(" ")} --no-congratulate --fatal-warnings --fatal-infos`;
      let analyzeOutput = "";
      try {
        analyzeOutput = (0, child_process_1.execSync)(analyzeCmd, {
          encoding: "utf-8",
          stdio: "pipe",
        });
      } catch (error) {
        analyzeOutput = error.stdout || error.stderr || "";
      }
      // Filtrar apenas linhas relevantes (que mencionam os arquivos alterados)
      const filteredLines = analyzeOutput
        .split("\n")
        .filter((line) => dartFiles.some((file) => line.includes(file)));
      if (filteredLines.length === 0) {
        (0, _types_1.sendMessage)(
          "✅ **Flutter Analyze**: Nenhum problema encontrado nos arquivos alterados!"
        );
        return;
      }
      const issueRegex = /^(error|warning|info)\s*•\s*(.+?)\s*•\s*(.+?):(\d+):(\d+)\s*•\s*(.+)$/;
      const markdownFn = global.markdown || globalThis.markdown;
      let totalIssues = 0;
      for (const line of filteredLines) {
        const trimmedLine = line.trim();
        if (!trimmedLine) continue;
        if (
          trimmedLine.includes("Analyzing") ||
          trimmedLine.includes("issue found") ||
          trimmedLine.includes("(ran in")
        ) {
          continue;
        }
        const match = trimmedLine.match(issueRegex);
        if (match) {
          const [, severity, rawMessage, filePath, lineNumber, , ruleName] = match;
          const relativePath = filePath.replace(process.cwd() + "/", "").replace(/^\.\//, "");
          if (dartFiles.includes(relativePath)) {
            const translatedMessage = translateFlutterAnalyzeMessage(rawMessage, ruleName);
            const docLink = getDocumentationLink(ruleName);
            const fullMessage =
              `🔍 **Flutter Analyze** (${severity})\n\n` +
              `${translatedMessage}\n` +
              (docLink
                ? `\n📖 [Documentação oficial](${docLink})`
                : `\n**Regra:** \`${ruleName}\``);
            if (markdownFn) {
              markdownFn(fullMessage, relativePath, parseInt(lineNumber, 10));
            }
            totalIssues++;
          }
        }
      }
      if (totalIssues > 0) {
        (0, _types_1.sendFail)(`**FLUTTER ANALYZE** — ${totalIssues} ocorrência(s)`);
      }
      if (untranslated.size > 0) {
        console.log(
          `flutter-analyze: sem tradução para ${[...untranslated].join(", ")} — rode tools/analyzer-translations/sync.cjs no danger-bot`
        );
      }
    } catch (error) {
      (0, _types_1.sendMessage)(
        "⚠️ **Flutter Analyze**: Erro ao executar análise. Verifique os logs."
      );
    }
  }
);
/**
 * A mensagem do `flutter analyze` em pt-BR: a tabela de lints e diagnósticos comuns, depois as
 * traduções geradas dos diagnósticos (com os nomes da mensagem) e, sem tradução, a mensagem
 * original com um aviso.
 */
function translateFlutterAnalyzeMessage(message, ruleName) {
  const translations = {
    // ── Diagnostic messages (erros do compilador/analyzer) ──
    unused_local_variable: "Variável local não utilizada — remova ou use",
    dead_code: "Código morto detectado — remova",
    unreachable_code: "Código inalcançável — nunca será executado",
    unused_import: "Import não utilizado — remova",
    unused_element: "Elemento não utilizado — remova ou torne privado",
    unused_field: "Campo não utilizado — remova",
    unused_catch_clause: "Cláusula catch não utilizada",
    unused_catch_stack: "Stack trace catch não utilizado",
    unused_result: "Resultado não utilizado — atribua a variável",
    unused_shown_name: "Nome mostrado não utilizado em import",
    unused_element_parameter:
      "Parâmetro opcional nunca recebe valor — remova o parâmetro ou passe o valor",
    deprecated_lint: "Regra de lint obsoleta — remova do analysis_options.yaml",
    async_return_with_no_await: "Use `await` ao retornar um Future de uma função `async`",
    no_dynamic_casts: "Evite cast implícito de `dynamic` — converta explicitamente (`as Tipo`)",
    no_raw_types:
      "Evite tipos genéricos sem argumentos de tipo (raw types) — informe os tipos (`List<int>`)",
    missing_return: "Faltando declaração return",
    invalid_assignment: "Atribuição inválida — tipos incompatíveis",
    argument_type_not_assignable: "Tipo de argumento não atribuível",
    return_of_invalid_type: "Retorno de tipo inválido",
    undefined_class: "Classe não definida — verifique import",
    undefined_identifier: "Identificador não definido",
    unnecessary_import: "Import desnecessário — remova",
    undefined_method: "Método não definido — verifique nome",
    undefined_getter: "Getter não definido",
    undefined_setter: "Setter não definido",
    non_bool_condition: "Condição deve ser booleana",
    deprecated_member_use: "Uso de membro depreciado — considere alternativa",
    deprecated_member_use_from_same_package: "Uso de membro depreciado do mesmo pacote",
    override_on_non_overriding_member: "@override em membro que não sobrescreve",
    missing_override_of_must_be_overridden: "Faltando override de método obrigatório",
    // ── Diagnostics: Null Safety e tipos de retorno ──
    body_might_complete_normally:
      "Corpo da função pode terminar sem retornar — tipo de retorno é non-nullable",
    body_might_complete_normally_nullable:
      "Corpo da função termina sem retornar valor — tipo de retorno é nullable",
    not_initialized_non_nullable_variable:
      "Variável non-nullable não inicializada — atribua um valor",
    missing_default_value_for_parameter:
      "Parâmetro non-nullable sem valor padrão — use 'required' ou atribua valor padrão",
    unchecked_use_of_nullable_value:
      "Uso de valor nullable sem verificação — verifique null antes de usar",
    dead_null_aware_expression:
      "Operando esquerdo nunca é null — expressão null-aware desnecessária",
    // ── Diagnostics: Argumentos e parâmetros ──
    missing_required_argument: "Parâmetro obrigatório ausente na chamada",
    extra_positional_arguments: "Argumentos posicionais em excesso",
    not_enough_positional_arguments: "Argumentos posicionais insuficientes",
    // ── Diagnostics: Override e herança ──
    invalid_override: "Override inválido — assinatura incompatível com o método original",
    non_abstract_class_inherits_abstract_member:
      "Classe concreta herda membro abstrato — implemente o membro faltante",
    must_call_super: "Método sobrescrito marcado com @mustCallSuper — chame super no override",
    // ── Diagnostics: Acesso e visibilidade ──
    invalid_use_of_protected_member:
      "Membro protegido (@protected) — só pode ser usado em subclasses",
    invalid_use_of_visible_for_testing_member:
      "Membro marcado @visibleForTesting — só pode ser usado em testes",
    // ── Diagnostics: Constantes ──
    const_with_non_const: "Construtor chamado não é const",
    const_initialized_with_non_constant_value:
      "Variável const deve ser inicializada com valor constante",
    const_constructor_with_non_final_field: "Construtor const não pode ter campos não-final",
    non_constant_list_element: "Valores em listas const devem ser constantes",
    non_constant_map_key: "Chaves em maps const devem ser constantes",
    non_constant_map_value: "Valores em maps const devem ser constantes",
    // ── Diagnostics: Atribuição e final ──
    assignment_to_final: "Variável final não pode ser reatribuída",
    assignment_to_final_local: "Variável local final só pode ser atribuída uma vez",
    final_not_initialized: "Variável final não inicializada — atribua um valor",
    final_not_initialized_constructor: "Variáveis final devem ser inicializadas no construtor",
    // ── Diagnostics: Tipos e casting ──
    unnecessary_cast: "Cast desnecessário — remova o 'as'",
    unnecessary_type_check: "Verificação de tipo desnecessária — resultado já é conhecido",
    use_of_void_result: "Expressão do tipo void — valor não pode ser utilizado",
    not_a_type: "Identificador não é um tipo",
    non_type_as_type_argument:
      "Identificador não é um tipo — não pode ser usado como argumento de tipo genérico",
    wrong_number_of_type_arguments: "Número incorreto de argumentos de tipo genérico",
    type_argument_not_matching_bounds:
      "Argumento de tipo não respeita a restrição (bound) do tipo genérico",
    could_not_infer: "Não foi possível inferir o tipo genérico",
    inference_failure_on_function_invocation: "Falha na inferência de tipo na chamada de função",
    // ── Diagnostics: Imports e URI ──
    uri_does_not_exist: "URI do import não existe — verifique o caminho",
    ambiguous_import: "Import ambíguo — nome definido em múltiplas bibliotecas",
    // ── Diagnostics: Classes e OOP ──
    duplicate_definition: "Nome já definido — definição duplicada",
    creation_with_non_type: "Identificador não é uma classe — não pode criar instância",
    implements_non_class: "Só é possível implementar classes e mixins",
    extends_non_class: "Só é possível estender outras classes",
    mixin_of_non_class: "Só é possível usar mixins e classes como mixin",
    subtype_of_sealed_class:
      "Classe sealed não pode ser estendida, implementada ou usada como mixin fora da biblioteca",
    implicit_this_reference_in_initializer:
      "Membro de instância não pode ser acessado em inicializador",
    initializing_formal_for_non_existent_field:
      "Parâmetro de inicialização referencia campo inexistente",
    field_initializer_not_assignable: "Tipo do inicializador incompatível com o tipo do campo",
    // ── Diagnostics: Anotações ──
    invalid_annotation_target: "Anotação usada em alvo incorreto — verifique onde é permitida",
    // ── Diagnostics: Dead code (variantes) ──
    dead_code_catch_following_catch:
      "Código morto: cláusulas catch após 'catch(e)' genérico nunca serão alcançadas",
    dead_code_on_catch_subtype:
      "Código morto: catch de subtipo nunca será executado — já foi capturado acima",
    // ── Diagnostics: Coleções ──
    expected_two_map_type_arguments: "Map literal requer dois argumentos de tipo ou nenhum",
    // ── Documentação e APIs públicas ──
    public_member_api_docs: "Documentação ausente em membro público",
    type_annotate_public_apis: "Adicione anotações de tipo em APIs públicas",
    always_declare_return_types: "Declare o tipo de retorno do método",
    comment_references: "Referência em comentário não encontrada",
    slash_for_doc_comments: "Use /// ao invés de /** */ para doc comments",
    missing_code_block_language_in_doc_comment:
      "Especifique a linguagem no bloco de código do doc comment",
    unintended_html_in_doc_comment: "HTML não intencional no doc comment",
    dangling_library_doc_comments: "Doc comment de library sem diretiva library",
    document_ignores: "Documente o motivo do ignore",
    // ── Construtores e const ──
    prefer_const_constructors: "Prefira construtores const quando possível",
    prefer_const_constructors_in_immutables: "Use construtores const em classes imutáveis",
    prefer_const_declarations: "Prefira declarações const para valores constantes",
    prefer_const_literals_to_create_immutables: "Use const para criar coleções imutáveis",
    unnecessary_const: "Palavra-chave const desnecessária",
    unnecessary_const_in_enum_constructor:
      "Palavra-chave `const` desnecessária em construtor de enum — construtores generativos de enum já são implicitamente const",
    unnecessary_new: "Palavra-chave new desnecessária",
    unnecessary_constructor_name: "Nome de construtor .new desnecessário",
    unnecessary_type_name_in_constructor:
      "Nome do tipo desnecessário no construtor — use `.new()` ou `.named()` ao invés de `TypeName.new()` ou `TypeName.named()` dentro da própria classe",
    sort_constructors_first: "Coloque construtores primeiro na classe",
    sort_unnamed_constructors_first: "Coloque o construtor sem nome primeiro",
    prefer_initializing_formals:
      "Use `this._field` no construtor (private named parameters — Dart 3.12+). Elimine a initializer list redundante e deixe o Dart gerar o nome público automaticamente. Aplique: `dart fix --code=prefer_initializing_formals`",
    use_super_parameters: "Use super parameters ao invés de passar para super manualmente",
    // ── Primary constructors (Dart 3.13+) ──
    use_primary_constructors:
      "Use primary constructor (Dart 3.13+): declare o construtor no cabeçalho da classe (`class Foo(final Tipo campo)`)",
    use_declaring_parameters:
      "Use parâmetro declarante (`final Tipo campo`) no primary constructor em vez de `this.campo` com o campo declarado no corpo",
    unnecessary_primary_constructor_body:
      "Bloco `this` do primary constructor desnecessário — remova (sem initializer list, corpo nem documentação)",
    empty_container_bodies: "Corpo vazio: use `;` em vez de `{}` (ex.: `class Foo(final int x);`)",
    initialize_in_field_declaration:
      "Inicialize o campo na própria declaração, em vez de no construtor",
    primary_constructor_body_without_declaration:
      "Bloco `this` sem primary constructor — declare os parâmetros no cabeçalho da classe (`class Foo(...)`)",
    const_primary_constructor_with_body:
      "Primary constructor `const` não pode ter corpo `{ }` no bloco `this` — mova a lógica ou remova o `const`",
    multiple_primary_constructor_body_declarations:
      "Só pode existir um bloco `this` no primary constructor — junte os dois",
    non_redirecting_generative_constructor_with_primary:
      "Com primary constructor, os outros construtores generativos precisam redirecionar para ele (`: this(...)`) — ou use factory",
    assignment_to_primary_constructor_parameter:
      "Parâmetro do primary constructor não pode ser alterado no initializer list (`x++`, `x = ...`)",
    field_initialized_in_parameter_and_initializer:
      "Campo inicializado duas vezes: no parâmetro e no initializer list — remova uma das duas",
    mixin_class_declares_non_trivial_generative_constructor:
      "`mixin class` não pode ter construtor generativo com parâmetros ou corpo",
    duplicate_constructor: "Construtor duplicado — já existe um construtor com esse nome",
    extraneous_modifier:
      "Modificador não permitido nesta posição (no Dart 3.13, `final`/`var` em parâmetro só vale no primary constructor)",
    // ── Print e logging ──
    avoid_print: "Evite usar print() em código de produção",
    // ── Imports e dependências ──
    directives_ordering: "Ordene as diretivas de import corretamente",
    sort_pub_dependencies: "Ordene dependências do pubspec.yaml alfabeticamente",
    depend_on_referenced_packages: "Dependa apenas de pacotes referenciados",
    always_use_package_imports: "Use package imports ao invés de relativos",
    simple_directive_paths:
      "Simplifique caminhos em diretivas de import/export — remova segmentos redundantes como `./` ou `../` desnecessários. Aplique: `dart fix --code=simple_directive_paths`",
    avoid_relative_lib_imports: "Evite imports relativos para arquivos em lib/",
    prefer_relative_imports: "Use imports relativos dentro do mesmo package",
    implementation_imports: "Evite importar arquivos de src/ de outros packages",
    combinators_ordering: "Ordene show/hide em imports",
    // ── Variáveis e campos ──
    prefer_final_fields: "Prefira campos final para variáveis não modificadas",
    prefer_final_locals: "Prefira variáveis locais final quando não modificadas",
    unnecessary_final: "Não use final para variáveis locais",
    prefer_final_in_for_each: "Use final em loops for-each quando possível",
    prefer_final_parameters: "Use final em parâmetros não modificados",
    avoid_final_parameters: "Não use final em parâmetros",
    prefer_typing_uninitialized_variables: "Adicione tipo em variáveis não inicializadas",
    omit_local_variable_types: "Omita tipos óbvios em variáveis locais",
    omit_obvious_local_variable_types: "Omita tipos óbvios em variáveis locais",
    specify_nonobvious_local_variable_types:
      "Especifique o tipo quando não for óbvio em variáveis locais",
    omit_obvious_property_types: "Omita tipos óbvios em propriedades",
    specify_nonobvious_property_types: "Especifique o tipo quando não for óbvio em propriedades",
    parameter_assignments: "Evite reatribuir parâmetros",
    // ── Null safety ──
    unnecessary_null_in_if_null_operators: "Valor null desnecessário em operador ??",
    unnecessary_null_checks: "Verificações null desnecessárias",
    unnecessary_null_aware_assignments: "Atribuição null-aware desnecessária",
    unnecessary_null_aware_operator_on_extension_on_nullable:
      "Operador null-aware desnecessário em extensão de tipo nullable",
    unnecessary_nullable_for_final_variable_declarations:
      "Tipo nullable desnecessário em variável final",
    avoid_null_checks_in_equality_operators: "Evite verificações null em operadores de igualdade",
    use_if_null_to_convert_nulls_to_bools: "Use ?? para converter nulls em bools",
    prefer_null_aware_operators: "Use operador null-aware (?.) ao invés de verificação null",
    prefer_null_aware_method_calls: "Use operador null-aware em chamadas de método",
    use_null_aware_elements: "Use null-aware em elementos de coleção",
    null_check_on_nullable_type_parameter: "Verificação null em tipo genérico nullable",
    cast_nullable_to_non_nullable: "Use cast seguro de nullable para non-nullable",
    prefer_void_to_null: "Use void ao invés de Null como tipo",
    tighten_type_of_initializing_formals: "Refine o tipo do parâmetro de inicialização",
    // ── Flutter específico ──
    migrate_design_widgets:
      "Importe os widgets de design dos pacotes Material/Cupertino — `package:flutter/material.dart` e `package:flutter/cupertino.dart` estão obsoletos",
    sort_child_properties_last: "Propriedade child deve vir por último",
    use_key_in_widget_constructors: "Use key em construtores de widgets",
    must_be_immutable: "Widget deve ser imutável",
    use_build_context_synchronously: "Não use BuildContext após gaps assíncronos",
    use_colored_box: "Use ColoredBox ao invés de Container com cor",
    use_decorated_box: "Use DecoratedBox ao invés de Container com decoração",
    sized_box_for_whitespace: "Use SizedBox para espaços em branco",
    sized_box_shrink_expand: "Use SizedBox.shrink() ou SizedBox.expand()",
    avoid_unnecessary_containers: "Container desnecessário — use o widget filho diretamente",
    avoid_web_libraries_in_flutter: "Evite bibliotecas web em aplicações Flutter",
    use_full_hex_values_for_flutter_colors: "Use valores hex de 8 dígitos para cores",
    no_logic_in_create_state: "Não coloque lógica em createState()",
    diagnostic_describe_all_properties: "Descreva todas as propriedades no debugFillProperties",
    flutter_style_todos: "Use formato Flutter para TODOs (Flutter fix)",
    // ── Strings ──
    prefer_single_quotes: "Prefira aspas simples para strings",
    prefer_double_quotes: "Prefira aspas duplas para strings",
    unnecessary_brace_in_string_interps: "Chaves desnecessárias na interpolação de strings",
    unnecessary_string_interpolations: "Interpolação de string desnecessária",
    unnecessary_string_escapes: "Escapes desnecessários em strings",
    use_raw_strings: "Use raw strings para evitar escapes",
    use_string_buffers: "Use StringBuffer para compor strings",
    prefer_interpolation_to_compose_strings:
      "Use interpolação ao invés de concatenar strings com +",
    prefer_adjacent_string_concatenation: "Use strings adjacentes ao invés de +",
    missing_whitespace_between_adjacent_strings:
      "Faltando espaço entre strings adjacentes — possível bug",
    no_adjacent_strings_in_list: "Evite strings adjacentes em listas — possível vírgula faltando",
    leading_newlines_in_multiline_strings: "Evite linhas em branco no início de strings multiline",
    // ── Coleções ──
    prefer_is_empty: "Use isEmpty ao invés de length == 0",
    prefer_is_not_empty: "Use isNotEmpty ao invés de length > 0",
    prefer_contains: "Use contains() ao invés de indexOf() != -1",
    prefer_for_elements_to_map_fromIterable: "Prefira for elements ao Map.fromIterable",
    prefer_spread_collections: "Use spread operator ao invés de addAll()",
    unnecessary_to_list_in_spreads: "toList() desnecessário em spreads",
    prefer_collection_literals: "Use literais de coleção ([] ao invés de List())",
    prefer_inlined_adds: "Use spread ao invés de ..add()",
    prefer_if_elements_to_conditional_expressions:
      "Use if dentro de coleções ao invés de operador ternário",
    prefer_iterable_whereType: "Use whereType ao invés de where + is",
    collection_methods_unrelated_type: "Tipo não relacionado em método de coleção",
    // ── Async/await ──
    unawaited_futures: "Futures devem ser aguardados com await ou marcados com unawaited",
    unnecessary_await_in_return: "Await desnecessário no return",
    unnecessary_async: "Função async desnecessária sem await",
    discarded_futures: "Future descartado — use unawaited() ou await",
    avoid_void_async: "Evite funções async void — prefira Future<void>",
    avoid_slow_async_io: "Evite operações de IO assíncronas lentas — use versão síncrona",
    // ── Performance e boas práticas ──
    avoid_function_literals_in_foreach_calls: "Evite funções anônimas em forEach — use for-in",
    prefer_conditional_assignment: "Use operador ??= para atribuição condicional",
    prefer_expression_function_bodies: "Use => para funções com corpo de uma expressão",
    prefer_if_null_operators: "Use operador ?? ao invés de operador ternário com null",
    prefer_is_not_operator: "Use isNot ao invés de !(is)",
    join_return_with_assignment: "Combine atribuição com return",
    cascade_invocations: "Use cascade (..) para chamadas encadeadas no mesmo objeto",
    prefer_foreach: "Use forEach ao invés de for quando não precisar do índice",
    avoid_redundant_argument_values: "Argumento redundante — já é o valor padrão",
    noop_primitive_operations: "Operação primitiva sem efeito",
    unnecessary_statements: "Statement sem efeito — possível bug",
    literal_only_boolean_expressions: "Expressão booleana com apenas literais",
    // ── Controle de fluxo ──
    curly_braces_in_flow_control_structures: "Use chaves em estruturas de controle",
    empty_catches: "Catch vazio — trate ou documente a exceção",
    avoid_catches_without_on_clauses:
      "Evite catch sem cláusula on — especifique o tipo de exceção (ex: on Exception catch(e))",
    avoid_empty_else: "Else vazio — remova ou adicione lógica",
    empty_statements: "Statement vazio detectado",
    empty_constructor_bodies: "Corpo de construtor vazio — use ;",
    no_duplicate_case_values: "Valores duplicados em case",
    exhaustive_cases: "Switch não cobre todos os valores do enum",
    no_default_cases: "Evite default em switch de enum — use cases explícitos",
    control_flow_in_finally: "Evite controle de fluxo em bloco finally",
    throw_in_finally: "Evite throw em bloco finally",
    // ── Nomeação ──
    camel_case_types: "Use CamelCase para tipos",
    camel_case_extensions: "Use CamelCase para extensions",
    file_names: "Use snake_case para nomes de arquivos",
    non_constant_identifier_names: "Use camelCase para identificadores não constantes",
    constant_identifier_names: "Use lowerCamelCase ou SCREAMING_SNAKE_CASE para constantes",
    library_names: "Use snake_case para nomes de bibliotecas",
    library_prefixes: "Use lowercase_with_underscores para prefixos",
    package_names: "Use snake_case para nomes de packages",
    avoid_types_as_parameter_names: "Evite usar tipos como nomes de parâmetros",
    no_leading_underscores_for_local_identifiers: "Não use _ como prefixo em variáveis locais",
    no_leading_underscores_for_library_prefixes: "Não use _ como prefixo em library prefixes",
    // ── Segurança e erros comuns ──
    avoid_dynamic_calls: "Evite chamadas em tipos dynamic",
    avoid_type_to_string: "Evite usar Type.toString()",
    close_sinks: "Feche Sinks quando terminar de usar",
    cancel_subscriptions: "Cancele Subscriptions quando terminar",
    hash_and_equals: "Implemente hashCode quando implementar ==",
    only_throw_errors: "Só lance objetos que implementem Error ou Exception",
    recursive_getters: "Getter recursivo — possível stack overflow",
    use_rethrow_when_possible: "Use rethrow ao invés de throw dentro de catch",
    valid_regexps: "Regex inválida",
    unrelated_type_equality_checks: "Comparação de igualdade entre tipos não relacionados",
    test_types_in_equals: "Verifique o tipo no operador ==",
    no_self_assignments: "Auto-atribuição — variável atribuída a si mesma",
    avoid_catching_errors: "Não capture Error — deixe propagar",
    avoid_returning_this: "Evite retornar this — use cascade",
    // ── Código desnecessário / limpeza ──
    unnecessary_this: "this desnecessário — remova",
    unnecessary_overrides: "Override desnecessário — não adiciona comportamento",
    unnecessary_lambdas: "Lambda desnecessária — use tear-off",
    unnecessary_parenthesis: "Parênteses desnecessários",
    unnecessary_late: "late desnecessário — variável pode ser inicializada diretamente",
    unnecessary_getters_setters: "Getter/setter triviais — use campo público",
    unnecessary_breaks: "break desnecessário em switch",
    unnecessary_library_directive: "Diretiva library desnecessária",
    unnecessary_library_name: "Nome de library desnecessário",
    unnecessary_raw_strings: "Raw string desnecessária — não contém escapes",
    unnecessary_unawaited: "unawaited() desnecessário",
    unnecessary_underscores: "Underscore desnecessário",
    unnecessary_ignore: "ignore desnecessário — regra não é violada",
    unreachable_from_main: "Código inacessível a partir do main",
    // ── Classes e OOP ──
    annotate_overrides: "Adicione @override em membros sobrescritos",
    annotate_redeclares: "Adicione @redeclare em membros redeclarados",
    provide_deprecation_message: "Forneça mensagem no @Deprecated",
    require_trailing_commas: "Adicione vírgula final em parâmetros multi-linha",
    prefer_constructors_over_static_methods:
      "Prefira construtores ao invés de métodos estáticos para criação",
    prefer_mixin: "Use mixin ao invés de classe abstrata para mixins",
    avoid_equals_and_hash_code_on_mutable_classes: "Evite == e hashCode em classes mutáveis",
    avoid_unstable_final_fields:
      "Campo final sobrescrito retorna valores diferentes em chamadas consecutivas — garanta que o getter/field retorne sempre o mesmo valor",
    one_member_abstracts: "Classe abstrata com um membro — considere typedef",
    overridden_fields: "Campo sobrescrito — use getter",
    avoid_setters_without_getters: "Evite setters sem getters correspondentes",
    use_setters_to_change_properties: "Use setters para alterar propriedades",
    use_to_and_as_if_applicable: "Nomeie conversores como toX() ou asX()",
    implicit_reopen: "Classe implicitamente reaberta — adicione modificador",
    avoid_implementing_value_types: "Evite implementar tipos de valor",
    library_private_types_in_public_api: "Tipo privado de library em API pública",
    avoid_field_initializers_in_const_classes: "Evite inicializadores de campo em classes const",
    avoid_classes_with_only_static_members:
      "Evite classes com apenas membros estáticos — use funções top-level",
    use_enums: "Use enum ao invés de classe com constantes",
    // ── Funções e closures ──
    prefer_function_declarations_over_variables:
      "Prefira declarações de função ao invés de variáveis",
    prefer_generic_function_type_aliases: "Use sintaxe moderna para typedefs de função",
    use_function_type_syntax_for_parameters: "Use sintaxe de tipo função para parâmetros",
    avoid_positional_boolean_parameters: "Evite parâmetros booleanos posicionais",
    implicit_call_tearoffs: "Use tear-off implícito ao invés de lambda",
    avoid_private_typedef_functions: "Evite typedef privado — use inline",
    avoid_unused_constructor_parameters: "Parâmetro de construtor não utilizado",
    // ── Tipos e casting ──
    avoid_annotating_with_dynamic: "Evite anotar com dynamic quando não necessário",
    avoid_types_on_closure_parameters: "Evite tipos em parâmetros de closures",
    prefer_asserts_in_initializer_lists: "Prefira asserts na lista de inicialização",
    prefer_asserts_with_message: "Adicione mensagem em asserts",
    avoid_bool_literals_in_conditional_expressions:
      "Evite literais bool em expressões condicionais",
    avoid_double_and_int_checks: "Evite verificações double e int — use num",
    no_literal_bool_comparisons: "Evite comparar com true/false literalmente",
    type_init_formals: "Não especifique tipo em parâmetros de inicialização",
    type_literal_in_constant_pattern: "Use type literal em pattern constante",
    avoid_js_rounded_ints: "Evite inteiros que perdem precisão em JavaScript",
    invalid_case_patterns: "Pattern inválido em case",
    invalid_runtime_check_with_js_interop_types:
      "Verificação de runtime inválida com tipos JS interop",
    no_runtimeType_toString: "Evite runtimeType.toString() — use 'is'",
    avoid_init_to_null: "Evite inicializar com null — já é o padrão",
    avoid_renaming_method_parameters: "Evite renomear parâmetros de método ao sobrescrever",
    avoid_return_types_on_setters: "Não especifique tipo de retorno em setters",
    avoid_returning_null_for_void: "Evite retornar null para void",
    avoid_shadowing_type_parameters: "Evite sombrear parâmetros de tipo",
    avoid_single_cascade_in_expression_statements: "Evite cascade único em expression statements",
    avoid_escaping_inner_quotes: "Evite escapar aspas internas — troque o tipo de aspas",
    await_only_futures: "Só use await com Futures",
    null_closures: "Não passe null onde uma função é esperada",
    void_checks: "Verificação de void — possível uso incorreto",
    no_wildcard_variable_uses: "Não use variáveis wildcard (_) como valores",
    // ── Pub e configuração ──
    secure_pubspec_urls: "Use URLs https no pubspec.yaml",
    package_prefixed_library_names: "Use nome do package como prefixo em libraries",
    deprecated_consistency: "Mantenha consistência em anotações @Deprecated",
    do_not_use_environment: "Evite usar variáveis de ambiente — use fromEnvironment",
    use_string_in_part_of_directives: "Use string URI em diretivas part of",
    library_annotations: "Coloque anotações antes da diretiva library",
    conditional_uri_does_not_exist: "URI condicional não existe",
    // ── Diversos ──
    eol_at_end_of_file: "Adicione linha em branco no final do arquivo",
    lines_longer_than_80_chars: "Linha com mais de 80 caracteres",
    prefer_int_literals: "Use literais int quando possível",
    use_is_even_rather_than_modulo: "Use isEven/isOdd ao invés de % 2",
    use_late_for_private_fields_and_variables:
      "Use late para campos e variáveis privados inicializados tardiamente",
    use_named_constants: "Use constantes nomeadas ao invés de valores literais",
    use_test_throws_matchers: "Use throwsA matcher em testes",
    use_truncating_division: "Use ~/ para divisão truncada",
    matching_super_parameters: "Nomeie parâmetros super com o mesmo nome do pai",
    strict_top_level_inference: "Especifique tipos em declarações top-level",
    switch_on_type: "Considere switch em tipo ao invés de if-else com 'is'",
    simplify_variable_pattern: "Simplifique o pattern da variável",
    unsafe_variance: "Variância insegura em tipo genérico",
    var_with_no_type_annotation: "Variável com var sem anotação de tipo",
    avoid_multiple_declarations_per_line: "Evite múltiplas declarações na mesma linha",
    always_put_control_body_on_new_line: "Coloque o corpo de controle em nova linha",
    always_put_required_named_parameters_first: "Coloque parâmetros nomeados obrigatórios primeiro",
    always_specify_types: "Especifique todos os tipos explicitamente",
    remove_deprecations_in_breaking_versions:
      "Remova membros depreciados em versões com breaking changes",
    avoid_futureor_void: "Evite FutureOr<void> — use Future<void>",
    future_sync_value: "Para valores síncronos, `Future.syncValue` é mais eficiente",
    no_runtimetype_tostring: "Evite chamar `toString()` em `runtimeType`",
    prefer_for_elements_to_map_fromiterable:
      "Prefira elementos `for` para montar maps a partir de iterables",
    prefer_iterable_wheretype: "Prefira `whereType` para filtrar um iterable pelo tipo",
    unnecessary_this_alias: "Use `this` direto em vez de guardá-lo numa variável local",
  };
  const translated = translations[ruleName];
  if (translated) return translated;
  // diagnósticos do analyzer: a frase em pt-BR com os nomes que a mensagem original cita. A frase
  // com mais texto fixo primeiro: `with {1}.` também casaria com `with {1}, which is included...`
  const fixedText = (original) => original.replace(/\{\d+\}/g, "").length;
  const pairs = [...(analyzer_diagnostics_1.DIAGNOSTIC_TRANSLATIONS[ruleName] ?? [])].sort(
    (a, b) => fixedText(b[1]) - fixedText(a[1])
  );
  for (const [translation, original] of pairs) {
    const filled = fillTranslation(message, translation, original);
    if (filled !== null) return filled;
  }
  untranslated.add(ruleName);
  return `Mensagem do analyzer, ainda sem tradução: ${message}`;
}
/** Palavras que o analyzer escreve sem aspas para dizer o tipo do membro (`The {0} '{1}'`). */
const KIND_WORDS = {
  class: "classe",
  constructor: "construtor",
  enum: "enum",
  extension: "extension",
  "extension type": "extension type",
  field: "campo",
  function: "função",
  getter: "getter",
  method: "método",
  mixin: "mixin",
  operator: "operador",
  parameter: "parâmetro",
  setter: "setter",
  "type alias": "type alias",
  "type parameter": "parâmetro de tipo",
  variable: "variável",
};
/**
 * A frase em pt-BR com os valores da mensagem do analyzer (`{0}`, `{1}`...), lidos comparando a
 * mensagem com a frase original. `null` quando a frase original não bate com a mensagem (outro
 * caso do mesmo código, ou texto de outra versão do analyzer). O `flutter analyze` tira o ponto
 * final da mensagem, então a comparação ignora o ponto final.
 */
function fillTranslation(message, translation, original) {
  const withoutPeriod = (text) => text.trim().replace(/\.$/, "");
  const seen = [];
  const quoted = new Set();
  const parts = withoutPeriod(original).split(/(\{\d+\})/);
  const pattern = parts
    .map((part, i) => {
      const index = /^\{(\d+)\}$/.exec(part)?.[1];
      if (index === undefined) return part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      if (parts[i - 1]?.endsWith("'") && parts[i + 1]?.startsWith("'")) quoted.add(index);
      if (seen.includes(index)) return `\\k<p${index}>`;
      seen.push(index);
      return `(?<p${index}>.*?)`;
    })
    .join("");
  const match = new RegExp(`^${pattern}$`, "s").exec(withoutPeriod(message));
  if (match === null) return null;
  return translation.replace(/\{(\d+)\}/g, (placeholder, index) => {
    const value = match.groups?.[`p${index}`];
    if (value === undefined) return placeholder;
    if (quoted.has(index)) return value;
    // sem aspas: o tipo do membro (`method`) ou uma lista (`'A' and 'B'`)
    return KIND_WORDS[value] ?? value.replace(/,? and /g, " e ");
  });
}
function getDocumentationLink(ruleName) {
  const diagnosticMessages = new Set([
    "unused_local_variable",
    "dead_code",
    "dead_code_catch_following_catch",
    "dead_code_on_catch_subtype",
    "dead_null_aware_expression",
    "unreachable_code",
    "unused_import",
    "unused_element",
    "unused_field",
    "unused_catch_clause",
    "unused_catch_stack",
    "unused_result",
    "unused_shown_name",
    "missing_return",
    "invalid_assignment",
    "argument_type_not_assignable",
    "return_of_invalid_type",
    "undefined_class",
    "undefined_identifier",
    "undefined_method",
    "undefined_getter",
    "undefined_setter",
    "non_bool_condition",
    "deprecated_member_use",
    "override_on_non_overriding_member",
    "missing_override_of_must_be_overridden",
    "must_be_immutable",
    "body_might_complete_normally",
    "body_might_complete_normally_nullable",
    "not_initialized_non_nullable_variable",
    "missing_default_value_for_parameter",
    "unchecked_use_of_nullable_value",
    "missing_required_argument",
    "extra_positional_arguments",
    "not_enough_positional_arguments",
    "invalid_override",
    "non_abstract_class_inherits_abstract_member",
    "must_call_super",
    "invalid_use_of_protected_member",
    "invalid_use_of_visible_for_testing_member",
    "const_with_non_const",
    "const_initialized_with_non_constant_value",
    "const_constructor_with_non_final_field",
    "non_constant_list_element",
    "non_constant_map_key",
    "non_constant_map_value",
    "assignment_to_final",
    "assignment_to_final_local",
    "final_not_initialized",
    "final_not_initialized_constructor",
    "unnecessary_cast",
    "unnecessary_type_check",
    "use_of_void_result",
    "not_a_type",
    "non_type_as_type_argument",
    "wrong_number_of_type_arguments",
    "type_argument_not_matching_bounds",
    "could_not_infer",
    "inference_failure_on_function_invocation",
    "uri_does_not_exist",
    "ambiguous_import",
    "duplicate_definition",
    "creation_with_non_type",
    "implements_non_class",
    "extends_non_class",
    "mixin_of_non_class",
    "subtype_of_sealed_class",
    "implicit_this_reference_in_initializer",
    "initializing_formal_for_non_existent_field",
    "field_initializer_not_assignable",
    "invalid_annotation_target",
    "expected_two_map_type_arguments",
    "unnecessary_import",
    "unused_element_parameter",
    "deprecated_lint",
    "duplicate_constructor",
    "field_initialized_in_parameter_and_initializer",
    "mixin_class_declares_non_trivial_generative_constructor",
    // primary constructors (Dart 3.13)
    "primary_constructor_body_without_declaration",
    "multiple_primary_constructor_body_declarations",
    "non_redirecting_generative_constructor_with_primary",
  ]);
  // Sem página oficial (verificado em dart.dev): mostra só o nome da regra
  const undocumented = new Set([
    "use_primary_constructors", // lint em teste no Dart 3.13, sem documentação pública
    "const_primary_constructor_with_body",
    "assignment_to_primary_constructor_parameter",
    "extraneous_modifier",
  ]);
  if (undocumented.has(ruleName)) {
    return null;
  }
  if (
    diagnosticMessages.has(ruleName) ||
    analyzer_diagnostics_1.DOCUMENTED_DIAGNOSTICS.has(ruleName)
  ) {
    return `https://dart.dev/tools/diagnostics/${ruleName}`;
  }
  // diagnóstico sem página na documentação: o comentário mostra só o código
  if (analyzer_diagnostics_1.UNDOCUMENTED_DIAGNOSTICS.has(ruleName)) {
    return null;
  }
  return `https://dart.dev/tools/linter-rules/${ruleName}`;
}
