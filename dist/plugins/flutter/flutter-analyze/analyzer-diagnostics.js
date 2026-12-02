"use strict";
/**
 * Diagnósticos do analyzer do Dart para o flutter-analyze.
 *
 * GERADO por tools/analyzer-translations/sync.cjs a partir do messages.yaml dos pacotes
 * analyzer 9.0.0, 10.0.1, 10.1.0, 10.2.0, 13.3.0, 14.1.0, 14.3.0 e _fe_analyzer_shared 89.0.0, 91.0.0, 92.0.0, 93.0.0, 95.0.0, 96.0.0, 103.0.0, 105.0.0, 107.0.0
 * (Dart SDK, licença BSD-3-Clause) e de tools/analyzer-translations/diagnostics.pt-BR.json.
 * Não edite à mão: mude o JSON e rode o script.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.DIAGNOSTIC_TRANSLATIONS =
  exports.UNDOCUMENTED_DIAGNOSTICS =
  exports.DOCUMENTED_DIAGNOSTICS =
    void 0;
/** Diagnósticos com página em dart.dev/tools/diagnostics. */
exports.DOCUMENTED_DIAGNOSTICS = new Set([
  "abi_specific_integer_invalid",
  "abi_specific_integer_mapping_extra",
  "abi_specific_integer_mapping_missing",
  "abi_specific_integer_mapping_unsupported",
  "abstract_field_initializer",
  "abstract_sealed_class",
  "abstract_super_member_reference",
  "address_position",
  "address_receiver",
  "ambiguous_export",
  "ambiguous_extension_member_access",
  "ambiguous_import",
  "ambiguous_set_or_map_literal_both",
  "ambiguous_set_or_map_literal_either",
  "analysis_option_deprecated",
  "annotation_on_pointer_field",
  "argument_must_be_a_constant",
  "argument_must_be_native",
  "argument_type_not_assignable",
  "argument_type_not_assignable_to_error_handler",
  "assert_in_redirecting_constructor",
  "asset_directory_does_not_exist",
  "asset_does_not_exist",
  "asset_field_not_list",
  "asset_missing_path",
  "asset_not_string",
  "asset_not_string_or_map",
  "asset_path_not_string",
  "assignment_of_do_not_store",
  "assignment_to_const",
  "assignment_to_final",
  "assignment_to_final_local",
  "assignment_to_final_no_setter",
  "assignment_to_function",
  "assignment_to_method",
  "assignment_to_type",
  "async_for_in_wrong_context",
  "await_in_late_local_variable_initializer",
  "await_of_incompatible_type",
  "body_might_complete_normally",
  "body_might_complete_normally_catch_error",
  "body_might_complete_normally_nullable",
  "break_label_on_switch_member",
  "built_in_identifier_as_type",
  "built_in_identifier_in_declaration",
  "case_block_not_terminated",
  "case_expression_type_implements_equals",
  "case_expression_type_is_not_switch_expression_subtype",
  "cast_from_null_always_fails",
  "cast_from_nullable_always_fails",
  "cast_to_non_type",
  "class_used_as_mixin",
  "class_used_as_mixin_declares_generative_constructor",
  "collection_element_from_deferred_library",
  "compound_implements_finalizable",
  "concrete_class_has_enum_superinterface",
  "concrete_class_with_abstract_member",
  "conflicting_constructor_and_static_member",
  "conflicting_generic_interfaces",
  "conflicting_type_variable_and_container",
  "conflicting_type_variable_and_member",
  "const_constructor_param_type_mismatch",
  "const_constructor_with_field_initialized_by_non_const",
  "const_constructor_with_non_const_super",
  "const_constructor_with_non_final_field",
  "const_deferred_class",
  "const_initialized_with_non_constant_value",
  "const_initialized_with_non_constant_value_from_deferred_library",
  "const_instance_field",
  "const_map_key_not_primitive_equality",
  "const_not_initialized",
  "const_set_element_not_primitive_equality",
  "const_spread_expected_list_or_set",
  "const_spread_expected_map",
  "const_with_non_const",
  "const_with_non_constant_argument",
  "const_with_type_parameters",
  "constant_pattern_never_matches_value_type",
  "constant_pattern_with_non_constant_expression",
  "continue_label_invalid",
  "creation_of_struct_or_union",
  "creation_with_non_type",
  "dead_code",
  "dead_code_catch_following_catch",
  "dead_code_on_catch_subtype",
  "dead_null_aware_expression",
  "default_list_constructor",
  "default_value_in_function_type",
  "default_value_in_redirecting_factory_constructor",
  "default_value_on_required_parameter",
  "deferred_import_of_extension",
  "definitely_unassigned_late_local_variable",
  "dependencies_field_not_map",
  "deprecated_colon_for_default_value",
  "deprecated_export_use",
  "deprecated_extend",
  "deprecated_factory_method",
  "deprecated_field",
  "deprecated_implement",
  "deprecated_instantiate",
  "deprecated_lint",
  "deprecated_member_use",
  "deprecated_mixin",
  "deprecated_new_in_comment_reference",
  "deprecated_optional",
  "deprecated_subclass",
  "deprecated_subtype_of_function",
  "disallowed_type_instantiation_expression",
  "division_optimization",
  "doc_import_cannot_be_deferred",
  "doc_import_cannot_have_combinators",
  "doc_import_cannot_have_configurations",
  "doc_import_cannot_have_prefix",
  "dot_shorthand_missing_context",
  "dot_shorthand_undefined_member",
  "duplicate_constructor",
  "duplicate_definition",
  "duplicate_export",
  "duplicate_field_formal_parameter",
  "duplicate_field_name",
  "duplicate_hidden_name",
  "duplicate_ignore",
  "duplicate_import",
  "duplicate_named_argument",
  "duplicate_part",
  "duplicate_pattern_assignment_variable",
  "duplicate_pattern_field",
  "duplicate_rest_element_in_pattern",
  "duplicate_rule",
  "duplicate_shown_name",
  "duplicate_variable_pattern",
  "empty_map_pattern",
  "empty_record_literal_with_comma",
  "empty_record_type_named_fields_list",
  "empty_record_type_with_comma",
  "empty_struct",
  "enum_constant_same_name_as_enclosing",
  "enum_constant_with_non_const_constructor",
  "enum_mixin_with_instance_variable",
  "enum_with_abstract_member",
  "enum_with_name_values",
  "equal_elements_in_const_set",
  "equal_elements_in_set",
  "equal_keys_in_const_map",
  "equal_keys_in_map",
  "equal_keys_in_map_pattern",
  "expected_one_list_pattern_type_arguments",
  "expected_one_list_type_arguments",
  "expected_one_set_type_arguments",
  "expected_two_map_pattern_type_arguments",
  "expected_two_map_type_arguments",
  "export_internal_library",
  "export_legacy_symbol",
  "export_of_non_library",
  "expression_in_map",
  "extends_non_class",
  "extension_as_expression",
  "extension_conflicting_static_and_instance",
  "extension_declares_abstract_member",
  "extension_declares_constructor",
  "extension_declares_instance_field",
  "extension_declares_member_of_object",
  "extension_override_access_to_static_member",
  "extension_override_argument_not_assignable",
  "extension_override_with_cascade",
  "extension_override_without_access",
  "extension_type_constructor_with_super_formal_parameter",
  "extension_type_constructor_with_super_invocation",
  "extension_type_declares_instance_field",
  "extension_type_declares_member_of_object",
  "extension_type_implements_disallowed_type",
  "extension_type_implements_itself",
  "extension_type_implements_not_supertype",
  "extension_type_implements_representation_not_supertype",
  "extension_type_inherited_member_conflict",
  "extension_type_representation_depends_on_itself",
  "extension_type_representation_type_bottom",
  "extension_type_with_abstract_member",
  "external_with_initializer",
  "extra_annotation_on_struct_field",
  "extra_positional_arguments",
  "extra_positional_arguments_could_be_named",
  "extra_size_annotation_carray",
  "ffi_native_invalid_duplicate_default_asset",
  "ffi_native_invalid_multiple_annotations",
  "ffi_native_must_be_external",
  "ffi_native_only_classes_extending_nativefieldwrapperclass1_can_be_pointer",
  "ffi_native_unexpected_number_of_parameters",
  "ffi_native_unexpected_number_of_parameters_with_receiver",
  "field_in_struct_with_initializer",
  "field_initialized_by_multiple_initializers",
  "field_initialized_in_initializer_and_declaration",
  "field_initialized_in_parameter_and_initializer",
  "field_initializer_factory_constructor",
  "field_initializer_in_struct",
  "field_initializer_not_assignable",
  "field_initializer_outside_constructor",
  "field_initializer_redirecting_constructor",
  "field_initializing_formal_not_assignable",
  "field_must_be_external_in_struct",
  "final_initialized_in_declaration_and_constructor",
  "final_not_initialized",
  "final_not_initialized_constructor",
  "flutter_field_not_map",
  "for_in_of_invalid_element_type",
  "for_in_of_invalid_type",
  "for_in_with_const_variable",
  "generic_method_type_instantiation_on_dynamic",
  "generic_struct_subclass",
  "getter_not_subtype_setter_types",
  "illegal_async_generator_return_type",
  "illegal_async_return_type",
  "illegal_concrete_enum_member",
  "illegal_enum_values",
  "illegal_sync_generator_return_type",
  "implements_non_class",
  "implements_repeated",
  "implements_super_class",
  "implicit_super_initializer_missing_arguments",
  "implicit_this_reference_in_initializer",
  "import_deferred_library_with_load_function",
  "import_internal_library",
  "import_of_legacy_library_into_null_safe",
  "import_of_non_library",
  "include_file_not_found",
  "included_file_parse_error",
  "included_file_warning",
  "incompatible_lint",
  "inconsistent_inheritance",
  "inconsistent_language_version_override",
  "inconsistent_pattern_variable_logical_or",
  "inference_failure_on_collection_literal",
  "inference_failure_on_function_invocation",
  "inference_failure_on_function_return_type",
  "inference_failure_on_generic_invocation",
  "inference_failure_on_instance_creation",
  "inference_failure_on_uninitialized_variable",
  "inference_failure_on_untyped_parameter",
  "initializer_for_non_existent_field",
  "initializer_for_static_field",
  "initializing_formal_for_non_existent_field",
  "instance_access_to_static_member",
  "instance_member_access_from_factory",
  "instance_member_access_from_static",
  "instantiate_abstract_class",
  "instantiate_enum",
  "instantiate_type_alias_expands_to_type_parameter",
  "integer_literal_imprecise_as_double",
  "integer_literal_out_of_range",
  "invalid_annotation",
  "invalid_annotation_constant_value_from_deferred_library",
  "invalid_annotation_from_deferred_library",
  "invalid_annotation_target",
  "invalid_assignment",
  "invalid_await_not_required_annotation",
  "invalid_dependency",
  "invalid_deprecated_extend_annotation",
  "invalid_deprecated_implement_annotation",
  "invalid_deprecated_instantiate_annotation",
  "invalid_deprecated_mixin_annotation",
  "invalid_deprecated_optional_annotation",
  "invalid_deprecated_subclass_annotation",
  "invalid_exception_value",
  "invalid_export_of_internal_element",
  "invalid_export_of_internal_element_indirectly",
  "invalid_extension_argument_count",
  "invalid_factory_method_decl",
  "invalid_factory_method_impl",
  "invalid_factory_name_not_a_class",
  "invalid_field_name",
  "invalid_field_type_in_struct",
  "invalid_implementation_override",
  "invalid_inline_function_type",
  "invalid_internal_annotation",
  "invalid_language_version_override",
  "invalid_literal_annotation",
  "invalid_modifier_on_constructor",
  "invalid_modifier_on_setter",
  "invalid_non_virtual_annotation",
  "invalid_null_aware_operator",
  "invalid_option",
  "invalid_override",
  "invalid_override_of_non_virtual_member",
  "invalid_pattern_variable_in_shared_case_scope",
  "invalid_platforms_field",
  "invalid_reference_to_generative_enum_constructor",
  "invalid_reference_to_this",
  "invalid_reopen_annotation",
  "invalid_return_type_for_catch_error",
  "invalid_return_type_for_then",
  "invalid_sealed_annotation",
  "invalid_section_format",
  "invalid_super_formal_parameter_location",
  "invalid_type_argument_in_const_literal",
  "invalid_uri",
  "invalid_use_of_covariant_in_extension",
  "invalid_use_of_do_not_submit_member",
  "invalid_use_of_internal_member",
  "invalid_use_of_null_value",
  "invalid_use_of_protected_member",
  "invalid_use_of_type_outside_library",
  "invalid_use_of_visible_for_overriding_member",
  "invalid_use_of_visible_for_testing_member",
  "invalid_visibility_annotation",
  "invalid_visible_for_overriding_annotation",
  "invalid_visible_outside_template_annotation",
  "invalid_widget_preview_application",
  "invalid_widget_preview_private_argument",
  "invocation_of_extension_without_call",
  "invocation_of_non_function",
  "invocation_of_non_function_expression",
  "label_in_outer_scope",
  "label_undefined",
  "late_final_field_with_const_constructor",
  "late_final_local_already_assigned",
  "leaf_call_must_not_return_handle",
  "leaf_call_must_not_take_handle",
  "list_element_type_not_assignable",
  "main_first_positional_parameter_type",
  "main_has_required_named_parameters",
  "main_has_too_many_required_positional_parameters",
  "main_is_not_function",
  "map_entry_not_in_map",
  "map_key_type_not_assignable",
  "map_value_type_not_assignable",
  "mismatched_annotation_on_struct_field",
  "missing_annotation_on_struct_field",
  "missing_dart_library",
  "missing_default_value_for_parameter",
  "missing_dependency",
  "missing_enum_constant_in_switch",
  "missing_exception_value",
  "missing_field_type_in_struct",
  "missing_name",
  "missing_named_pattern_field_name",
  "missing_override_of_must_be_overridden",
  "missing_required_argument",
  "missing_required_param",
  "missing_return",
  "missing_size_annotation_carray",
  "missing_variable_pattern",
  "mixin_application_concrete_super_invoked_member_type",
  "mixin_application_no_concrete_super_invoked_member",
  "mixin_application_not_implemented_interface",
  "mixin_class_declaration_extends_not_object",
  "mixin_class_declaration_with_clause",
  "mixin_class_declares_constructor",
  "mixin_class_declares_non_trivial_generative_constructor",
  "mixin_inherits_from_not_object",
  "mixin_instantiate",
  "mixin_modifier_mixin_application_class_with_multiple_mixins",
  "mixin_of_non_class",
  "mixin_on_sealed_class",
  "mixin_super_class_constraint_deferred_class",
  "mixin_super_class_constraint_non_interface",
  "multiple_combinators",
  "multiple_redirecting_constructor_invocations",
  "multiple_super_initializers",
  "must_be_a_native_function_type",
  "must_be_a_subtype",
  "must_be_immutable",
  "must_call_super",
  "must_return_void",
  "name_not_string",
  "native_field_invalid_type",
  "native_field_missing_type",
  "native_field_not_static",
  "native_function_missing_type",
  "negative_variable_dimension",
  "new_with_undefined_constructor_default",
  "no_annotation_constructor_arguments",
  "no_combined_super_signature",
  "no_generative_constructors_in_superclass",
  "non_abstract_class_inherits_abstract_member",
  "non_bool_condition",
  "non_bool_expression",
  "non_bool_negation_expression",
  "non_bool_operand",
  "non_const_argument_for_const_parameter",
  "non_const_call_to_literal_constructor",
  "non_const_generative_enum_constructor",
  "non_constant_annotation_constructor",
  "non_constant_case_expression",
  "non_constant_case_expression_from_deferred_library",
  "non_constant_default_value",
  "non_constant_default_value_from_deferred_library",
  "non_constant_list_element",
  "non_constant_map_element",
  "non_constant_map_key",
  "non_constant_map_pattern_key",
  "non_constant_map_value",
  "non_constant_relational_pattern_expression",
  "non_constant_set_element",
  "non_constant_type_argument",
  "non_covariant_type_parameter_position_in_representation_type",
  "non_exhaustive_switch_expression",
  "non_exhaustive_switch_statement",
  "non_final_field_in_enum",
  "non_generative_constructor",
  "non_generative_implicit_constructor",
  "non_native_function_type_argument_to_pointer",
  "non_nullable_equals_parameter",
  "non_positive_array_dimension",
  "non_sized_type_argument",
  "non_sync_factory",
  "non_type_as_type_argument",
  "non_type_in_catch_clause",
  "non_void_return_for_operator",
  "non_void_return_for_setter",
  "not_a_type",
  "not_assigned_potentially_non_nullable_local_variable",
  "not_binary_operator",
  "not_enough_positional_arguments",
  "not_initialized_non_nullable_instance_field",
  "not_initialized_non_nullable_variable",
  "not_iterable_spread",
  "not_map_spread",
  "null_argument_to_non_null_type",
  "null_check_always_fails",
  "nullable_type_in_catch_clause",
  "nullable_type_in_extends_clause",
  "nullable_type_in_implements_clause",
  "nullable_type_in_on_clause",
  "nullable_type_in_with_clause",
  "obsolete_colon_for_default_value",
  "on_repeated",
  "optional_parameter_in_operator",
  "override_on_non_overriding_member",
  "packed_annotation",
  "packed_annotation_alignment",
  "parse_error",
  "part_of_different_library",
  "part_of_non_part",
  "part_of_unnamed_library",
  "path_does_not_exist",
  "path_not_posix",
  "path_pubspec_does_not_exist",
  "pattern_assignment_not_local_variable",
  "pattern_constant_from_deferred_library",
  "pattern_never_matches_value_type",
  "pattern_type_mismatch_in_irrefutable_context",
  "pattern_variable_assignment_inside_guard",
  "platform_value_disallowed",
  "plugins_in_inner_options",
  "positional_field_in_object_pattern",
  "positional_super_formal_parameter_with_positional_argument",
  "prefix_collides_with_top_level_member",
  "prefix_identifier_not_followed_by_dot",
  "prefix_shadowed_by_local_declaration",
  "primary_constructor_cannot_redirect",
  "private_collision_in_mixin_application",
  "private_named_non_field_parameter",
  "private_named_parameter_duplicate_public_name",
  "private_named_parameter_without_public_name",
  "private_optional_parameter",
  "private_setter",
  "read_potentially_unassigned_final",
  "record_literal_one_positional_no_trailing_comma",
  "record_type_one_positional_no_trailing_comma",
  "recursive_compile_time_constant",
  "recursive_constructor_redirect",
  "recursive_include_file",
  "recursive_interface_inheritance",
  "redeclare_on_non_redeclaring_member",
  "redirect_generative_to_missing_constructor",
  "redirect_generative_to_non_generative_constructor",
  "redirect_to_abstract_class_constructor",
  "redirect_to_invalid_function_type",
  "redirect_to_invalid_return_type",
  "redirect_to_missing_constructor",
  "redirect_to_non_class",
  "redirect_to_non_const_constructor",
  "redirect_to_type_alias_expands_to_type_parameter",
  "referenced_before_declaration",
  "refutable_pattern_in_irrefutable_context",
  "relational_pattern_operand_type_not_assignable",
  "relational_pattern_operator_return_type_not_assignable_to_bool",
  "removed_lint",
  "removed_lint_use",
  "rest_element_in_map_pattern",
  "rethrow_outside_catch",
  "return_in_generative_constructor",
  "return_in_generator",
  "return_of_do_not_store",
  "return_of_invalid_type",
  "return_of_invalid_type_from_closure",
  "return_without_value",
  "sdk_version_as_expression_in_const_context",
  "sdk_version_async_exported_from_core",
  "sdk_version_bool_operator_in_const_context",
  "sdk_version_constructor_tearoffs",
  "sdk_version_eq_eq_operator_in_const_context",
  "sdk_version_extension_methods",
  "sdk_version_gt_gt_gt_operator",
  "sdk_version_is_expression_in_const_context",
  "sdk_version_never",
  "sdk_version_set_literal",
  "sdk_version_ui_as_code",
  "sdk_version_ui_as_code_in_const_context",
  "set_element_type_not_assignable",
  "shared_deferred_prefix",
  "size_annotation_dimensions",
  "static_access_to_instance_member",
  "subtype_of_base_or_final_is_not_base_final_or_sealed",
  "subtype_of_deferred_class",
  "subtype_of_disallowed_type",
  "subtype_of_ffi_class",
  "subtype_of_sealed_class",
  "subtype_of_struct_class",
  "super_formal_parameter_type_is_not_subtype_of_associated",
  "super_formal_parameter_without_associated_named",
  "super_formal_parameter_without_associated_positional",
  "super_in_enum_constructor",
  "super_in_extension",
  "super_in_extension_type",
  "super_in_invalid_context",
  "super_in_redirecting_constructor",
  "super_invocation_not_last",
  "supertype_expands_to_type_parameter",
  "switch_case_completes_normally",
  "switch_expression_not_assignable",
  "tearoff_of_generative_constructor_of_abstract_class",
  "text_direction_code_point_in_comment",
  "text_direction_code_point_in_literal",
  "throw_of_invalid_type",
  "top_level_cycle",
  "type_alias_cannot_reference_itself",
  "type_annotation_deferred_class",
  "type_argument_not_matching_bounds",
  "type_check_with_null",
  "type_parameter_referenced_by_static",
  "type_parameter_supertype_of_its_bound",
  "type_test_with_non_type",
  "type_test_with_undefined_name",
  "unawaited_return_in_try_block",
  "unchecked_use_of_nullable_value",
  "undefined_annotation",
  "undefined_class",
  "undefined_constructor_in_initializer",
  "undefined_enum_constant",
  "undefined_enum_constructor",
  "undefined_extension_getter",
  "undefined_extension_method",
  "undefined_extension_operator",
  "undefined_extension_setter",
  "undefined_function",
  "undefined_getter",
  "undefined_hidden_name",
  "undefined_identifier",
  "undefined_identifier_await",
  "undefined_lint",
  "undefined_method",
  "undefined_named_parameter",
  "undefined_operator",
  "undefined_prefixed_name",
  "undefined_referenced_parameter",
  "undefined_setter",
  "undefined_shown_name",
  "undefined_super_member",
  "unknown_platform",
  "unnecessary_cast",
  "unnecessary_cast_pattern",
  "unnecessary_dev_dependency",
  "unnecessary_import",
  "unnecessary_nan_comparison",
  "unnecessary_no_such_method",
  "unnecessary_non_null_assertion",
  "unnecessary_null_assert_pattern",
  "unnecessary_null_check_pattern",
  "unnecessary_null_comparison",
  "unnecessary_question_mark",
  "unnecessary_set_literal",
  "unnecessary_type_check",
  "unnecessary_wildcard_pattern",
  "unqualified_reference_to_non_local_static_member",
  "unqualified_reference_to_static_member_of_extended_type",
  "unreachable_switch_case",
  "unreachable_switch_default",
  "unrecognized_error_code",
  "unsupported_option",
  "unsupported_value",
  "unused_catch_clause",
  "unused_catch_stack",
  "unused_element",
  "unused_element_parameter",
  "unused_field",
  "unused_field_from_primary_constructor",
  "unused_import",
  "unused_label",
  "unused_local_variable",
  "unused_result",
  "unused_shown_name",
  "uri_does_not_exist",
  "uri_does_not_exist_in_doc_import",
  "uri_has_not_been_generated",
  "uri_with_interpolation",
  "use_of_native_extension",
  "use_of_void_result",
  "values_declaration_in_enum",
  "variable_length_array_not_last",
  "variable_pattern_keyword_in_declaration_context",
  "variable_type_mismatch",
  "workspace_field_not_list",
  "workspace_value_not_string",
  "workspace_value_not_subdirectory",
  "wrong_number_of_parameters_for_operator",
  "wrong_number_of_parameters_for_setter",
  "wrong_number_of_type_arguments",
  "wrong_number_of_type_arguments_constructor",
  "wrong_number_of_type_arguments_element",
  "wrong_number_of_type_arguments_enum",
  "wrong_number_of_type_arguments_extension",
  "wrong_number_of_type_arguments_method",
  "yield_in_non_generator",
  "yield_of_invalid_type",
]);
/** Diagnósticos sem página na documentação (o comentário mostra só o código). */
exports.UNDOCUMENTED_DIAGNOSTICS = new Set([
  "abstract_class_member",
  "abstract_external_field",
  "abstract_final_base_class",
  "abstract_final_interface_class",
  "abstract_late_field",
  "abstract_static_field",
  "abstract_static_method",
  "analysis_options_deprecated_plugins",
  "annotation_on_type_argument",
  "annotation_space_before_parenthesis",
  "annotation_with_type_arguments",
  "annotation_with_type_arguments_uninstantiated",
  "anonymous_method_wrong_parameter_list",
  "anonymous_method_wrong_parameter_type",
  "assignment_to_primary_constructor_parameter",
  "async_keyword_used_as_identifier",
  "augmentation_extends_clause_already_present",
  "augmentation_formal_parameter_modifier_extra",
  "augmentation_formal_parameter_modifier_missing",
  "augmentation_formal_parameter_type_mismatch",
  "augmentation_modifier_extra",
  "augmentation_modifier_missing",
  "augmentation_named_formal_parameter_extra",
  "augmentation_named_formal_parameter_missing",
  "augmentation_of_different_declaration_kind",
  "augmentation_of_mixin_application_class",
  "augmentation_optional_positional_formal_parameter_count",
  "augmentation_positional_formal_parameter_name",
  "augmentation_required_positional_formal_parameter_count",
  "augmentation_return_type_mismatch",
  "augmentation_type_parameter_bound",
  "augmentation_type_parameter_count",
  "augmentation_type_parameter_name",
  "augmentation_variable_different_getter_setter_types",
  "augmentation_without_declaration",
  "augmented_expression_is_not_setter",
  "augmented_expression_is_setter",
  "augmented_expression_not_operator",
  "augments_constant_variable",
  "await_in_wrong_context",
  "base_enum",
  "binary_operator_written_out",
  "break_outside_of_loop",
  "camera_permissions_incompatible",
  "catch_syntax",
  "catch_syntax_extra_parameters",
  "class_in_class",
  "class_instantiation_access_to_member",
  "colon_in_place_of_in",
  "conflicting_field_and_method",
  "conflicting_inherited_method_and_setter",
  "conflicting_key",
  "conflicting_method_and_field",
  "conflicting_modifiers",
  "conflicting_static_and_instance",
  "const_and_final",
  "const_class",
  "const_constructor_field_type_mismatch",
  "const_constructor_throws_exception",
  "const_constructor_with_body",
  "const_constructor_with_mixin_with_field",
  "const_eval_assertion_failure",
  "const_eval_assertion_failure_with_message",
  "const_eval_extension_method",
  "const_eval_extension_type_method",
  "const_eval_for_element",
  "const_eval_method_invocation",
  "const_eval_primitive_equality",
  "const_eval_property_access",
  "const_eval_throws_exception",
  "const_eval_throws_idbze",
  "const_eval_type_bool",
  "const_eval_type_bool_int",
  "const_eval_type_bool_num_string",
  "const_eval_type_int",
  "const_eval_type_num",
  "const_eval_type_num_string",
  "const_eval_type_string",
  "const_eval_type_type",
  "const_factory",
  "const_method",
  "const_primary_constructor_with_body",
  "const_type_parameter",
  "const_with_undefined_constructor",
  "const_with_undefined_constructor_default",
  "const_without_primary_constructor",
  "constant_variable_augmentation",
  "constructor_with_return_type",
  "constructor_with_type_arguments",
  "continue_outside_of_loop",
  "continue_without_label_in_case",
  "could_not_infer",
  "covariant_and_static",
  "covariant_constructor",
  "covariant_member",
  "declaration_already_complete",
  "default_in_switch_expression",
  "default_value_already_specified_in_augmentation_chain",
  "deferred_after_prefix",
  "deprecated_lint_with_replacement",
  "different_inherited_getter_and_setter_types",
  "directive_after_declaration",
  "doc_directive_argument_wrong_format",
  "doc_directive_has_extra_arguments",
  "doc_directive_has_unexpected_named_argument",
  "doc_directive_missing_argument",
  "doc_directive_missing_closing_brace",
  "doc_directive_missing_closing_tag",
  "doc_directive_missing_opening_tag",
  "doc_directive_unknown",
  "duplicate_deferred",
  "duplicate_label_in_switch_statement",
  "duplicate_prefix",
  "duplicated_modifier",
  "empty_enum_body",
  "encoding",
  "enum_constant_invokes_factory_constructor",
  "enum_in_class",
  "enum_instantiated_to_bounds_is_not_well_bounded",
  "enum_without_constants",
  "equality_cannot_be_equality_operand",
  "exclude_invalid_glob",
  "expected_case_or_default",
  "expected_catch_clause_body",
  "expected_class_body",
  "expected_class_member",
  "expected_else_or_comma",
  "expected_executable",
  "expected_extension_body",
  "expected_extension_type_body",
  "expected_finally_clause_body",
  "expected_identifier_but_got_keyword",
  "expected_instead",
  "expected_list_or_map_literal",
  "expected_mixin_body",
  "expected_named_type",
  "expected_primary",
  "expected_representation_field",
  "expected_representation_type",
  "expected_string_literal",
  "expected_switch_expression_body",
  "expected_switch_statement_body",
  "expected_token",
  "expected_try_statement_body",
  "expected_type_name",
  "experiment_not_enabled",
  "experiment_not_enabled_off_by_default",
  "experimental_member_use",
  "export_directive_after_part_directive",
  "extension_augmentation_has_on_clause",
  "extension_augmentation_without_name",
  "extension_primary_constructor",
  "extension_type_augmentation_specifies_representation_field",
  "extension_type_extends",
  "extension_type_with",
  "external_class",
  "external_constructor_with_field_initializers",
  "external_constructor_with_initializer",
  "external_enum",
  "external_factory_redirection",
  "external_factory_with_body",
  "external_getter_with_body",
  "external_late_field",
  "external_method_with_body",
  "external_operator_with_body",
  "external_setter_with_body",
  "external_typedef",
  "extraneous_modifier",
  "extraneous_modifier_in_extension_type",
  "extraneous_modifier_in_primary_constructor",
  "factory_constructor_new_name",
  "factory_not_complete_after_augmentations",
  "factory_top_level_declaration",
  "factory_with_initializers",
  "factory_without_body",
  "field_initialized_in_declaration_and_initializer_of_primary_constructor",
  "field_initialized_in_declaration_and_parameter_of_primary_constructor",
  "field_initialized_outside_declaring_class",
  "final_and_covariant",
  "final_and_covariant_late_with_initializer",
  "final_and_var",
  "final_constructor",
  "final_enum",
  "final_method",
  "final_mixin",
  "final_mixin_class",
  "fixme",
  "function_not_complete_after_augmentations",
  "function_typed_parameter_var",
  "generic_function_type_cannot_be_bound",
  "generic_function_type_cannot_be_type_argument",
  "getter_constructor",
  "getter_in_function",
  "getter_not_assignable_setter_types",
  "getter_with_parameters",
  "hack",
  "if_element_condition_from_deferred_library",
  "illegal_assignment_to_non_assignable",
  "illegal_character",
  "illegal_language_version_override",
  "illegal_pattern_assignment_variable_name",
  "illegal_pattern_identifier_name",
  "illegal_pattern_variable_name",
  "implements_before_extends",
  "implements_before_on",
  "implements_before_with",
  "implements_super_class_constraint",
  "import_directive_after_part_directive",
  "incompatible_element_kind",
  "incompatible_plugin_source",
  "inconsistent_case_expression_types",
  "inconsistent_inheritance_getter_and_method",
  "induced_getter_not_complete_after_augmentations",
  "induced_getter_without_body",
  "induced_setter_not_complete_after_augmentations",
  "induced_setter_without_body",
  "initialized_variable_in_for_each",
  "initializing_declaring_parameter",
  "interface_enum",
  "interface_mixin",
  "interface_mixin_class",
  "invalid_await_in_for",
  "invalid_cast_function",
  "invalid_cast_function_expr",
  "invalid_cast_literal",
  "invalid_cast_literal_list",
  "invalid_cast_literal_map",
  "invalid_cast_literal_set",
  "invalid_cast_method",
  "invalid_cast_new_expr",
  "invalid_change_for_kind",
  "invalid_character",
  "invalid_code_point",
  "invalid_comment_reference",
  "invalid_constant",
  "invalid_constant_const_prefix",
  "invalid_constant_pattern_binary",
  "invalid_constant_pattern_duplicate_const",
  "invalid_constant_pattern_empty_record_literal",
  "invalid_constant_pattern_generic",
  "invalid_constant_pattern_negation",
  "invalid_constant_pattern_unary",
  "invalid_constructor_name",
  "invalid_covariant_modifier_in_primary_constructor",
  "invalid_generic_function_type",
  "invalid_hex_escape",
  "invalid_initializer",
  "invalid_inside_unary_pattern",
  "invalid_key",
  "invalid_literal_in_configuration",
  "invalid_operator",
  "invalid_operator_for_super",
  "invalid_operator_questionmark_period_for_super",
  "invalid_parameter_style",
  "invalid_required_if",
  "invalid_star_after_async",
  "invalid_super_in_initializer",
  "invalid_sync",
  "invalid_this_in_initializer",
  "invalid_unicode_escape_started",
  "invalid_unicode_escape_u_bracket",
  "invalid_unicode_escape_u_no_bracket",
  "invalid_unicode_escape_u_started",
  "invalid_use_of_covariant",
  "invalid_use_of_identifier_augmented",
  "invalid_use_of_visible_for_template_member",
  "invalid_value",
  "invalid_value_one_of",
  "late_pattern_variable_declaration",
  "library_directive_not_first",
  "literal_with_class",
  "literal_with_class_and_new",
  "literal_with_new",
  "local_function_declaration_modifier",
  "member_with_class_name",
  "missing_assignable_selector",
  "missing_assignment_in_initializer",
  "missing_catch_or_finally",
  "missing_closing_parenthesis",
  "missing_const_final_var_or_type",
  "missing_const_in_list_literal",
  "missing_const_in_map_literal",
  "missing_const_in_set_literal",
  "missing_digit",
  "missing_enum_body",
  "missing_expression_in_initializer",
  "missing_expression_in_throw",
  "missing_function_body",
  "missing_function_keyword",
  "missing_function_parameters",
  "missing_get",
  "missing_hex_digit",
  "missing_identifier",
  "missing_initializer",
  "missing_key",
  "missing_keyword_operator",
  "missing_method_parameters",
  "missing_name_for_named_parameter",
  "missing_name_in_library_directive",
  "missing_name_in_part_of_directive",
  "missing_one_of_multiple_keys",
  "missing_prefix_in_deferred_import",
  "missing_primary_constructor",
  "missing_primary_constructor_parameters",
  "missing_quote",
  "missing_star_after_sync",
  "missing_statement",
  "missing_template_end",
  "missing_terminator_for_parameter_group",
  "missing_token",
  "missing_typedef_parameters",
  "missing_uri",
  "missing_variable_in_for_each",
  "mixed_parameter_groups",
  "mixin_application_class_augmentation",
  "mixin_augmentation_has_on_clause",
  "mixin_declares_constructor",
  "mixin_primary_constructor",
  "mixin_with_clause",
  "mixin_with_non_class_superclass",
  "modifier_out_of_order",
  "multiple_clauses",
  "multiple_extends_clauses",
  "multiple_implements_clauses",
  "multiple_library_directives",
  "multiple_named_parameter_groups",
  "multiple_on_clauses",
  "multiple_part_of_directives",
  "multiple_plugins",
  "multiple_positional_parameter_groups",
  "multiple_primary_constructor_body_declarations",
  "multiple_representation_fields",
  "multiple_variables_in_for_each",
  "multiple_variance_modifiers",
  "multiple_with_clauses",
  "named_function_expression",
  "named_function_type",
  "named_parameter_outside_group",
  "native_clause_in_non_sdk_code",
  "native_clause_should_be_annotation",
  "native_function_body_in_non_sdk_code",
  "new_constructor_dot_name",
  "new_constructor_new_name",
  "new_constructor_qualified_name",
  "new_with_undefined_constructor",
  "no_default_super_constructor",
  "no_touchscreen_feature",
  "non_const_map_as_expression_statement",
  "non_constant_record_field",
  "non_constant_record_field_from_deferred_library",
  "non_constructor_factory",
  "non_identifier_library_name",
  "non_part_of_directive_in_part",
  "non_redirecting_generative_constructor_with_primary",
  "non_resizable_activity",
  "non_string_literal_as_uri",
  "non_user_definable_operator",
  "normal_before_optional_parameters",
  "not_instantiated_bound",
  "not_null_aware_null_spread",
  "null_aware_cascade_out_of_order",
  "object_cannot_extend_another_class",
  "out_of_order_clauses",
  "part_of_name",
  "pattern_assignment_declares_variable",
  "pattern_variable_declaration_outside_function_or_method",
  "permission_implies_unsupported_hardware",
  "positional_after_named_argument",
  "positional_parameter_outside_group",
  "prefix_after_combinator",
  "primary_constructor_body_with_expression_body",
  "primary_constructor_body_with_modifier",
  "primary_constructor_body_without_declaration",
  "receiver_of_type_never",
  "recursive_constant_constructor",
  "redirecting_constructor_with_body",
  "redirection_in_non_factory_constructor",
  "replaced_lint",
  "replaced_lint_use",
  "representation_field_modifier",
  "representation_field_trailing_comma",
  "sdk_version_since",
  "sealed_enum",
  "sealed_mixin",
  "sealed_mixin_class",
  "setter_constructor",
  "setter_in_function",
  "setting_orientation_on_activity",
  "spread_expression_from_deferred_library",
  "stack_overflow",
  "static_constructor",
  "static_getter_without_body",
  "static_operator",
  "static_setter_without_body",
  "strict_raw_type",
  "super_initializer_in_object",
  "super_initializing_declaring_parameter",
  "switch_has_case_after_default_case",
  "switch_has_multiple_default_cases",
  "tearoff_with_must_be_const_parameter",
  "todo",
  "top_level_operator",
  "type_arguments_on_type_variable",
  "type_before_factory",
  "type_parameter_on_constructor",
  "type_parameter_on_operator",
  "typedef_augmentation",
  "typedef_in_class",
  "unable_get_content",
  "undefined_variable",
  "undone",
  "unexpected_dollar_in_string",
  "unexpected_separator_in_number",
  "unexpected_terminator_for_parameter_group",
  "unexpected_token",
  "unexpected_tokens",
  "unexpected_transform_set_token",
  "unignorable_ignore",
  "unknown_accessor",
  "unsupported_chrome_os_feature",
  "unsupported_chrome_os_hardware",
  "unsupported_key",
  "unsupported_operator",
  "unsupported_option_with_legal_value",
  "unsupported_option_with_legal_values",
  "unsupported_option_without_values",
  "unsupported_static",
  "unsupported_version",
  "unterminated_multi_line_comment",
  "unterminated_string_literal",
  "var_and_type",
  "var_as_type_name",
  "var_class",
  "var_enum",
  "var_return_type",
  "var_typedef",
  "void_with_type_arguments",
  "with_before_extends",
  "wrong_explicit_type_parameter_variance_in_superinterface",
  "wrong_number_of_type_arguments_function",
  "wrong_separator_for_positional_parameter",
  "wrong_terminator_for_parameter_group",
  "wrong_token",
  "wrong_type_parameter_variance_in_superinterface",
  "wrong_type_parameter_variance_position",
  "yaml_syntax_error",
]);
/**
 * Código → pares [frase em pt-BR, frase original do analyzer], com os mesmos {0}. Um par por frase
 * do código (casos diferentes ou o texto de outra versão do analyzer).
 */
exports.DIAGNOSTIC_TRANSLATIONS = {
  abi_specific_integer_invalid: [
    [
      "Classes que estendem `AbiSpecificInteger` precisam ter exatamente um construtor `const`, nenhum outro membro e nenhum parâmetro de tipo.",
      "Classes extending 'AbiSpecificInteger' must have exactly one const constructor, no other members, and no type parameters.",
    ],
  ],
  abi_specific_integer_mapping_extra: [
    [
      "Classes que estendem `AbiSpecificInteger` precisam ter exatamente uma anotação `AbiSpecificIntegerMapping`, que mapeia cada ABI para um inteiro `NativeType` de tamanho fixo.",
      "Classes extending 'AbiSpecificInteger' must have exactly one 'AbiSpecificIntegerMapping' annotation specifying the mapping from ABI to a 'NativeType' integer with a fixed size.",
    ],
  ],
  abi_specific_integer_mapping_missing: [
    [
      "Classes que estendem `AbiSpecificInteger` precisam ter exatamente uma anotação `AbiSpecificIntegerMapping`, que mapeia cada ABI para um inteiro `NativeType` de tamanho fixo.",
      "Classes extending 'AbiSpecificInteger' must have exactly one 'AbiSpecificIntegerMapping' annotation specifying the mapping from ABI to a 'NativeType' integer with a fixed size.",
    ],
  ],
  abi_specific_integer_mapping_unsupported: [
    [
      "Mapeamento inválido para `{0}`: só são aceitos `Int8`, `Int16`, `Int32`, `Int64`, `Uint8`, `Uint16`, `UInt32` e `Uint64`.",
      "Invalid mapping to '{0}'; only mappings to 'Int8', 'Int16', 'Int32', 'Int64', 'Uint8', 'Uint16', 'UInt32', and 'Uint64' are supported.",
    ],
  ],
  abstract_field_initializer: [
    ["Campos abstratos não podem ter inicializador.", "Abstract fields can't have initializers."],
  ],
  abstract_sealed_class: [
    [
      "Uma classe `sealed` não pode ser `abstract`: ela já é abstrata implicitamente.",
      "A 'sealed' class can't be marked 'abstract' because it's already implicitly abstract.",
    ],
  ],
  abstract_super_member_reference: [
    [
      "O membro `{1}` ({0}) é sempre abstrato no supertipo.",
      "The {0} '{1}' is always abstract in the supertype.",
    ],
  ],
  address_position: [
    [
      "A expressão `.address` só pode ser usada como argumento de uma chamada nativa externa `leaf`.",
      "The '.address' expression can only be used as argument to a leaf native external call.",
    ],
  ],
  address_receiver: [
    [
      "O receptor de `.address` precisa ser um `TypedData` concreto, um elemento `[]` de `TypedData`, um `Array`, um elemento `[]` de `Array` ou um campo de `Struct` ou `Union`.",
      "The receiver of '.address' must be a concrete 'TypedData', a concrete 'TypedData' '[]', an 'Array', an 'Array' '[]', a Struct field, or a Union field.",
    ],
  ],
  ambiguous_export: [
    [
      "O nome `{0}` está definido nas bibliotecas `{1}` e `{2}`.",
      "The name '{0}' is defined in the libraries '{1}' and '{2}'.",
    ],
  ],
  ambiguous_extension_member_access: [
    [
      "Um membro chamado `{0}` está definido em `{1}` e em `{2}`, e nenhum dos dois é mais específico.",
      "A member named '{0}' is defined in '{1}' and '{2}', and neither is more specific.",
    ],
    [
      "Um membro chamado `{0}` está definido em {1}, e nenhum deles é mais específico.",
      "A member named '{0}' is defined in {1}, and none are more specific.",
    ],
  ],
  ambiguous_set_or_map_literal_both: [
    [
      "O literal não pode ser nem map nem set: ele tem uma entrada de map ou um spread de `Map` e também um elemento que não é nenhum dos dois.",
      "The literal can't be either a map or a set because it contains at least one literal map entry or a spread operator spreading a 'Map', and at least one element which is neither of these.",
    ],
  ],
  ambiguous_set_or_map_literal_either: [
    [
      "Este literal precisa ser um map ou um set, mas os elementos não têm informação suficiente para inferir o tipo.",
      "This literal must be either a map or a set, but the elements don't have enough information for type inference to work.",
    ],
  ],
  analysis_option_deprecated: [
    ["A opção `{0}` não é mais aceita.", "The option '{0}' is no longer supported."],
  ],
  annotation_on_pointer_field: [
    [
      "Campos do tipo `Pointer` numa struct não devem ter anotações.",
      "Fields in a struct class whose type is 'Pointer' shouldn't have any annotations.",
    ],
  ],
  argument_must_be_a_constant: [
    ["O argumento `{0}` precisa ser uma constante.", "Argument '{0}' must be a constant."],
  ],
  argument_must_be_native: [
    [
      "O argumento de `Native.addressOf` precisa ter a anotação `@Native`.",
      "Argument to 'Native.addressOf' must be annotated with @Native",
    ],
  ],
  argument_type_not_assignable_to_error_handler: [
    [
      "O tipo do argumento, `{0}`, não pode ser atribuído ao parâmetro do tipo `{1} Function(Object)` nem `{1} Function(Object, StackTrace)`.",
      "The argument type '{0}' can't be assigned to the parameter type '{1} Function(Object)' or '{1} Function(Object, StackTrace)'.",
    ],
  ],
  assert_in_redirecting_constructor: [
    [
      "Um construtor que redireciona não pode ter `assert` no initializer list.",
      "A redirecting constructor can't have an 'assert' initializer.",
    ],
  ],
  asset_directory_does_not_exist: [
    ["A pasta de assets `{0}` não existe.", "The asset directory '{0}' doesn't exist."],
  ],
  asset_does_not_exist: [
    ["O arquivo de asset `{0}` não existe.", "The asset file '{0}' doesn't exist."],
  ],
  asset_field_not_list: [
    [
      "O campo `assets` precisa ser uma lista de caminhos relativos de arquivos.",
      "The value of the 'assets' field is expected to be a list of relative file paths.",
    ],
  ],
  asset_missing_path: [
    [
      "A entrada de asset em forma de map precisa ter o campo `path`.",
      "Asset map entry must contain a 'path' field.",
    ],
  ],
  asset_not_string: [
    [
      "Assets precisam ser caminhos de arquivo (strings).",
      "Assets are required to be file paths (strings).",
    ],
  ],
  asset_not_string_or_map: [
    [
      "Um asset precisa ser um caminho de arquivo (string) ou um map.",
      "An asset value is required to be a file path (string) or map.",
    ],
  ],
  asset_path_not_string: [
    [
      "Os caminhos de assets precisam ser caminhos de arquivo (strings).",
      "Asset paths are required to be file paths (strings).",
    ],
  ],
  assignment_of_do_not_store: [
    [
      "`{0}` está marcado com `doNotStore` e não deve ser atribuído a um campo nem a uma variável de topo.",
      "'{0}' is marked 'doNotStore' and shouldn't be assigned to a field or top-level variable.",
    ],
  ],
  assignment_to_const: [
    [
      "Variáveis `const` não podem receber valor depois de inicializadas.",
      "Constant variables can't be assigned a value after initialization.",
    ],
  ],
  assignment_to_final_no_setter: [
    [
      "Não existe um setter chamado `{0}` na classe `{1}`.",
      "There isn't a setter named '{0}' in class '{1}'.",
    ],
  ],
  assignment_to_function: [
    ["Funções não podem receber valor.", "Functions can't be assigned a value."],
  ],
  assignment_to_method: [
    ["Métodos não podem receber valor.", "Methods can't be assigned a value."],
  ],
  assignment_to_type: [["Tipos não podem receber valor.", "Types can't be assigned a value."]],
  async_for_in_wrong_context: [
    [
      "O laço `await for` só pode ser usado numa função `async`.",
      "The async for-in loop can only be used in an async function.",
    ],
  ],
  await_in_late_local_variable_initializer: [
    [
      "A expressão `await` não pode ser usada no inicializador de uma variável local `late`.",
      "The 'await' expression can't be used in a 'late' local variable's initializer.",
    ],
  ],
  await_of_incompatible_type: [
    [
      "A expressão `await` não pode ser usada numa expressão de um extension type que não é subtipo de `Future`.",
      "The 'await' expression can't be used for an expression with an extension type that is not a subtype of 'Future'.",
    ],
  ],
  body_might_complete_normally_catch_error: [
    [
      "Este handler `onError` precisa devolver um valor atribuível a `{0}`, mas termina sem devolver nada.",
      "This 'onError' handler must return a value assignable to '{0}', but ends without returning a value.",
    ],
  ],
  break_label_on_switch_member: [
    [
      "O label do `break` aponta para um `case` ou `default`.",
      "A break label resolves to the 'case' or 'default' statement.",
    ],
  ],
  built_in_identifier_as_type: [
    [
      "O identificador embutido `{0}` não pode ser usado como tipo.",
      "The built-in identifier '{0}' can't be used as a type.",
    ],
  ],
  built_in_identifier_in_declaration: [
    [
      "O identificador embutido `{0}` não pode ser usado como nome de extension.",
      "The built-in identifier '{0}' can't be used as an extension name.",
    ],
    [
      "O identificador embutido `{0}` não pode ser usado como nome de extension type.",
      "The built-in identifier '{0}' can't be used as an extension type name.",
    ],
    [
      "O identificador embutido `{0}` não pode ser usado como prefixo.",
      "The built-in identifier '{0}' can't be used as a prefix name.",
    ],
    [
      "O identificador embutido `{0}` não pode ser usado como nome de tipo.",
      "The built-in identifier '{0}' can't be used as a type name.",
    ],
    [
      "O identificador embutido `{0}` não pode ser usado como nome de parâmetro de tipo.",
      "The built-in identifier '{0}' can't be used as a type parameter name.",
    ],
    [
      "O identificador embutido `{0}` não pode ser usado como nome de typedef.",
      "The built-in identifier '{0}' can't be used as a typedef name.",
    ],
  ],
  case_block_not_terminated: [
    [
      "A última instrução do `case` deveria ser `break`, `continue`, `rethrow`, `return` ou `throw`.",
      "The last statement of the 'case' should be 'break', 'continue', 'rethrow', 'return', or 'throw'.",
    ],
  ],
  case_expression_type_implements_equals: [
    [
      "O tipo da expressão do `case`, `{0}`, não pode sobrescrever o operador `==`.",
      "The switch case expression type '{0}' can't override the '==' operator.",
    ],
  ],
  case_expression_type_is_not_switch_expression_subtype: [
    [
      "O tipo da expressão do `case`, `{0}`, precisa ser subtipo do tipo da expressão do `switch`, `{1}`.",
      "The switch case expression type '{0}' must be a subtype of the switch expression type '{1}'.",
    ],
  ],
  cast_from_null_always_fails: [
    [
      "Este cast sempre lança exceção, porque a expressão sempre vale `null`.",
      "This cast always throws an exception because the expression always evaluates to 'null'.",
    ],
  ],
  cast_from_nullable_always_fails: [
    [
      "Este cast sempre lança exceção, porque a variável local nullable `{0}` não recebe valor.",
      "This cast will always throw an exception because the nullable local variable '{0}' is not assigned.",
    ],
  ],
  cast_to_non_type: [
    [
      "O nome `{0}` não é um tipo, então não pode ser usado numa expressão `as`.",
      "The name '{0}' isn't a type, so it can't be used in an 'as' expression.",
    ],
  ],
  class_used_as_mixin: [
    [
      "A classe `{0}` não pode ser usada como mixin, porque não é uma `mixin class` nem um `mixin`.",
      "The class '{0}' can't be used as a mixin because it's neither a mixin class nor a mixin.",
    ],
  ],
  class_used_as_mixin_declares_generative_constructor: [
    [
      "A classe `{0}` não pode ser usada como mixin, porque declara um construtor generativo.",
      "The class '{0}' can't be used as a mixin because it declares a generative constructor.",
    ],
  ],
  collection_element_from_deferred_library: [
    [
      "Valores constantes de uma biblioteca deferred não podem ser usados como valores numa lista `const`.",
      "Constant values from a deferred library can't be used as values in a 'const' list literal.",
    ],
    [
      "Valores constantes de uma biblioteca deferred não podem ser usados como chaves num map `const`.",
      "Constant values from a deferred library can't be used as keys in a 'const' map literal.",
    ],
    [
      "Valores constantes de uma biblioteca deferred não podem ser usados como valores num map `const`.",
      "Constant values from a deferred library can't be used as values in a 'const' map literal.",
    ],
    [
      "Valores constantes de uma biblioteca deferred não podem ser usados como valores num set `const`.",
      "Constant values from a deferred library can't be used as values in a 'const' set literal.",
    ],
    [
      "Valores constantes de uma biblioteca deferred não podem ser usados como valores num construtor `const`.",
      "Constant values from a deferred library can't be used as values in a 'const' constructor.",
    ],
  ],
  compound_implements_finalizable: [
    [
      "A classe `{0}` não pode implementar `Finalizable`.",
      "The class '{0}' can't implement Finalizable.",
    ],
  ],
  concrete_class_has_enum_superinterface: [
    [
      "Classes concretas não podem ter `Enum` como superinterface.",
      "Concrete classes can't have 'Enum' as a superinterface.",
    ],
  ],
  concrete_class_with_abstract_member: [
    [
      "`{0}` precisa ter corpo, porque `{1}` não é abstrata.",
      "'{0}' must have a method body because '{1}' isn't abstract.",
    ],
  ],
  conflicting_constructor_and_static_member: [
    [
      "`{0}` não pode ser o nome de um construtor e de um campo estático da mesma classe.",
      "'{0}' can't be used to name both a constructor and a static field in this class.",
    ],
    [
      "`{0}` não pode ser o nome de um construtor e de um getter estático da mesma classe.",
      "'{0}' can't be used to name both a constructor and a static getter in this class.",
    ],
    [
      "`{0}` não pode ser o nome de um construtor e de um método estático da mesma classe.",
      "'{0}' can't be used to name both a constructor and a static method in this class.",
    ],
    [
      "`{0}` não pode ser o nome de um construtor e de um setter estático da mesma classe.",
      "'{0}' can't be used to name both a constructor and a static setter in this class.",
    ],
  ],
  conflicting_generic_interfaces: [
    [
      "`{1}` ({0}) não pode implementar `{2}` e `{3}` ao mesmo tempo, porque os argumentos de tipo são diferentes.",
      "The {0} '{1}' can't implement both '{2}' and '{3}' because the type arguments are different.",
    ],
  ],
  conflicting_type_variable_and_container: [
    [
      "`{0}` não pode ser o nome de um parâmetro de tipo e da classe que o declara.",
      "'{0}' can't be used to name both a type parameter and the class in which the type parameter is defined.",
    ],
    [
      "`{0}` não pode ser o nome de um parâmetro de tipo e do enum que o declara.",
      "'{0}' can't be used to name both a type parameter and the enum in which the type parameter is defined.",
    ],
    [
      "`{0}` não pode ser o nome de um parâmetro de tipo e da extension que o declara.",
      "'{0}' can't be used to name both a type parameter and the extension in which the type parameter is defined.",
    ],
    [
      "`{0}` não pode ser o nome de um parâmetro de tipo e do extension type que o declara.",
      "'{0}' can't be used to name both a type parameter and the extension type in which the type parameter is defined.",
    ],
    [
      "`{0}` não pode ser o nome de um parâmetro de tipo e do mixin que o declara.",
      "'{0}' can't be used to name both a type parameter and the mixin in which the type parameter is defined.",
    ],
  ],
  conflicting_type_variable_and_member: [
    [
      "`{0}` não pode ser o nome de um parâmetro de tipo e de um membro desta classe.",
      "'{0}' can't be used to name both a type parameter and a member in this class.",
    ],
    [
      "`{0}` não pode ser o nome de um parâmetro de tipo e de um membro deste mixin.",
      "'{0}' can't be used to name both a type parameter and a member in this mixin.",
    ],
    [
      "`{0}` não pode ser o nome de um parâmetro de tipo e de um membro deste enum.",
      "'{0}' can't be used to name both a type parameter and a member in this enum.",
    ],
    [
      "`{0}` não pode ser o nome de um parâmetro de tipo e de um membro desta extension.",
      "'{0}' can't be used to name both a type parameter and a member in this extension.",
    ],
    [
      "`{0}` não pode ser o nome de um parâmetro de tipo e de um membro deste extension type.",
      "'{0}' can't be used to name both a type parameter and a member in this extension type.",
    ],
  ],
  const_constructor_param_type_mismatch: [
    [
      "Um valor do tipo `{0}` não pode ser atribuído a um parâmetro do tipo `{1}` num construtor `const`.",
      "A value of type '{0}' can't be assigned to a parameter of type '{1}' in a const constructor.",
    ],
  ],
  const_constructor_with_field_initialized_by_non_const: [
    [
      "O construtor não pode ser `const`, porque o campo `{0}` é inicializado com um valor não constante.",
      "Can't define the 'const' constructor because the field '{0}' is initialized with a non-constant value.",
    ],
  ],
  const_constructor_with_non_const_super: [
    [
      "Um construtor `const` não pode chamar um construtor não constante da superclasse `{0}`.",
      "A constant constructor can't call a non-constant super constructor of '{0}'.",
    ],
  ],
  const_deferred_class: [
    [
      "Classes deferred não podem ser criadas com `const`.",
      "Deferred classes can't be created with 'const'.",
    ],
  ],
  const_initialized_with_non_constant_value_from_deferred_library: [
    [
      "Valores constantes de uma biblioteca deferred não podem inicializar uma variável `const`.",
      "Constant values from a deferred library can't be used to initialize a 'const' variable.",
    ],
  ],
  const_instance_field: [
    ["Só campos estáticos podem ser `const`.", "Only static fields can be declared as const."],
  ],
  const_map_key_not_primitive_equality: [
    [
      "O tipo de uma chave de um map constante não pode sobrescrever `==` nem `hashCode`, mas a classe `{0}` sobrescreve.",
      "The type of a key in a constant map can't override the '==' operator, or 'hashCode', but the class '{0}' does.",
    ],
  ],
  const_not_initialized: [
    ["A constante `{0}` precisa ser inicializada.", "The constant '{0}' must be initialized."],
  ],
  const_set_element_not_primitive_equality: [
    [
      "Um elemento de um set constante não pode sobrescrever `==` nem `hashCode`, mas o tipo `{0}` sobrescreve.",
      "An element in a constant set can't override the '==' operator, or 'hashCode', but the type '{0}' does.",
    ],
  ],
  const_spread_expected_list_or_set: [
    [
      "Este spread precisa ser de uma lista ou de um set.",
      "A list or a set is expected in this spread.",
    ],
  ],
  const_spread_expected_map: [
    ["Este spread precisa ser de um map.", "A map is expected in this spread."],
  ],
  const_with_non_constant_argument: [
    [
      "Os argumentos de uma criação `const` precisam ser expressões constantes.",
      "Arguments of a constant creation must be constant expressions.",
    ],
  ],
  const_with_type_parameters: [
    [
      "Uma criação `const` não pode usar um parâmetro de tipo como argumento de tipo.",
      "A constant creation can't use a type parameter as a type argument.",
    ],
    [
      "Um tear-off constante de construtor não pode usar um parâmetro de tipo como argumento de tipo.",
      "A constant constructor tearoff can't use a type parameter as a type argument.",
    ],
    [
      "Um tear-off constante de função não pode usar um parâmetro de tipo como argumento de tipo.",
      "A constant function tearoff can't use a type parameter as a type argument.",
    ],
  ],
  constant_pattern_never_matches_value_type: [
    [
      "O valor do tipo `{0}` nunca pode ser igual a esta constante do tipo `{1}`.",
      "The matched value type '{0}' can never be equal to this constant of type '{1}'.",
    ],
  ],
  constant_pattern_with_non_constant_expression: [
    [
      "A expressão de um pattern constante precisa ser uma constante válida.",
      "The expression of a constant pattern must be a valid constant.",
    ],
  ],
  continue_label_invalid: [
    [
      "O label de um `continue` precisa estar num laço ou num `case` do `switch`.",
      "The label used in a 'continue' statement must be defined on either a loop or a switch member.",
    ],
  ],
  creation_of_struct_or_union: [
    [
      "Subclasses de `Struct` e `Union` usam memória nativa e não podem ser criadas por um construtor generativo.",
      "Subclasses of 'Struct' and 'Union' are backed by native memory, and can't be instantiated by a generative constructor.",
    ],
  ],
  default_list_constructor: [
    [
      "O construtor padrão de `List` não existe com null safety.",
      "The default 'List' constructor isn't available when null safety is enabled.",
    ],
  ],
  default_value_in_function_type: [
    [
      "Parâmetros de um tipo de função não podem ter valor padrão.",
      "Parameters in a function type can't have default values.",
    ],
  ],
  default_value_in_redirecting_factory_constructor: [
    [
      "Construtores factory que redirecionam para outro construtor não podem ter valores padrão.",
      "Default values aren't allowed in factory constructors that redirect to another constructor.",
    ],
  ],
  default_value_on_required_parameter: [
    [
      "Parâmetros nomeados `required` não podem ter valor padrão.",
      "Required named parameters can't have a default value.",
    ],
  ],
  deferred_import_of_extension: [
    [
      "Imports de bibliotecas deferred precisam esconder (`hide`) todas as extensions.",
      "Imports of deferred libraries must hide all extensions.",
    ],
    [
      "Imports de bibliotecas deferred precisam esconder (`hide`) todas as extensions.",
      "Deferred library imports must hide all extension declarations.",
    ],
  ],
  definitely_unassigned_late_local_variable: [
    [
      "A variável local `late` `{0}` com certeza ainda não recebeu valor neste ponto.",
      "The late local variable '{0}' is definitely unassigned at this point.",
    ],
  ],
  dependencies_field_not_map: [
    ["O campo `{0}` precisa ser um map.", "The value of the '{0}' field is expected to be a map."],
  ],
  deprecated_colon_for_default_value: [
    [
      "Dois-pontos antes do valor padrão estão obsoletos e deixam de funcionar a partir da versão 3.0 da linguagem: use `=`.",
      "Using a colon as the separator before a default value is deprecated and will not be supported in language version 3.0 and later.",
    ],
  ],
  deprecated_export_use: [
    [
      "Importar `{0}` de forma indireta está obsoleto.",
      "The ability to import '{0}' indirectly is deprecated.",
    ],
  ],
  deprecated_extend: [["Estender `{0}` está obsoleto.", "Extending '{0}' is deprecated."]],
  deprecated_factory_method: [
    [
      "Métodos chamados `factory` vão virar construtores quando o recurso `primary_constructors` estiver ligado.",
      "Methods named 'factory' will become constructors when the primary_constructors feature is enabled.",
    ],
  ],
  deprecated_field: [
    [
      "O campo `{0}` não é mais usado e pode ser removido.",
      "The '{0}' field is no longer used and can be removed.",
    ],
  ],
  deprecated_implement: [["Implementar `{0}` está obsoleto.", "Implementing '{0}' is deprecated."]],
  deprecated_instantiate: [
    ["Instanciar `{0}` está obsoleto.", "Instantiating '{0}' is deprecated."],
  ],
  deprecated_mixin: [["Aplicar `{0}` com `with` está obsoleto.", "Mixing in '{0}' is deprecated."]],
  deprecated_new_in_comment_reference: [
    [
      "Usar `new` numa referência em comentário está obsoleto.",
      "Using the 'new' keyword in a comment reference is deprecated.",
    ],
  ],
  deprecated_optional: [
    [
      "Omitir o argumento do parâmetro `{0}` está obsoleto.",
      "Omitting an argument for the '{0}' parameter is deprecated.",
    ],
  ],
  deprecated_subclass: [
    ["Criar subclasse de `{0}` está obsoleto.", "Subclassing '{0}' is deprecated."],
  ],
  deprecated_subtype_of_function: [
    ["Estender `Function` está obsoleto.", "Extending 'Function' is deprecated."],
    ["Implementar `Function` não tem efeito.", "Implementing 'Function' has no effect."],
    ["Aplicar `Function` com `with` está obsoleto.", "Mixing in 'Function' is deprecated."],
  ],
  disallowed_type_instantiation_expression: [
    [
      "Só um tipo genérico, uma função genérica, um método de instância genérico ou um construtor genérico pode receber argumentos de tipo.",
      "Only a generic type, generic function, generic instance method, or generic constructor can have type arguments.",
    ],
  ],
  division_optimization: [
    [
      "O operador `x ~/ y` é mais eficiente que `(x / y).toInt()`.",
      "The operator x ~/ y is more efficient than (x / y).toInt().",
    ],
  ],
  doc_import_cannot_be_deferred: [
    ["Doc imports não podem ser deferred.", "Doc imports can't be deferred."],
  ],
  doc_import_cannot_have_combinators: [
    [
      "Doc imports não podem ter `show` nem `hide`.",
      "Doc imports can't have show or hide combinators.",
    ],
  ],
  doc_import_cannot_have_configurations: [
    ["Doc imports não podem ter configurações.", "Doc imports can't have configurations."],
  ],
  doc_import_cannot_have_prefix: [
    ["Doc imports não podem ter prefixo.", "Doc imports can't have prefixes."],
  ],
  dot_shorthand_missing_context: [
    [
      "Um dot shorthand não pode ser usado onde não há tipo de contexto.",
      "A dot shorthand can't be used where there is no context type.",
    ],
  ],
  dot_shorthand_undefined_member: [
    [
      "O getter estático `{0}` não está definido para o tipo de contexto `{1}`.",
      "The static getter '{0}' isn't defined for the context type '{1}'.",
    ],
    [
      "O método estático ou construtor `{0}` não está definido para o tipo de contexto `{1}`.",
      "The static method or constructor '{0}' isn't defined for the context type '{1}'.",
    ],
  ],
  duplicate_export: [["Export duplicado.", "Duplicate export."]],
  duplicate_field_formal_parameter: [
    [
      "O campo `{0}` não pode ser inicializado por mais de um parâmetro no mesmo construtor.",
      "The field '{0}' can't be initialized by multiple parameters in the same constructor.",
    ],
  ],
  duplicate_field_name: [
    [
      "O nome de campo `{0}` já é usado neste record.",
      "The field name '{0}' is already used in this record.",
    ],
  ],
  duplicate_hidden_name: [["Nome escondido (`hide`) duplicado.", "Duplicate hidden name."]],
  duplicate_ignore: [
    [
      "O diagnóstico `{0}` não precisa ser ignorado aqui, porque já está sendo ignorado.",
      "The diagnostic '{0}' doesn't need to be ignored here because it's already being ignored.",
    ],
  ],
  duplicate_import: [["Import duplicado.", "Duplicate import."]],
  duplicate_named_argument: [
    [
      "O argumento do parâmetro nomeado `{0}` já foi informado.",
      "The argument for the named parameter '{0}' was already specified.",
    ],
  ],
  duplicate_part: [
    [
      "A biblioteca já tem um part com a URI `{0}`.",
      "The library already contains a part with the URI '{0}'.",
    ],
  ],
  duplicate_pattern_assignment_variable: [
    [
      "A variável `{0}` já recebe valor neste pattern.",
      "The variable '{0}' is already assigned in this pattern.",
    ],
  ],
  duplicate_pattern_field: [
    [
      "O campo `{0}` já é comparado neste pattern.",
      "The field '{0}' is already matched in this pattern.",
    ],
  ],
  duplicate_rest_element_in_pattern: [
    [
      "Um pattern de lista ou de map aceita no máximo um elemento rest (`...`).",
      "At most one rest element is allowed in a list or map pattern.",
    ],
  ],
  duplicate_rule: [
    [
      "A regra {0} já foi informada e não precisa aparecer de novo.",
      "The rule {0} is already specified and doesn't need to be specified again.",
    ],
    [
      "A regra `{0}` já está ligada e não precisa ser ligada de novo.",
      "The rule '{0}' is already enabled and doesn't need to be enabled again.",
    ],
  ],
  duplicate_shown_name: [["Nome mostrado (`show`) duplicado.", "Duplicate shown name."]],
  duplicate_variable_pattern: [
    [
      "A variável `{0}` já está definida neste pattern.",
      "The variable '{0}' is already defined in this pattern.",
    ],
  ],
  empty_map_pattern: [
    [
      "Um pattern de map precisa ter pelo menos uma entrada.",
      "A map pattern must have at least one entry.",
    ],
  ],
  empty_record_literal_with_comma: [
    [
      "Um record literal sem campos não pode ter vírgula final.",
      "A record literal without fields can't have a trailing comma.",
    ],
  ],
  empty_record_type_named_fields_list: [
    [
      "A lista de campos nomeados de um tipo record não pode ser vazia.",
      "The list of named fields in a record type can't be empty.",
    ],
  ],
  empty_record_type_with_comma: [
    [
      "Um tipo record sem campos não pode ter vírgula final.",
      "A record type without fields can't have a trailing comma.",
    ],
  ],
  empty_struct: [
    [
      "A classe `{0}` não pode ser vazia, porque é subclasse de `{1}`.",
      "The class '{0}' can't be empty because it's a subclass of '{1}'.",
    ],
  ],
  enum_constant_same_name_as_enclosing: [
    [
      "O nome do valor do enum não pode ser igual ao nome do enum.",
      "The name of the enum value can't be the same as the enum's name.",
    ],
  ],
  enum_constant_with_non_const_constructor: [
    ["O construtor chamado não é `const`.", "The invoked constructor isn't a 'const' constructor."],
  ],
  enum_mixin_with_instance_variable: [
    [
      "Mixins aplicados a enums não podem ter variáveis de instância.",
      "Mixins applied to enums can't have instance variables.",
    ],
  ],
  enum_with_abstract_member: [
    [
      "`{0}` precisa ter corpo, porque `{1}` é um enum.",
      "'{0}' must have a method body because '{1}' is an enum.",
    ],
  ],
  enum_with_name_values: [
    [
      "`values` não é um nome válido para um enum.",
      "The name 'values' is not a valid name for an enum.",
    ],
  ],
  equal_elements_in_const_set: [
    [
      "Dois elementos de um set constante não podem ser iguais.",
      "Two elements in a constant set literal can't be equal.",
    ],
  ],
  equal_elements_in_set: [
    [
      "Dois elementos de um set não deveriam ser iguais.",
      "Two elements in a set literal shouldn't be equal.",
    ],
  ],
  equal_keys_in_const_map: [
    [
      "Duas chaves de um map constante não podem ser iguais.",
      "Two keys in a constant map literal can't be equal.",
    ],
  ],
  equal_keys_in_map: [
    [
      "Duas chaves de um map não deveriam ser iguais.",
      "Two keys in a map literal shouldn't be equal.",
    ],
  ],
  equal_keys_in_map_pattern: [
    [
      "Duas chaves de um pattern de map não podem ser iguais.",
      "Two keys in a map pattern can't be equal.",
    ],
  ],
  expected_one_list_pattern_type_arguments: [
    [
      "Patterns de lista aceitam um argumento de tipo ou nenhum, mas foram encontrados {0}.",
      "List patterns require one type argument or none, but {0} found.",
    ],
  ],
  expected_one_list_type_arguments: [
    [
      "Literais de lista aceitam um argumento de tipo ou nenhum, mas foram encontrados {0}.",
      "List literals require one type argument or none, but {0} found.",
    ],
  ],
  expected_one_set_type_arguments: [
    [
      "Literais de set aceitam um argumento de tipo ou nenhum, mas foram encontrados {0}.",
      "Set literals require one type argument or none, but {0} were found.",
    ],
  ],
  expected_two_map_pattern_type_arguments: [
    [
      "Patterns de map aceitam dois argumentos de tipo ou nenhum, mas foram encontrados {0}.",
      "Map patterns require two type arguments or none, but {0} found.",
    ],
  ],
  export_internal_library: [
    [
      "A biblioteca `{0}` é interna e não pode ser exportada.",
      "The library '{0}' is internal and can't be exported.",
    ],
  ],
  export_legacy_symbol: [
    [
      "O símbolo `{0}` está definido numa biblioteca legada e não pode ser reexportado por uma biblioteca com null safety.",
      "The symbol '{0}' is defined in a legacy library, and can't be re-exported from a library with null safety enabled.",
    ],
  ],
  export_of_non_library: [
    [
      "A biblioteca exportada `{0}` não pode ter a diretiva `part of`.",
      "The exported library '{0}' can't have a part-of directive.",
    ],
  ],
  expression_in_map: [
    [
      "Expressões não podem ser usadas num literal de map.",
      "Expressions can't be used in a map literal.",
    ],
  ],
  extension_as_expression: [
    [
      "A extension `{0}` não pode ser usada como expressão.",
      "Extension '{0}' can't be used as an expression.",
    ],
  ],
  extension_conflicting_static_and_instance: [
    [
      "Uma extension não pode declarar o membro estático `{0}` e um membro de instância com o mesmo nome.",
      "An extension can't define static member '{0}' and an instance member with the same name.",
    ],
  ],
  extension_declares_abstract_member: [
    [
      "Extensions não podem declarar membros abstratos.",
      "Extensions can't declare abstract members.",
    ],
  ],
  extension_declares_constructor: [
    ["Extensions não podem declarar construtores.", "Extensions can't declare constructors."],
  ],
  extension_declares_instance_field: [
    [
      "Extensions não podem declarar campos de instância.",
      "Extensions can't declare instance fields.",
    ],
  ],
  extension_declares_member_of_object: [
    [
      "Extensions não podem declarar membros com o mesmo nome de um membro de `Object`.",
      "Extensions can't declare members with the same name as a member declared by 'Object'.",
    ],
  ],
  extension_override_access_to_static_member: [
    [
      "Um extension override não pode ser usado para acessar um membro estático da extension.",
      "An extension override can't be used to access a static member from an extension.",
    ],
  ],
  extension_override_argument_not_assignable: [
    [
      "O tipo do argumento do extension override `{0}` não pode ser atribuído ao tipo estendido `{1}`.",
      "The type of the argument to the extension override '{0}' isn't assignable to the extended type '{1}'.",
    ],
  ],
  extension_override_with_cascade: [
    [
      "Extension overrides não têm valor, então não podem ser o receptor de uma cascata.",
      "Extension overrides have no value so they can't be used as the receiver of a cascade expression.",
    ],
  ],
  extension_override_without_access: [
    [
      "Um extension override só pode ser usado para acessar membros de instância.",
      "An extension override can only be used to access instance members.",
    ],
  ],
  extension_type_constructor_with_super_formal_parameter: [
    [
      "Construtores de extension type não podem declarar parâmetros `super.`.",
      "Extension type constructors can't declare super formal parameters.",
    ],
  ],
  extension_type_constructor_with_super_invocation: [
    [
      "Construtores de extension type não podem chamar `super` no initializer list.",
      "Extension type constructors can't include super initializers.",
    ],
  ],
  extension_type_declares_instance_field: [
    [
      "Extension types não podem declarar campos de instância.",
      "Extension types can't declare instance fields.",
    ],
  ],
  extension_type_declares_member_of_object: [
    [
      "Extension types não podem declarar membros com o mesmo nome de um membro de `Object`.",
      "Extension types can't declare members with the same name as a member declared by 'Object'.",
    ],
  ],
  extension_type_implements_disallowed_type: [
    ["Extension types não podem implementar `{0}`.", "Extension types can't implement '{0}'."],
  ],
  extension_type_implements_itself: [
    [
      "O extension type não pode implementar a si mesmo.",
      "The extension type can't implement itself.",
    ],
  ],
  extension_type_implements_not_supertype: [
    [
      "`{0}` não é supertipo de `{1}`, o tipo de representação.",
      "'{0}' is not a supertype of '{1}', the representation type.",
    ],
  ],
  extension_type_implements_representation_not_supertype: [
    [
      "`{0}`, o tipo de representação de `{1}`, não é supertipo de `{2}`, o tipo de representação de `{3}`.",
      "'{0}', the representation type of '{1}', is not a supertype of '{2}', the representation type of '{3}'.",
    ],
  ],
  extension_type_inherited_member_conflict: [
    [
      "O extension type `{0}` recebe dos tipos implementados mais de um membro diferente chamado `{1}`.",
      "The extension type '{0}' has more than one distinct member named '{1}' from implemented types.",
    ],
  ],
  extension_type_representation_depends_on_itself: [
    [
      "A representação do extension type não pode depender de si mesma.",
      "The extension type representation can't depend on itself.",
    ],
  ],
  extension_type_representation_type_bottom: [
    [
      "O tipo de representação não pode ser um tipo bottom (`Never`).",
      "The representation type can't be a bottom type.",
    ],
  ],
  extension_type_with_abstract_member: [
    [
      "`{0}` precisa ter corpo, porque `{1}` é um extension type.",
      "'{0}' must have a method body because '{1}' is an extension type.",
    ],
  ],
  external_with_initializer: [
    ["Campos `external` não podem ter inicializador.", "External fields can't have initializers."],
    [
      "Variáveis `external` não podem ter inicializador.",
      "External variables can't have initializers.",
    ],
  ],
  extra_annotation_on_struct_field: [
    [
      "Campos de uma struct precisam ter exatamente uma anotação com o tipo nativo.",
      "Fields in a struct class must have exactly one annotation indicating the native type.",
    ],
  ],
  extra_positional_arguments_could_be_named: [
    [
      "Argumentos posicionais demais: eram esperados {0}, mas foram encontrados {1}.",
      "Too many positional arguments: {0} expected, but {1} found.",
    ],
  ],
  extra_size_annotation_carray: [
    [
      "Um `Array` precisa ter exatamente uma anotação `Array`.",
      "'Array's must have exactly one 'Array' annotation.",
    ],
  ],
  ffi_native_invalid_duplicate_default_asset: [
    [
      "Uma biblioteca pode ter no máximo uma anotação `@DefaultAsset`.",
      "There may be at most one @DefaultAsset annotation on a library.",
    ],
  ],
  ffi_native_invalid_multiple_annotations: [
    [
      "Funções e campos nativos precisam ter exatamente uma anotação `@Native`.",
      "Native functions and fields must have exactly one `@Native` annotation.",
    ],
  ],
  ffi_native_must_be_external: [
    [
      "Funções nativas precisam ser declaradas `external`.",
      "Native functions must be declared external.",
    ],
  ],
  ffi_native_only_classes_extending_nativefieldwrapperclass1_can_be_pointer: [
    [
      "Só classes que estendem `NativeFieldWrapperClass1` podem ser passadas como `Pointer`.",
      "Only classes extending NativeFieldWrapperClass1 can be passed as Pointer.",
    ],
  ],
  ffi_native_unexpected_number_of_parameters: [
    [
      "Número inesperado de parâmetros na anotação `Native`: eram esperados {0}, mas há {1}.",
      "Unexpected number of Native annotation parameters. Expected {0} but has {1}.",
    ],
  ],
  ffi_native_unexpected_number_of_parameters_with_receiver: [
    [
      "Número inesperado de parâmetros na anotação `Native`: eram esperados {0}, mas há {1}. A anotação de um método de instância nativo precisa ter o receptor como primeiro argumento.",
      "Unexpected number of Native annotation parameters. Expected {0} but has {1}. Native instance method annotation must have receiver as first argument.",
    ],
  ],
  field_in_struct_with_initializer: [
    [
      "Campos de subclasses de `Struct` e `Union` não podem ter inicializador.",
      "Fields in subclasses of 'Struct' and 'Union' can't have initializers.",
    ],
  ],
  field_initialized_by_multiple_initializers: [
    [
      "O campo `{0}` não pode ser inicializado duas vezes no mesmo construtor.",
      "The field '{0}' can't be initialized twice in the same constructor.",
    ],
  ],
  field_initialized_in_initializer_and_declaration: [
    [
      "Campos `final` que já foram inicializados na declaração não podem ser inicializados no construtor.",
      "Fields can't be initialized in the constructor if they are final and were already initialized at their declaration.",
    ],
  ],
  field_initializer_factory_constructor: [
    [
      "Parâmetros `this.` não podem ser usados em construtores factory.",
      "Initializing formal parameters can't be used in factory constructors.",
    ],
  ],
  field_initializer_in_struct: [
    [
      "Construtores de subclasses de `Struct` e `Union` não podem inicializar campos.",
      "Constructors in subclasses of 'Struct' and 'Union' can't have field initializers.",
    ],
  ],
  field_initializer_outside_constructor: [
    [
      "Parâmetros `this.` só podem ser usados num construtor.",
      "Field formal parameters can only be used in a constructor.",
    ],
  ],
  field_initializer_redirecting_constructor: [
    [
      "Um construtor que redireciona não pode inicializar campos.",
      "The redirecting constructor can't have a field initializer.",
    ],
  ],
  field_initializing_formal_not_assignable: [
    [
      "O tipo do parâmetro, `{0}`, é incompatível com o tipo do campo, `{1}`.",
      "The parameter type '{0}' is incompatible with the field type '{1}'.",
    ],
  ],
  field_must_be_external_in_struct: [
    [
      "Campos de subclasses de `Struct` e `Union` precisam ser `external`.",
      "Fields of 'Struct' and 'Union' subclasses must be marked external.",
    ],
  ],
  final_initialized_in_declaration_and_constructor: [
    [
      "`{0}` é `final` e já recebeu valor na declaração, então não pode receber outro.",
      "'{0}' is final and was given a value when it was declared, so it can't be set to a new value.",
    ],
  ],
  flutter_field_not_map: [
    [
      "O campo `flutter` precisa ser um map.",
      "The value of the 'flutter' field is expected to be a map.",
    ],
  ],
  for_in_of_invalid_element_type: [
    [
      "O tipo `{0}` usado no `for` precisa implementar `{1}` com um argumento de tipo atribuível a `{2}`.",
      "The type '{0}' used in the 'for' loop must implement '{1}' with a type argument that can be assigned to '{2}'.",
    ],
  ],
  for_in_of_invalid_type: [
    [
      "O tipo `{0}` usado no `for` precisa implementar `{1}`.",
      "The type '{0}' used in the 'for' loop must implement '{1}'.",
    ],
  ],
  for_in_with_const_variable: [
    [
      "A variável de um laço `for-in` não pode ser `const`.",
      "A for-in loop variable can't be a 'const'.",
    ],
  ],
  generic_method_type_instantiation_on_dynamic: [
    [
      "Um tear-off de método num receptor do tipo `dynamic` não pode ter argumentos de tipo.",
      "A method tear-off on a receiver whose type is 'dynamic' can't have type arguments.",
    ],
  ],
  generic_struct_subclass: [
    [
      "A classe `{0}` não pode estender `Struct` nem `Union`, porque `{0}` é genérica.",
      "The class '{0}' can't extend 'Struct' or 'Union' because '{0}' is generic.",
    ],
  ],
  getter_not_subtype_setter_types: [
    [
      "O tipo de retorno do getter `{0}` é `{1}`, que não é subtipo do tipo `{2}` do setter `{3}`.",
      "The return type of getter '{0}' is '{1}' which isn't a subtype of the type '{2}' of its setter '{3}'.",
    ],
  ],
  illegal_async_generator_return_type: [
    [
      "Funções `async*` precisam ter um tipo de retorno que seja supertipo de `Stream<T>` para algum `T`.",
      "Functions marked 'async*' must have a return type that is a supertype of 'Stream<T>' for some type 'T'.",
    ],
  ],
  illegal_async_return_type: [
    [
      "Funções `async` precisam ter um tipo de retorno que seja supertipo de `Future`.",
      "Functions marked 'async' must have a return type which is a supertype of 'Future'.",
    ],
  ],
  illegal_concrete_enum_member: [
    [
      "Um membro de instância concreto chamado `{0}` não pode ser declarado numa classe que implementa `Enum`.",
      "A concrete instance member named '{0}' can't be declared in a class that implements 'Enum'.",
    ],
    [
      "Um membro de instância concreto chamado `{0}` não pode ser herdado de `{1}` numa classe que implementa `Enum`.",
      "A concrete instance member named '{0}' can't be inherited from '{1}' in a class that implements 'Enum'.",
    ],
  ],
  illegal_enum_values: [
    [
      "Um membro de instância chamado `values` não pode ser declarado numa classe que implementa `Enum`.",
      "An instance member named 'values' can't be declared in a class that implements 'Enum'.",
    ],
    [
      "Um membro de instância chamado `values` não pode ser herdado de `{0}` numa classe que implementa `Enum`.",
      "An instance member named 'values' can't be inherited from '{0}' in a class that implements 'Enum'.",
    ],
  ],
  illegal_sync_generator_return_type: [
    [
      "Funções `sync*` precisam ter um tipo de retorno que seja supertipo de `Iterable<T>` para algum `T`.",
      "Functions marked 'sync*' must have a return type that is a supertype of 'Iterable<T>' for some type 'T'.",
    ],
  ],
  implements_repeated: [
    ["`{0}` só pode ser implementado uma vez.", "'{0}' can only be implemented once."],
  ],
  implements_super_class: [
    [
      "`{0}` não pode estar no `extends` e no `implements` ao mesmo tempo.",
      "'{0}' can't be used in both the 'extends' and 'implements' clauses.",
    ],
    [
      "`{0}` não pode estar no `extends` e no `with` ao mesmo tempo.",
      "'{0}' can't be used in both the 'extends' and 'with' clauses.",
    ],
  ],
  implicit_super_initializer_missing_arguments: [
    [
      "O construtor sem nome de `{0}`, chamado implicitamente, tem parâmetros obrigatórios.",
      "The implicitly invoked unnamed constructor from '{0}' has required parameters.",
    ],
  ],
  import_deferred_library_with_load_function: [
    [
      "A biblioteca importada declara uma função de topo `loadLibrary`, que fica escondida porque o import é deferred.",
      "The imported library defines a top-level function named 'loadLibrary' that is hidden by deferring this library.",
    ],
  ],
  import_internal_library: [
    [
      "A biblioteca `{0}` é interna e não pode ser importada.",
      "The library '{0}' is internal and can't be imported.",
    ],
  ],
  import_of_legacy_library_into_null_safe: [
    [
      "A biblioteca `{0}` é legada e não deveria ser importada numa biblioteca com null safety.",
      "The library '{0}' is legacy, and shouldn't be imported into a null safe library.",
    ],
  ],
  import_of_non_library: [
    [
      "A biblioteca importada `{0}` não pode ter a diretiva `part of`.",
      "The imported library '{0}' can't have a part-of directive.",
    ],
  ],
  include_file_not_found: [
    [
      "O arquivo incluído `{0}` em `{1}` não foi encontrado ao analisar `{2}`.",
      "The include file '{0}' in '{1}' can't be found when analyzing '{2}'.",
    ],
    [
      "A URI `{0}`, incluída em `{1}`, não foi encontrada ao analisar `{2}`.",
      "The URI '{0}' included in '{1}' can't be found when analyzing '{2}'.",
    ],
  ],
  included_file_parse_error: [["{3} em {0}({1}..{2})", "{3} in {0}({1}..{2})"]],
  included_file_warning: [
    [
      "Aviso no arquivo de opções incluído {0}({1}..{2}): {3}",
      "Warning in the included options file {0}({1}..{2}): {3}",
    ],
  ],
  incompatible_lint: [
    ["A regra `{0}` é incompatível com {1}.", "The rule '{0}' is incompatible with {1}."],
    [
      "A regra `{0}` é incompatível com {1}, que vem do(s) arquivo(s) incluído(s) {2}{3}.",
      "The rule '{0}' is incompatible with {1}, which is included from {2} file{3}.",
    ],
    ["A regra `{0}` é incompatível com `{1}`.", "The rule '{0}' is incompatible with '{1}'."],
  ],
  inconsistent_inheritance: [
    [
      "As superinterfaces não têm um override válido para `{0}`: {1}.",
      "Superinterfaces don't have a valid override for '{0}': {1}.",
    ],
  ],
  inconsistent_language_version_override: [
    [
      "Os parts precisam ter exatamente o mesmo override de versão da linguagem que a biblioteca.",
      "Parts must have exactly the same language version override as the library.",
    ],
  ],
  inconsistent_pattern_variable_logical_or: [
    [
      "A variável `{0}` tem outro tipo ou outra finalidade (`final`) neste ramo do pattern `||`.",
      "The variable '{0}' has a different type and/or finality in this branch of the logical-or pattern.",
    ],
  ],
  inference_failure_on_collection_literal: [
    [
      "Os argumentos de tipo de `{0}` não podem ser inferidos.",
      "The type argument(s) of '{0}' can't be inferred.",
    ],
  ],
  inference_failure_on_function_return_type: [
    [
      "O tipo de retorno de `{0}` não pode ser inferido.",
      "The return type of '{0}' can't be inferred.",
    ],
  ],
  inference_failure_on_generic_invocation: [
    [
      "Os argumentos de tipo do tipo de função genérico `{0}` não podem ser inferidos.",
      "The type argument(s) of the generic function type '{0}' can't be inferred.",
    ],
  ],
  inference_failure_on_instance_creation: [
    [
      "Os argumentos de tipo do construtor `{0}` não podem ser inferidos.",
      "The type argument(s) of the constructor '{0}' can't be inferred.",
    ],
  ],
  inference_failure_on_uninitialized_variable: [
    [
      "O tipo de {0} não pode ser inferido sem um tipo declarado ou um inicializador.",
      "The type of {0} can't be inferred without either a type or initializer.",
    ],
    [
      "O tipo de `{0}` não pode ser inferido sem um tipo declarado ou um inicializador.",
      "The type of '{0}' can't be inferred without either a type or initializer.",
    ],
  ],
  inference_failure_on_untyped_parameter: [
    [
      "O tipo de {0} não pode ser inferido: declare o tipo.",
      "The type of {0} can't be inferred; a type must be explicitly provided.",
    ],
    [
      "O tipo de `{0}` não pode ser inferido: declare o tipo.",
      "The type of '{0}' can't be inferred; a type must be explicitly provided.",
    ],
  ],
  initializer_for_non_existent_field: [
    ["`{0}` não é um campo da classe.", "'{0}' isn't a field in the enclosing class."],
  ],
  initializer_for_static_field: [
    [
      "`{0}` é um campo estático da classe. Campos inicializados no construtor não podem ser estáticos.",
      "'{0}' is a static field in the enclosing class. Fields initialized in a constructor can't be static.",
    ],
  ],
  instance_access_to_static_member: [
    [
      "O membro estático `{0}` ({1}) não pode ser acessado por uma instância.",
      "The static {1} '{0}' can't be accessed through an instance.",
    ],
  ],
  instance_member_access_from_factory: [
    [
      "Membros de instância não podem ser acessados num construtor factory.",
      "Instance members can't be accessed from a factory constructor.",
    ],
  ],
  instance_member_access_from_static: [
    [
      "Membros de instância não podem ser acessados num método estático.",
      "Instance members can't be accessed from a static method.",
    ],
  ],
  instantiate_abstract_class: [
    ["Classes abstratas não podem ser instanciadas.", "Abstract classes can't be instantiated."],
  ],
  instantiate_enum: [["Enums não podem ser instanciados.", "Enums can't be instantiated."]],
  instantiate_type_alias_expands_to_type_parameter: [
    [
      "Type aliases que expandem para um parâmetro de tipo não podem ser instanciados.",
      "Type aliases that expand to a type parameter can't be instantiated.",
    ],
  ],
  integer_literal_imprecise_as_double: [
    [
      "O literal inteiro está sendo usado como `double`, mas não cabe num `double` de 64 bits sem estouro ou perda de precisão: `{0}`.",
      "The integer literal is being used as a double, but can't be represented as a 64-bit double without overflow or loss of precision: '{0}'.",
    ],
  ],
  integer_literal_out_of_range: [
    [
      "O literal inteiro {0} não cabe em 64 bits.",
      "The integer literal {0} can't be represented in 64 bits.",
    ],
  ],
  invalid_annotation: [
    [
      "Uma anotação precisa ser uma referência a uma variável `const` ou a chamada de um construtor `const`.",
      "Annotation must be either a const variable reference or const constructor invocation.",
    ],
  ],
  invalid_annotation_constant_value_from_deferred_library: [
    [
      "Valores constantes de uma biblioteca deferred não podem ser usados em anotações.",
      "Constant values from a deferred library can't be used in annotations.",
    ],
  ],
  invalid_annotation_from_deferred_library: [
    [
      "Valores constantes de uma biblioteca deferred não podem ser usados como anotações.",
      "Constant values from a deferred library can't be used as annotations.",
    ],
  ],
  invalid_await_not_required_annotation: [
    [
      "A anotação `awaitNotRequired` só pode ser usada numa função que devolve `Future` ou num campo do tipo `Future`.",
      "The annotation 'awaitNotRequired' can only be applied to a Future-returning function, or a Future-typed field.",
    ],
  ],
  invalid_dependency: [
    [
      "Pacotes publicáveis não podem ter dependências `{0}`.",
      "Publishable packages can't have '{0}' dependencies.",
    ],
  ],
  invalid_deprecated_extend_annotation: [
    [
      "A anotação `@Deprecated.extend` só pode ser usada em classes que podem ser estendidas.",
      "The annotation '@Deprecated.extend' can only be applied to extendable classes.",
    ],
  ],
  invalid_deprecated_implement_annotation: [
    [
      "A anotação `@Deprecated.implement` só pode ser usada em classes que podem ser implementadas.",
      "The annotation '@Deprecated.implement' can only be applied to implementable classes.",
    ],
  ],
  invalid_deprecated_instantiate_annotation: [
    [
      "A anotação `@Deprecated.instantiate` só pode ser usada em classes.",
      "The annotation '@Deprecated.instantiate' can only be applied to classes.",
    ],
  ],
  invalid_deprecated_mixin_annotation: [
    [
      "A anotação `@Deprecated.mixin` só pode ser usada em classes.",
      "The annotation '@Deprecated.mixin' can only be applied to classes.",
    ],
  ],
  invalid_deprecated_optional_annotation: [
    [
      "A anotação `@Deprecated.optional` só pode ser usada em parâmetros opcionais.",
      "The annotation '@Deprecated.optional' can only be applied to optional parameters.",
    ],
  ],
  invalid_deprecated_subclass_annotation: [
    [
      "A anotação `@Deprecated.subclass` só pode ser usada em classes e mixins que aceitam subclasses.",
      "The annotation '@Deprecated.subclass' can only be applied to subclassable classes and mixins.",
    ],
  ],
  invalid_exception_value: [
    [
      "O método {0} não pode ter um valor de retorno de exceção (o segundo argumento) quando o tipo de retorno da função é `void`, `Handle` ou `Pointer`.",
      "The method {0} can't have an exceptional return value (the second argument) when the return type of the function is either 'void', 'Handle' or 'Pointer'.",
    ],
  ],
  invalid_export_of_internal_element: [
    [
      "O membro `{0}` não pode ser exportado como parte da API pública do pacote.",
      "The member '{0}' can't be exported as a part of a package's public API.",
    ],
  ],
  invalid_export_of_internal_element_indirectly: [
    [
      "O membro `{0}` não pode ser exportado como parte da API pública do pacote, mas é exportado indiretamente pela assinatura de `{1}`.",
      "The member '{0}' can't be exported as a part of a package's public API, but is indirectly exported as part of the signature of '{1}'.",
    ],
  ],
  invalid_extension_argument_count: [
    [
      "Extension overrides precisam ter exatamente um argumento: o valor de `this` no método da extension.",
      "Extension overrides must have exactly one argument: the value of 'this' in the extension method.",
    ],
  ],
  invalid_factory_method_decl: [
    [
      "O método factory `{0}` precisa ter um tipo de retorno.",
      "Factory method '{0}' must have a return type.",
    ],
  ],
  invalid_factory_method_impl: [
    [
      "O método factory `{0}` não devolve um objeto recém-criado.",
      "Factory method '{0}' doesn't return a newly allocated object.",
    ],
  ],
  invalid_factory_name_not_a_class: [
    [
      "O nome de um construtor factory precisa ser igual ao nome da classe que o contém.",
      "The name of a factory constructor must be the same as the name of the immediately enclosing class.",
    ],
  ],
  invalid_field_name: [
    [
      "Nomes de campos de record não podem ser iguais a um membro de `Object`.",
      "Record field names can't be the same as a member from 'Object'.",
    ],
    ["Nomes de campos de record não podem ser privados.", "Record field names can't be private."],
    [
      "O nome de um campo de record não pode ser `$` seguido de um número quando esse número é o índice de um campo posicional.",
      "Record field names can't be a dollar sign followed by an integer when the integer is the index of a positional field.",
    ],
  ],
  invalid_field_type_in_struct: [
    [
      "Campos de structs não podem ter o tipo `{0}`. Eles só podem ser `int`, `double`, `Array`, `Pointer` ou subtipo de `Struct` ou `Union`.",
      "Fields in struct classes can't have the type '{0}'. They can only be declared as 'int', 'double', 'Array', 'Pointer', or subtype of 'Struct' or 'Union'.",
    ],
  ],
  invalid_implementation_override: [
    [
      "`{1}.{0}` (`{2}`) não é uma implementação concreta válida de `{3}.{0}` (`{4}`).",
      "'{1}.{0}' ('{2}') isn't a valid concrete implementation of '{3}.{0}' ('{4}').",
    ],
    [
      "O setter `{1}.{0}` (`{2}`) não é uma implementação concreta válida de `{3}.{0}` (`{4}`).",
      "The setter '{1}.{0}' ('{2}') isn't a valid concrete implementation of '{3}.{0}' ('{4}').",
    ],
  ],
  invalid_inline_function_type: [
    [
      "Tipos de função inline não podem ser usados em parâmetros de um tipo de função genérico.",
      "Inline function types can't be used for parameters in a generic function type.",
    ],
  ],
  invalid_internal_annotation: [
    [
      "Só elementos públicos da API privada de um pacote podem ter a anotação `@internal`.",
      "Only public elements in a package's private API can be annotated as being internal.",
    ],
  ],
  invalid_language_version_override: [
    [
      "O override de versão da linguagem não pode indicar uma versão maior que a última conhecida: {0}.{1}.",
      "The language version override can't specify a version greater than the latest known language version: {0}.{1}.",
    ],
    [
      "O override da versão da linguagem Dart precisa começar com `@dart`.",
      "The Dart language version override number must begin with '@dart'.",
    ],
    [
      "O override de versão da linguagem precisa vir antes de qualquer declaração ou diretiva.",
      "The language version override must be specified before any declaration or directive.",
    ],
    [
      "O comentário de override da versão do Dart precisa ter a palavra `dart` em minúsculas.",
      "The Dart language version override comment must be specified with the word 'dart' in all lower case.",
    ],
    [
      "O comentário de override da versão do Dart precisa ter um número de versão, como `2.0`, depois do `=`.",
      "The Dart language version override comment must be specified with a version number, like '2.0', after the '=' character.",
    ],
    [
      "O número do override da versão do Dart não pode começar com uma letra.",
      "The Dart language version override number can't be prefixed with a letter.",
    ],
    [
      "O comentário de override da versão do Dart não pode ser seguido de outros caracteres além de espaços.",
      "The Dart language version override comment can't be followed by any non-whitespace characters.",
    ],
    [
      "O comentário de override da versão do Dart precisa ter exatamente duas barras.",
      "The Dart language version override comment must be specified with exactly two slashes.",
    ],
    [
      "O comentário de override da versão do Dart precisa ter um `=`.",
      "The Dart language version override comment must be specified with an '=' character.",
    ],
  ],
  invalid_literal_annotation: [
    [
      "Só construtores `const` podem ter a anotação `@literal`.",
      "Only const constructors can have the `@literal` annotation.",
    ],
  ],
  invalid_modifier_on_constructor: [
    [
      "O modificador `{0}` não pode ser usado no corpo de um construtor.",
      "The modifier '{0}' can't be applied to the body of a constructor.",
    ],
  ],
  invalid_modifier_on_setter: [
    [
      "Setters não podem usar `async`, `async*` nem `sync*`.",
      "Setters can't use 'async', 'async*', or 'sync*'.",
    ],
  ],
  invalid_non_virtual_annotation: [
    [
      "A anotação `@nonVirtual` só pode ser usada num membro de instância concreto.",
      "The annotation '@nonVirtual' can only be applied to a concrete instance member.",
    ],
  ],
  invalid_null_aware_operator: [
    [
      "O receptor não pode ser `null`, então o operador null-aware `{0}` é desnecessário.",
      "The receiver can't be null, so the null-aware operator '{0}' is unnecessary.",
    ],
    [
      "Por causa do curto-circuito, o receptor não pode ser `null`, então o operador null-aware `{0}` não pode ser usado.",
      "The receiver can't be 'null' because of short-circuiting, so the null-aware operator '{0}' can't be used.",
    ],
    [
      "O elemento não pode ser `null`, então o operador null-aware `?` é desnecessário.",
      "The element can't be null, so the null-aware operator '?' is unnecessary.",
    ],
    [
      "A chave da entrada do map não pode ser `null`, então o operador null-aware `?` é desnecessário.",
      "The map entry key can't be null, so the null-aware operator '?' is unnecessary.",
    ],
    [
      "O valor da entrada do map não pode ser `null`, então o operador null-aware `?` é desnecessário.",
      "The map entry value can't be null, so the null-aware operator '?' is unnecessary.",
    ],
  ],
  invalid_option: [["Opção inválida para `{0}`: {1}", "Invalid option specified for '{0}': {1}"]],
  invalid_override_of_non_virtual_member: [
    [
      "O membro `{0}` é não-virtual em `{1}` e não pode ser sobrescrito em subclasses.",
      "The member '{0}' is declared non-virtual in '{1}' and can't be overridden in subclasses.",
    ],
  ],
  invalid_pattern_variable_in_shared_case_scope: [
    [
      "A variável `{0}` não tem o mesmo tipo ou a mesma finalidade (`final`) em todos os `case` que compartilham este corpo.",
      "The variable '{0}' doesn't have the same type and/or finality in all cases that share this body.",
    ],
    [
      "A variável `{0}` não está disponível, porque há um label ou um `default`.",
      "The variable '{0}' is not available because there is a label or 'default' case.",
    ],
    [
      "A variável `{0}` está disponível só em alguns dos `case` que compartilham este corpo.",
      "The variable '{0}' is available in some, but not all cases that share this body.",
    ],
  ],
  invalid_platforms_field: [
    [
      "O campo `platforms` precisa ser um map com as plataformas como chaves.",
      "The 'platforms' field must be a map with platforms as keys.",
    ],
  ],
  invalid_reference_to_generative_enum_constructor: [
    [
      "Construtores generativos de enum só podem ser usados para criar uma constante do enum.",
      "Generative enum constructors can only be used to create an enum constant.",
    ],
    [
      "Não dá para fazer tear-off de construtores generativos de enum.",
      "Generative enum constructors can't be torn off.",
    ],
  ],
  invalid_reference_to_this: [
    ["Referência inválida à expressão `this`.", "Invalid reference to 'this' expression."],
  ],
  invalid_reopen_annotation: [
    [
      "A anotação `@reopen` só pode ser usada numa classe que reabre capacidades que o supertipo bloqueia de propósito.",
      "The annotation '@reopen' can only be applied to a class that opens capabilities that the supertype intentionally disallows.",
    ],
  ],
  invalid_return_type_for_catch_error: [
    [
      "O tipo de retorno `{0}` não pode ser atribuído a `{1}`, como exige `Future.catchError`.",
      "The return type '{0}' isn't assignable to '{1}', as required by 'Future.catchError'.",
    ],
    [
      "Um valor do tipo `{0}` não pode ser devolvido pelo handler `onError`, porque ele precisa ser atribuível a `{1}`.",
      "A value of type '{0}' can't be returned by the 'onError' handler because it must be assignable to '{1}'.",
    ],
  ],
  invalid_return_type_for_then: [
    [
      "Um valor do tipo `{0}` não pode ser devolvido pelo handler `onError`, porque precisa ser atribuível a `{1}`, como exige `Future.then`.",
      "A value of type '{0}' can't be returned by the 'onError' handler because it must be assignable to '{1}', as required by 'Future.then'.",
    ],
    [
      "O tipo de retorno `{0}` não pode ser atribuído a `{1}`, como exige `Future.then`.",
      "The return type '{0}' isn't assignable to '{1}', as required by 'Future.then'.",
    ],
  ],
  invalid_sealed_annotation: [
    [
      "A anotação `@sealed` só pode ser usada em classes.",
      "The annotation '@sealed' can only be applied to classes.",
    ],
  ],
  invalid_section_format: [
    ["Formato inválido na seção `{0}`.", "Invalid format for the '{0}' section."],
  ],
  invalid_super_formal_parameter_location: [
    [
      "Parâmetros `super.` só podem ser usados em construtores generativos que não redirecionam.",
      "Super parameters can only be used in non-redirecting generative constructors.",
    ],
  ],
  invalid_type_argument_in_const_literal: [
    [
      "Literais de lista constantes não podem usar um parâmetro de tipo como argumento de tipo, como `{0}`.",
      "Constant list literals can't use a type parameter in a type argument, such as '{0}'.",
    ],
    [
      "Literais de map constantes não podem usar um parâmetro de tipo como argumento de tipo, como `{0}`.",
      "Constant map literals can't use a type parameter in a type argument, such as '{0}'.",
    ],
    [
      "Literais de set constantes não podem usar um parâmetro de tipo como argumento de tipo, como `{0}`.",
      "Constant set literals can't use a type parameter in a type argument, such as '{0}'.",
    ],
  ],
  invalid_uri: [["Sintaxe de URI inválida: `{0}`.", "Invalid URI syntax: '{0}'."]],
  invalid_use_of_covariant_in_extension: [
    [
      "Uma extension não pode ter o modificador `{0}`.",
      "Can't have modifier '{0}' in an extension.",
    ],
  ],
  invalid_use_of_do_not_submit_member: [
    [
      "Usos de `{0}` não devem ir para o controle de versão.",
      "Uses of '{0}' should not be submitted to source control.",
    ],
  ],
  invalid_use_of_internal_member: [
    [
      "O membro `{0}` só pode ser usado dentro do próprio pacote.",
      "The member '{0}' can only be used within its package.",
    ],
  ],
  invalid_use_of_null_value: [
    [
      "Uma expressão que sempre vale `null` não pode ser acessada.",
      "An expression whose value is always 'null' can't be dereferenced.",
    ],
  ],
  invalid_use_of_type_outside_library: [
    [
      "A classe `{0}` não pode ser implementada fora da sua biblioteca, porque é uma classe `base`.",
      "The class '{0}' can't be implemented outside of its library because it's a base class.",
    ],
    [
      "O mixin `{0}` não pode ser implementado fora da sua biblioteca, porque é um mixin `base`.",
      "The mixin '{0}' can't be implemented outside of its library because it's a base mixin.",
    ],
    [
      "A classe `{0}` não pode ser estendida fora da sua biblioteca, porque é uma classe `final`.",
      "The class '{0}' can't be extended outside of its library because it's a final class.",
    ],
    [
      "A classe `{0}` não pode ser implementada fora da sua biblioteca, porque é uma classe `final`.",
      "The class '{0}' can't be implemented outside of its library because it's a final class.",
    ],
    [
      "A classe `{0}` não pode ser restrição de superclasse de um mixin fora da sua biblioteca, porque é uma classe `final`.",
      "The class '{0}' can't be used as a mixin superclass constraint outside of its library because it's a final class.",
    ],
    [
      "A classe `{0}` não pode ser estendida fora da sua biblioteca, porque é uma `interface class`.",
      "The class '{0}' can't be extended outside of its library because it's an interface class.",
    ],
    [
      "A classe `{0}` não pode ser estendida, implementada nem aplicada como mixin fora da sua biblioteca, porque é uma classe `sealed`.",
      "The class '{0}' can't be extended, implemented, or mixed in outside of its library because it's a sealed class.",
    ],
  ],
  invalid_use_of_visible_for_overriding_member: [
    [
      "O membro `{0}` só pode ser usado para ser sobrescrito.",
      "The member '{0}' can only be used for overriding.",
    ],
  ],
  invalid_visibility_annotation: [
    [
      "O membro `{0}` tem a anotação `{1}`, mas ela só faz sentido em declarações de membros públicos.",
      "The member '{0}' is annotated with '{1}', but this annotation is only meaningful on declarations of public members.",
    ],
  ],
  invalid_visible_for_overriding_annotation: [
    [
      "A anotação `visibleForOverriding` só pode ser usada num membro de instância público que pode ser sobrescrito.",
      "The annotation 'visibleForOverriding' can only be applied to a public instance member that can be overridden.",
    ],
  ],
  invalid_visible_outside_template_annotation: [
    [
      "A anotação `visibleOutsideTemplate` só pode ser usada num membro de classe, enum ou mixin com a anotação `visibleForTemplate`.",
      "The annotation 'visibleOutsideTemplate' can only be applied to a member of a class, enum, or mixin that is annotated with 'visibleForTemplate'.",
    ],
  ],
  invalid_widget_preview_application: [
    [
      "A anotação `@Preview(...)` só pode ser usada em construtores e funções públicos e acessíveis estaticamente.",
      "The '@Preview(...)' annotation can only be applied to public, statically accessible constructors and functions.",
    ],
  ],
  invalid_widget_preview_private_argument: [
    [
      "`@Preview(...)` só aceita argumentos feitos de literais e símbolos públicos.",
      "'@Preview(...)' can only accept arguments that consist of literals and public symbols.",
    ],
  ],
  invocation_of_extension_without_call: [
    [
      "A extension `{0}` não define um método `call`, então o override não pode ser chamado como função.",
      "The extension '{0}' doesn't define a 'call' method so the override can't be used in an invocation.",
    ],
  ],
  invocation_of_non_function: [["`{0}` não é uma função.", "'{0}' isn't a function."]],
  invocation_of_non_function_expression: [
    [
      "A expressão não resulta numa função, então não pode ser chamada.",
      "The expression doesn't evaluate to a function, so it can't be invoked.",
    ],
  ],
  label_in_outer_scope: [
    [
      "Não dá para referenciar o label `{0}`, declarado num método externo.",
      "Can't reference label '{0}' declared in an outer method.",
    ],
  ],
  label_undefined: [
    [
      "Não dá para referenciar o label `{0}`, que não está definido.",
      "Can't reference an undefined label '{0}'.",
    ],
  ],
  late_final_field_with_const_constructor: [
    [
      "Uma classe com construtor generativo `const` não pode ter campo `late final`.",
      "Can't have a late final field in a class with a generative const constructor.",
    ],
  ],
  late_final_local_already_assigned: [
    [
      "A variável local `late final` já recebeu valor.",
      "The late final local variable is already assigned.",
    ],
  ],
  leaf_call_must_not_return_handle: [
    [
      "Uma chamada FFI `leaf` não pode devolver um `Handle`.",
      "FFI leaf call can't return a 'Handle'.",
    ],
  ],
  leaf_call_must_not_take_handle: [
    [
      "Uma chamada FFI `leaf` não pode receber argumentos do tipo `Handle`.",
      "FFI leaf call can't take arguments of type 'Handle'.",
    ],
  ],
  list_element_type_not_assignable: [
    [
      "O tipo do elemento, `{0}`, não pode ser atribuído ao tipo da lista, `{1}`.",
      "The element type '{0}' can't be assigned to the list type '{1}'.",
    ],
  ],
  main_first_positional_parameter_type: [
    [
      "O tipo do primeiro parâmetro posicional de `main` precisa ser supertipo de `List<String>`.",
      "The type of the first positional parameter of the 'main' function must be a supertype of 'List<String>'.",
    ],
  ],
  main_has_required_named_parameters: [
    [
      "A função `main` não pode ter parâmetros nomeados obrigatórios.",
      "The function 'main' can't have any required named parameters.",
    ],
  ],
  main_has_too_many_required_positional_parameters: [
    [
      "A função `main` não pode ter mais de dois parâmetros posicionais obrigatórios.",
      "The function 'main' can't have more than two required positional parameters.",
    ],
  ],
  main_is_not_function: [
    [
      "A declaração chamada `main` precisa ser uma função.",
      "The declaration named 'main' must be a function.",
    ],
  ],
  map_entry_not_in_map: [
    [
      "Entradas de map só podem ser usadas num literal de map.",
      "Map entries can only be used in a map literal.",
    ],
  ],
  map_key_type_not_assignable: [
    [
      "O tipo do elemento, `{0}`, não pode ser atribuído ao tipo da chave do map, `{1}`.",
      "The element type '{0}' can't be assigned to the map key type '{1}'.",
    ],
  ],
  map_value_type_not_assignable: [
    [
      "O tipo do elemento, `{0}`, não pode ser atribuído ao tipo do valor do map, `{1}`.",
      "The element type '{0}' can't be assigned to the map value type '{1}'.",
    ],
  ],
  mismatched_annotation_on_struct_field: [
    [
      "A anotação não bate com o tipo declarado do campo.",
      "The annotation doesn't match the declared type of the field.",
    ],
  ],
  missing_annotation_on_struct_field: [
    [
      "Campos do tipo `{0}` numa subclasse de `{1}` precisam de uma anotação com o tipo nativo.",
      "Fields of type '{0}' in a subclass of '{1}' must have an annotation indicating the native type.",
    ],
  ],
  missing_dart_library: [
    ["A biblioteca obrigatória `{0}` não foi encontrada.", "Required library '{0}' is missing."],
  ],
  missing_dependency: [
    [
      "Falta a dependência do pacote importado `{0}`.",
      "Missing a dependency on imported package '{0}'.",
    ],
    ["Falta a dependência de {0}, que é importado.", "Missing a dependency on imported {0}."],
  ],
  missing_enum_constant_in_switch: [["Falta o `case` de `{0}`.", "Missing case clause for '{0}'."]],
  missing_exception_value: [
    [
      "O método {0} precisa ter um valor de retorno de exceção (o segundo argumento) quando o tipo de retorno da função não é `void`, `Handle` nem `Pointer`.",
      "The method {0} must have an exceptional return value (the second argument) when the return type of the function is neither 'void', 'Handle', nor 'Pointer'.",
    ],
  ],
  missing_field_type_in_struct: [
    [
      "Campos de structs precisam declarar explicitamente o tipo `int`, `double` ou `Pointer`.",
      "Fields in struct classes must have an explicitly declared type of 'int', 'double' or 'Pointer'.",
    ],
  ],
  missing_name: [
    ["O campo `name` é obrigatório e está faltando.", "The 'name' field is required but missing."],
  ],
  missing_named_pattern_field_name: [
    [
      "O nome do getter não foi informado, e o pattern não é uma variável.",
      "The getter name is not specified explicitly, and the pattern is not a variable.",
    ],
  ],
  missing_required_param: [
    ["O parâmetro `{0}` é obrigatório.", "The parameter '{0}' is required."],
    ["O parâmetro `{0}` é obrigatório. {1}.", "The parameter '{0}' is required. {1}."],
  ],
  missing_size_annotation_carray: [
    [
      "Campos do tipo `Array` precisam ter exatamente uma anotação `Array`.",
      "Fields of type 'Array' must have exactly one 'Array' annotation.",
    ],
  ],
  missing_variable_pattern: [
    [
      "O pattern de variável `{0}` está faltando neste ramo do pattern `||`.",
      "Variable pattern '{0}' is missing in this branch of the logical-or pattern.",
    ],
  ],
  mixin_application_concrete_super_invoked_member_type: [
    [
      "O membro `{0}`, chamado via `super`, tem o tipo `{1}`, e o membro concreto da classe tem o tipo `{2}`.",
      "The super-invoked member '{0}' has the type '{1}', and the concrete member in the class has the type '{2}'.",
    ],
  ],
  mixin_application_no_concrete_super_invoked_member: [
    [
      "A classe não tem uma implementação concreta do setter `{0}`, chamado via `super`.",
      "The class doesn't have a concrete implementation of the super-invoked setter '{0}'.",
    ],
    [
      "A classe não tem uma implementação concreta do membro `{0}`, chamado via `super`.",
      "The class doesn't have a concrete implementation of the super-invoked member '{0}'.",
    ],
  ],
  mixin_application_not_implemented_interface: [
    [
      "`{0}` não pode ser aplicado sobre `{1}`, porque `{1}` não implementa `{2}`.",
      "'{0}' can't be mixed onto '{1}' because '{1}' doesn't implement '{2}'.",
    ],
  ],
  mixin_class_declaration_extends_not_object: [
    [
      "A classe `{0}` não pode ser declarada mixin, porque estende uma classe que não é `Object`.",
      "The class '{0}' can't be declared a mixin because it extends a class other than 'Object'.",
    ],
  ],
  mixin_class_declaration_with_clause: [
    [
      "A classe `{0}` não pode ser declarada mixin, porque tem `with`.",
      "The class '{0}' can't be declared a mixin because it has a 'with' clause.",
    ],
  ],
  mixin_class_declares_constructor: [
    [
      "A classe `{0}` não pode ser usada como mixin, porque declara um construtor.",
      "The class '{0}' can't be used as a mixin because it declares a constructor.",
    ],
  ],
  mixin_inherits_from_not_object: [
    [
      "A classe `{0}` não pode ser usada como mixin, porque estende uma classe que não é `Object`.",
      "The class '{0}' can't be used as a mixin because it extends a class other than 'Object'.",
    ],
  ],
  mixin_instantiate: [["Mixins não podem ser instanciados.", "Mixins can't be instantiated."]],
  mixin_modifier_mixin_application_class_with_multiple_mixins: [
    [
      "A classe de aplicação de mixin `{0}` só pode ter um mixin.",
      "The mixin application class '{0}' can only have a single mixin.",
    ],
  ],
  mixin_on_sealed_class: [
    [
      "A classe `{0}` não deveria ser restrição de um mixin, porque é `sealed`, e toda classe que usar o mixin precisaria ter `{0}` como superclasse.",
      "The class '{0}' shouldn't be used as a mixin constraint because it is sealed, and any class mixing in this mixin must have '{0}' as a superclass.",
    ],
  ],
  mixin_super_class_constraint_deferred_class: [
    [
      "Classes deferred não podem ser usadas como restrição de superclasse.",
      "Deferred classes can't be used as superclass constraints.",
    ],
  ],
  mixin_super_class_constraint_non_interface: [
    [
      "Só classes e mixins podem ser usados como restrição de superclasse.",
      "Only classes and mixins can be used as superclass constraints.",
    ],
  ],
  multiple_combinators: [
    [
      "Usar vários `hide` ou `show` nunca é necessário e costuma dar resultados inesperados.",
      "Using multiple 'hide' or 'show' combinators is never necessary and often produces surprising results.",
    ],
  ],
  multiple_redirecting_constructor_invocations: [
    [
      "Um construtor pode ter no máximo um redirecionamento `this`.",
      "Constructors can have only one 'this' redirection, at most.",
    ],
  ],
  multiple_super_initializers: [
    [
      "Um construtor pode ter no máximo uma chamada a `super` no initializer list.",
      "A constructor can have at most one 'super' initializer.",
    ],
  ],
  must_be_a_native_function_type: [
    [
      "O tipo `{0}` passado para `{1}` precisa ser um tipo de função nativa válido de `dart:ffi`.",
      "The type '{0}' given to '{1}' must be a valid 'dart:ffi' native function type.",
    ],
  ],
  must_be_a_subtype: [
    [
      "O tipo `{0}` precisa ser subtipo de `{1}` para `{2}`.",
      "The type '{0}' must be a subtype of '{1}' for '{2}'.",
    ],
  ],
  must_return_void: [
    [
      "O tipo de retorno da função passada para `NativeCallable.listener` precisa ser `void`, não `{0}`.",
      "The return type of the function passed to 'NativeCallable.listener' must be 'void' rather than '{0}'.",
    ],
  ],
  name_not_string: [
    [
      "O campo `name` precisa ser uma string.",
      "The value of the 'name' field is required to be a string.",
    ],
  ],
  native_field_invalid_type: [
    [
      "`{0}` não é um tipo aceito para campos nativos. Campos nativos só aceitam ponteiros, arrays e tipos numéricos ou compostos.",
      "'{0}' is an unsupported type for native fields. Native fields only support pointers, arrays or numeric and compound types.",
    ],
  ],
  native_field_missing_type: [
    [
      "O tipo nativo deste campo não pôde ser inferido e precisa ser informado na anotação.",
      "The native type of this field could not be inferred and must be specified in the annotation.",
    ],
  ],
  native_field_not_static: [
    ["Campos nativos precisam ser estáticos.", "Native fields must be static."],
  ],
  native_function_missing_type: [
    [
      "O tipo nativo desta função não pôde ser inferido e precisa ser informado na anotação.",
      "The native type of this function couldn't be inferred so it must be specified in the annotation.",
    ],
  ],
  negative_variable_dimension: [
    [
      "A dimensão de um array de tamanho variável não pode ser negativa.",
      "The variable dimension of a variable-length array must be non-negative.",
    ],
  ],
  new_with_undefined_constructor_default: [
    [
      "A classe `{0}` não tem um construtor sem nome.",
      "The class '{0}' doesn't have an unnamed constructor.",
    ],
  ],
  no_annotation_constructor_arguments: [
    [
      "A criação de uma anotação precisa ter argumentos.",
      "Annotation creation must have arguments.",
    ],
  ],
  no_combined_super_signature: [
    [
      "Não dá para inferir os tipos que faltam em `{0}` a partir dos métodos sobrescritos: {1}.",
      "Can't infer missing types in '{0}' from overridden methods: {1}.",
    ],
  ],
  no_generative_constructors_in_superclass: [
    [
      "A classe `{0}` não pode estender `{1}`, porque `{1}` só tem construtores factory (nenhum generativo) e `{0}` tem pelo menos um construtor generativo.",
      "The class '{0}' can't extend '{1}' because '{1}' only has factory constructors (no generative constructors), and '{0}' has at least one generative constructor.",
    ],
  ],
  non_bool_expression: [
    [
      "A expressão de um `assert` precisa ser do tipo `bool`.",
      "The expression in an assert must be of type 'bool'.",
    ],
  ],
  non_bool_negation_expression: [
    [
      "O operando de uma negação precisa ter o tipo estático `bool`.",
      "A negation operand must have a static type of 'bool'.",
    ],
  ],
  non_bool_operand: [
    [
      "Os operandos do operador `{0}` precisam ser atribuíveis a `bool`.",
      "The operands of the operator '{0}' must be assignable to 'bool'.",
    ],
  ],
  non_const_argument_for_const_parameter: [
    ["O argumento `{0}` precisa ser uma constante.", "Argument '{0}' must be a constant."],
  ],
  non_const_call_to_literal_constructor: [
    [
      "Esta criação precisa ser `const`, porque o construtor `{0}` tem a anotação `@literal`.",
      "This instance creation must be 'const', because the {0} constructor is marked as '@literal'.",
    ],
  ],
  non_const_generative_enum_constructor: [
    [
      "Construtores generativos de enum precisam ser `const`.",
      "Generative enum constructors must be 'const'.",
    ],
  ],
  non_constant_annotation_constructor: [
    [
      "A criação de uma anotação só pode chamar um construtor `const`.",
      "Annotation creation can only call a const constructor.",
    ],
  ],
  non_constant_case_expression: [
    ["Expressões de `case` precisam ser constantes.", "Case expressions must be constant."],
  ],
  non_constant_case_expression_from_deferred_library: [
    [
      "Valores constantes de uma biblioteca deferred não podem ser usados como expressão de `case`.",
      "Constant values from a deferred library can't be used as a case expression.",
    ],
  ],
  non_constant_default_value: [
    [
      "O valor padrão de um parâmetro opcional precisa ser constante.",
      "The default value of an optional parameter must be constant.",
    ],
  ],
  non_constant_default_value_from_deferred_library: [
    [
      "Valores constantes de uma biblioteca deferred não podem ser usados como valor padrão de parâmetro.",
      "Constant values from a deferred library can't be used as a default parameter value.",
    ],
  ],
  non_constant_map_element: [
    [
      "Os elementos de um map `const` precisam ser constantes.",
      "The elements in a const map literal must be constant.",
    ],
  ],
  non_constant_map_pattern_key: [
    [
      "As chaves de um pattern de map precisam ser constantes.",
      "Key expressions in map patterns must be constants.",
    ],
  ],
  non_constant_relational_pattern_expression: [
    [
      "A expressão de um pattern relacional precisa ser constante.",
      "The relational pattern expression must be a constant.",
    ],
  ],
  non_constant_set_element: [
    [
      "Os valores de um set `const` precisam ser constantes.",
      "The values in a const set literal must be constants.",
    ],
  ],
  non_constant_type_argument: [
    [
      "Os argumentos de tipo de `{0}` precisam ser conhecidos na compilação, então não podem ser parâmetros de tipo.",
      "The type arguments to '{0}' must be known at compile time, so they can't be type parameters.",
    ],
  ],
  non_covariant_type_parameter_position_in_representation_type: [
    [
      "Um parâmetro de tipo de extension type não pode aparecer numa posição não covariante do tipo de representação.",
      "An extension type parameter can't be used in a non-covariant position of its representation type.",
    ],
  ],
  non_exhaustive_switch_expression: [
    [
      "Os `case` do `switch` não cobrem todos os valores do tipo `{0}`: falta o pattern `{1}`.",
      "The type '{0}' isn't exhaustively matched by the switch cases since it doesn't match the pattern '{1}'.",
    ],
    [
      "Os `case` do `switch` não cobrem todos os valores do enum `{0}`, porque algumas constantes do enum são privadas.",
      "The enum '{0}' isn't exhaustively matched by the switch cases because some of the enum constants are private.",
    ],
  ],
  non_exhaustive_switch_statement: [
    [
      "Os `case` do `switch` não cobrem todos os valores do tipo `{0}`: falta o pattern `{1}`.",
      "The type '{0}' isn't exhaustively matched by the switch cases since it doesn't match the pattern '{1}'.",
    ],
    [
      "Os `case` do `switch` não cobrem todos os valores do enum `{0}`, porque algumas constantes do enum são privadas.",
      "The enum '{0}' isn't exhaustively matched by the switch cases because some of the enum constants are private.",
    ],
  ],
  non_final_field_in_enum: [
    ["Enums só podem declarar campos `final`.", "Enums can only declare final fields."],
  ],
  non_generative_constructor: [
    [
      "Era esperado o construtor generativo `{0}`, mas foi encontrado um factory.",
      "The generative constructor '{0}' is expected, but a factory was found.",
    ],
  ],
  non_generative_implicit_constructor: [
    [
      "O construtor sem nome da superclasse `{0}` (chamado pelo construtor padrão de `{1}`) precisa ser generativo, mas é factory.",
      "The unnamed constructor of superclass '{0}' (called by the default constructor of '{1}') must be a generative constructor, but factory found.",
    ],
  ],
  non_native_function_type_argument_to_pointer: [
    [
      "Não dá para chamar `asFunction`, porque a assinatura `{0}` do ponteiro não é uma assinatura de função C válida.",
      "Can't invoke 'asFunction' because the function signature '{0}' for the pointer isn't a valid C function signature.",
    ],
  ],
  non_nullable_equals_parameter: [
    [
      "O parâmetro do operador `==` deveria ser non-nullable.",
      "The parameter type of '==' operators should be non-nullable.",
    ],
  ],
  non_positive_array_dimension: [
    [
      "As dimensões de um array precisam ser números positivos.",
      "Array dimensions must be positive numbers.",
    ],
  ],
  non_sized_type_argument: [
    [
      "O tipo `{1}` não é um argumento de tipo válido para `{0}`. Ele precisa ser um inteiro nativo, `Float`, `Double`, `Pointer` ou subtipo de `Struct`, `Union` ou `AbiSpecificInteger`.",
      "The type '{1}' isn't a valid type argument for '{0}'. The type argument must be a native integer, 'Float', 'Double', 'Pointer', or subtype of 'Struct', 'Union', or 'AbiSpecificInteger'.",
    ],
  ],
  non_sync_factory: [
    [
      "Corpos de factory não podem usar `async`, `async*` nem `sync*`.",
      "Factory bodies can't use 'async', 'async*', or 'sync*'.",
    ],
  ],
  non_type_in_catch_clause: [
    [
      "O nome `{0}` não é um tipo e não pode ser usado num `on` do `catch`.",
      "The name '{0}' isn't a type and can't be used in an on-catch clause.",
    ],
  ],
  non_void_return_for_operator: [
    [
      "O tipo de retorno do operador `[]=` precisa ser `void`.",
      "The return type of the operator []= must be 'void'.",
    ],
  ],
  non_void_return_for_setter: [
    [
      "O tipo de retorno do setter precisa ser `void` ou ficar sem tipo.",
      "The return type of the setter must be 'void' or absent.",
    ],
  ],
  not_assigned_potentially_non_nullable_local_variable: [
    [
      "A variável local non-nullable `{0}` precisa receber valor antes de ser usada.",
      "The non-nullable local variable '{0}' must be assigned before it can be used.",
    ],
  ],
  not_binary_operator: [["`{0}` não é um operador binário.", "'{0}' isn't a binary operator."]],
  not_initialized_non_nullable_instance_field: [
    [
      "O campo de instância non-nullable `{0}` precisa ser inicializado.",
      "Non-nullable instance field '{0}' must be initialized.",
    ],
  ],
  not_iterable_spread: [
    [
      "Spreads em literais de lista ou de set precisam implementar `Iterable`.",
      "Spread elements in list or set literals must implement 'Iterable'.",
    ],
  ],
  not_map_spread: [
    [
      "Spreads em literais de map precisam implementar `Map`.",
      "Spread elements in map literals must implement 'Map'.",
    ],
  ],
  null_argument_to_non_null_type: [
    [
      "`{0}` não deveria ser chamado com `null` para o argumento de tipo non-nullable `{1}`.",
      "'{0}' shouldn't be called with a 'null' argument for the non-nullable type argument '{1}'.",
    ],
  ],
  null_check_always_fails: [
    [
      "Este null-check sempre lança exceção, porque a expressão sempre vale `null`.",
      "This null-check will always throw an exception because the expression will always evaluate to 'null'.",
    ],
  ],
  nullable_type_in_catch_clause: [
    [
      "Um tipo que pode ser nullable não pode ser usado num `on`, porque não é permitido lançar uma expressão nullable.",
      "A potentially nullable type can't be used in an 'on' clause because it isn't valid to throw a nullable expression.",
    ],
  ],
  nullable_type_in_extends_clause: [
    ["Uma classe não pode estender um tipo nullable.", "A class can't extend a nullable type."],
    ["Tipos nullable não podem ser estendidos.", "Nullable types can't be extended."],
  ],
  nullable_type_in_implements_clause: [
    [
      "Uma classe, mixin ou extension type não pode implementar um tipo nullable.",
      "A class, mixin, or extension type can't implement a nullable type.",
    ],
    ["Tipos nullable não podem ser implementados.", "Nullable types can't be implemented."],
  ],
  nullable_type_in_on_clause: [
    [
      "Um mixin não pode ter um tipo nullable como restrição de superclasse.",
      "A mixin can't have a nullable type as a superclass constraint.",
    ],
    [
      "Tipos nullable não podem ser usados como restrição de superclasse.",
      "Nullable types can't be used as a superclass constraint.",
    ],
  ],
  nullable_type_in_with_clause: [
    [
      "Uma classe ou mixin não pode aplicar um tipo nullable com `with`.",
      "A class or mixin can't mix in a nullable type.",
    ],
    ["Tipos nullable não podem ser aplicados com `with`.", "Nullable types can't be mixed in."],
  ],
  obsolete_colon_for_default_value: [
    [
      "Dois-pontos antes do valor padrão não são mais aceitos: use `=`.",
      "Using a colon as the separator before a default value is no longer supported.",
    ],
  ],
  on_repeated: [
    [
      "O tipo `{0}` só pode aparecer uma vez nas restrições de superclasse.",
      "The type '{0}' can be included in the superclass constraints only once.",
    ],
  ],
  optional_parameter_in_operator: [
    [
      "Parâmetros opcionais não são permitidos na definição de um operador.",
      "Optional parameters aren't allowed when defining an operator.",
    ],
  ],
  packed_annotation: [
    [
      "Structs podem ter no máximo uma anotação `Packed`.",
      "Structs must have at most one 'Packed' annotation.",
    ],
  ],
  packed_annotation_alignment: [
    [
      "Só há suporte a empacotamento de 1, 2, 4, 8 e 16 bytes.",
      "Only packing to 1, 2, 4, 8, and 16 bytes is supported.",
    ],
  ],
  parse_error: [["{0}", "{0}"]],
  part_of_different_library: [
    [
      "Esperava-se que esta biblioteca fosse part de `{0}`, não de `{1}`.",
      "Expected this library to be part of '{0}', not '{1}'.",
    ],
  ],
  part_of_non_part: [
    [
      "O part incluído `{0}` precisa ter a diretiva `part of`.",
      "The included part '{0}' must have a part-of directive.",
    ],
  ],
  part_of_unnamed_library: [
    [
      "A biblioteca não tem nome. A diretiva `part of` espera uma URI, não o nome de biblioteca `{0}`.",
      "The library is unnamed. A URI is expected, not a library name '{0}', in the part-of directive.",
    ],
  ],
  path_does_not_exist: [["O caminho `{0}` não existe.", "The path '{0}' doesn't exist."]],
  path_not_posix: [
    ["O caminho `{0}` não está no formato POSIX.", "The path '{0}' isn't a POSIX-style path."],
  ],
  path_pubspec_does_not_exist: [
    ["A pasta `{0}` não tem um pubspec.", "The directory '{0}' doesn't contain a pubspec."],
  ],
  pattern_assignment_not_local_variable: [
    [
      "Só variáveis locais podem receber valor em atribuições com pattern.",
      "Only local variables can be assigned in pattern assignments.",
    ],
  ],
  pattern_constant_from_deferred_library: [
    [
      "Valores constantes de uma biblioteca deferred não podem ser usados em patterns.",
      "Constant values from a deferred library can't be used in patterns.",
    ],
  ],
  pattern_never_matches_value_type: [
    [
      "O valor do tipo `{0}` nunca combina com o tipo exigido, `{1}`.",
      "The matched value type '{0}' can never match the required type '{1}'.",
    ],
  ],
  pattern_type_mismatch_in_irrefutable_context: [
    [
      "O valor do tipo `{0}` não pode ser atribuído ao tipo exigido, `{1}`.",
      "The matched value of type '{0}' isn't assignable to the required type '{1}'.",
    ],
  ],
  pattern_variable_assignment_inside_guard: [
    [
      "Variáveis de pattern não podem receber valor dentro do guard (`when`) do pattern.",
      "Pattern variables can't be assigned inside the guard of the enclosing guarded pattern.",
    ],
  ],
  platform_value_disallowed: [
    [
      "As chaves do campo `platforms` não podem ter valores.",
      "Keys in the `platforms` field can't have values.",
    ],
  ],
  plugins_in_inner_options: [
    [
      "Plugins só podem ser declarados na raiz de um pub workspace ou na raiz de um pacote que não está num workspace.",
      "Plugins can only be specified in the root of a pub workspace or the root of a package that isn't in a workspace.",
    ],
  ],
  positional_field_in_object_pattern: [
    [
      "Patterns de objeto só podem usar campos nomeados.",
      "Object patterns can only use named fields.",
    ],
  ],
  positional_super_formal_parameter_with_positional_argument: [
    [
      "Parâmetros `super.` posicionais não podem ser usados quando a chamada ao construtor da superclasse tem um argumento posicional.",
      "Positional super parameters can't be used when the super constructor invocation has a positional argument.",
    ],
  ],
  prefix_collides_with_top_level_member: [
    [
      "O nome `{0}` já é um prefixo de import e não pode ser o nome de um elemento de topo.",
      "The name '{0}' is already used as an import prefix and can't be used to name a top-level element.",
    ],
  ],
  prefix_identifier_not_followed_by_dot: [
    [
      "O nome `{0}` é um prefixo de import, então precisa ser seguido de `.`.",
      "The name '{0}' refers to an import prefix, so it must be followed by '.'.",
    ],
  ],
  prefix_shadowed_by_local_declaration: [
    [
      "O prefixo `{0}` não pode ser usado aqui, porque uma declaração local tem o mesmo nome.",
      "The prefix '{0}' can't be used here because it's shadowed by a local declaration.",
    ],
  ],
  primary_constructor_cannot_redirect: [
    [
      "Um primary constructor não pode redirecionar para outro construtor.",
      "A primary constructor can't be a redirecting constructor.",
    ],
  ],
  private_collision_in_mixin_application: [
    [
      "O nome privado `{0}`, definido por `{1}`, conflita com o mesmo nome definido por `{2}`.",
      "The private name '{0}', defined by '{1}', conflicts with the same name defined by '{2}'.",
    ],
  ],
  private_named_non_field_parameter: [
    [
      "Parâmetros nomeados que não se referem a variáveis de instância não podem começar com `_`.",
      "Named parameters that don't refer to instance variables can't start with underscore.",
    ],
  ],
  private_named_parameter_duplicate_public_name: [
    [
      "O nome público correspondente, `{0}`, já é o nome de outro parâmetro.",
      "The corresponding public name '{0}' is already the name of another parameter.",
    ],
  ],
  private_named_parameter_without_public_name: [
    [
      "Um parâmetro nomeado privado precisa virar um identificador público quando se tira o `_` do começo.",
      "A private named parameter must be a public identifier after removing the leading underscore.",
    ],
  ],
  private_optional_parameter: [
    [
      "Parâmetros nomeados não podem começar com `_`.",
      "Named parameters can't start with an underscore.",
    ],
  ],
  private_setter: [
    [
      "O setter `{0}` é privado e não pode ser acessado fora da biblioteca que o declara.",
      "The setter '{0}' is private and can't be accessed outside the library that declares it.",
    ],
  ],
  read_potentially_unassigned_final: [
    [
      "A variável `final` `{0}` não pode ser lida, porque pode ainda não ter recebido valor neste ponto.",
      "The final variable '{0}' can't be read because it's potentially unassigned at this point.",
    ],
  ],
  record_literal_one_positional_no_trailing_comma: [
    [
      "Um record literal com exatamente um campo posicional precisa de vírgula final.",
      "A record literal with exactly one positional field requires a trailing comma.",
    ],
  ],
  record_type_one_positional_no_trailing_comma: [
    [
      "Um tipo record com exatamente um campo posicional precisa de vírgula final.",
      "A record type with exactly one positional field requires a trailing comma.",
    ],
  ],
  recursive_compile_time_constant: [
    [
      "A expressão constante depende de si mesma.",
      "The compile-time constant expression depends on itself.",
    ],
  ],
  recursive_constructor_redirect: [
    [
      "Construtores não podem redirecionar para si mesmos, nem direta nem indiretamente.",
      "Constructors can't redirect to themselves either directly or indirectly.",
    ],
  ],
  recursive_include_file: [
    [
      "O arquivo incluído `{0}` em `{1}` inclui a si mesmo, em recursão.",
      "The include file '{0}' in '{1}' includes itself recursively.",
    ],
    [
      "A URI `{0}`, incluída em `{1}`, inclui `{1}` de volta, criando uma referência circular.",
      "The URI '{0}' included in '{1}' includes '{1}', creating a circular reference.",
    ],
  ],
  recursive_interface_inheritance: [
    [
      "`{0}` não pode ser superinterface de si mesmo: {1}.",
      "'{0}' can't be a superinterface of itself: {1}.",
    ],
    ["`{0}` não pode estender a si mesmo.", "'{0}' can't extend itself."],
    ["`{0}` não pode implementar a si mesmo.", "'{0}' can't implement itself."],
    [
      "`{0}` não pode usar a si mesmo como restrição de superclasse.",
      "'{0}' can't use itself as a superclass constraint.",
    ],
    ["`{0}` não pode usar a si mesmo como mixin.", "'{0}' can't use itself as a mixin."],
  ],
  redeclare_on_non_redeclaring_member: [
    [
      "Este {0} não redeclara um {0} de uma superinterface.",
      "The {0} doesn't redeclare a {0} declared in a superinterface.",
    ],
  ],
  redirect_generative_to_missing_constructor: [
    [
      "O construtor `{0}` não foi encontrado em `{1}`.",
      "The constructor '{0}' couldn't be found in '{1}'.",
    ],
  ],
  redirect_generative_to_non_generative_constructor: [
    [
      "Construtores generativos não podem redirecionar para um construtor factory.",
      "Generative constructors can't redirect to a factory constructor.",
    ],
  ],
  redirect_to_abstract_class_constructor: [
    [
      "O construtor que redireciona, `{0}`, não pode redirecionar para um construtor da classe abstrata `{1}`.",
      "The redirecting constructor '{0}' can't redirect to a constructor of the abstract class '{1}'.",
    ],
  ],
  redirect_to_invalid_function_type: [
    [
      "O construtor de destino `{0}` tem parâmetros incompatíveis com `{1}`.",
      "The redirected constructor '{0}' has incompatible parameters with '{1}'.",
    ],
  ],
  redirect_to_invalid_return_type: [
    [
      "O tipo de retorno `{0}` do construtor de destino não é subtipo de `{1}`.",
      "The return type '{0}' of the redirected constructor isn't a subtype of '{1}'.",
    ],
  ],
  redirect_to_missing_constructor: [
    [
      "O construtor `{0}` não foi encontrado em `{1}`.",
      "The constructor '{0}' couldn't be found in '{1}'.",
    ],
  ],
  redirect_to_non_class: [
    [
      "O nome `{0}` não é um tipo e não pode ser usado como destino de um construtor que redireciona.",
      "The name '{0}' isn't a type and can't be used in a redirected constructor.",
    ],
  ],
  redirect_to_non_const_constructor: [
    [
      "Um construtor `const` que redireciona não pode redirecionar para um construtor não constante.",
      "A constant redirecting constructor can't redirect to a non-constant constructor.",
    ],
  ],
  redirect_to_type_alias_expands_to_type_parameter: [
    [
      "Um construtor que redireciona não pode redirecionar para um type alias que expande para um parâmetro de tipo.",
      "A redirecting constructor can't redirect to a type alias that expands to a type parameter.",
    ],
  ],
  referenced_before_declaration: [
    [
      "A variável local `{0}` não pode ser usada antes de ser declarada.",
      "Local variable '{0}' can't be referenced before it is declared.",
    ],
  ],
  refutable_pattern_in_irrefutable_context: [
    [
      "Patterns refutáveis não podem ser usados num contexto irrefutável.",
      "Refutable patterns can't be used in an irrefutable context.",
    ],
  ],
  relational_pattern_operand_type_not_assignable: [
    [
      "O tipo da expressão constante, `{0}`, não pode ser atribuído ao tipo do parâmetro, `{1}`, do operador `{2}`.",
      "The constant expression type '{0}' is not assignable to the parameter type '{1}' of the '{2}' operator.",
    ],
  ],
  relational_pattern_operator_return_type_not_assignable_to_bool: [
    [
      "O tipo de retorno dos operadores usados em patterns relacionais precisa ser atribuível a `bool`.",
      "The return type of operators used in relational patterns must be assignable to 'bool'.",
    ],
  ],
  removed_lint: [["`{0}` foi removida no Dart `{1}`", "'{0}' was removed in Dart '{1}'"]],
  removed_lint_use: [["`{0}` foi removida no Dart `{1}`", "'{0}' was removed in Dart '{1}'"]],
  rest_element_in_map_pattern: [
    [
      "Um pattern de map não pode ter um elemento rest (`...`).",
      "A map pattern can't contain a rest pattern.",
    ],
  ],
  rethrow_outside_catch: [
    [
      "Um `rethrow` precisa estar dentro de um `catch`.",
      "A rethrow must be inside of a catch clause.",
    ],
  ],
  return_in_generative_constructor: [
    ["Construtores não podem devolver valores.", "Constructors can't return values."],
  ],
  return_in_generator: [
    [
      "Uma função geradora (`async*` ou `sync*`) não pode devolver valor com `return`.",
      "Can't return a value from a generator function that uses the 'async*' or 'sync*' modifier.",
    ],
  ],
  return_of_do_not_store: [
    [
      "`{0}` tem a anotação `doNotStore` e não deveria ser devolvido, a menos que `{1}` também tenha a anotação.",
      "'{0}' is annotated with 'doNotStore' and shouldn't be returned unless '{1}' is also annotated.",
    ],
  ],
  return_of_invalid_type_from_closure: [
    [
      "O tipo devolvido, `{0}`, não pode ser devolvido por uma função `{1}`, como exige o contexto da closure.",
      "The returned type '{0}' isn't returnable from a '{1}' function, as required by the closure's context.",
    ],
  ],
  return_without_value: [
    ["Falta o valor depois do `return`.", "The return value is missing after 'return'."],
  ],
  sdk_version_as_expression_in_const_context: [
    [
      "Expressões `as` em contexto constante só existem a partir da versão 2.3.2, mas este código precisa rodar em versões anteriores.",
      "The use of an as expression in a constant expression wasn't supported until version 2.3.2, but this code is required to be able to run on earlier versions.",
    ],
  ],
  sdk_version_async_exported_from_core: [
    [
      "A classe `{0}` só passou a ser exportada por `dart:core` na versão 2.1, mas este código precisa rodar em versões anteriores.",
      "The class '{0}' wasn't exported from 'dart:core' until version 2.1, but this code is required to be able to run on earlier versions.",
    ],
  ],
  sdk_version_bool_operator_in_const_context: [
    [
      "O operador `{0}` com operandos `bool` em contexto constante só existe a partir da versão 2.3.2, mas este código precisa rodar em versões anteriores.",
      "The use of the operator '{0}' for 'bool' operands in a constant context wasn't supported until version 2.3.2, but this code is required to be able to run on earlier versions.",
    ],
  ],
  sdk_version_constructor_tearoffs: [
    [
      "Tear-off de construtor exige o recurso de linguagem `constructor-tearoffs`.",
      "Tearing off a constructor requires the 'constructor-tearoffs' language feature.",
    ],
  ],
  sdk_version_eq_eq_operator_in_const_context: [
    [
      "O operador `==` com tipos não primitivos em contexto constante só existe a partir da versão 2.3.2, mas este código precisa rodar em versões anteriores.",
      "Using the operator '==' for non-primitive types wasn't supported until version 2.3.2, but this code is required to be able to run on earlier versions.",
    ],
  ],
  sdk_version_extension_methods: [
    [
      "Extension methods só existem a partir da versão 2.6.0, mas este código precisa rodar em versões anteriores.",
      "Extension methods weren't supported until version 2.6.0, but this code is required to be able to run on earlier versions.",
    ],
  ],
  sdk_version_gt_gt_gt_operator: [
    [
      "O operador `>>>` só existe a partir da versão 2.14.0, mas este código precisa rodar em versões anteriores.",
      "The operator '>>>' wasn't supported until version 2.14.0, but this code is required to be able to run on earlier versions.",
    ],
  ],
  sdk_version_is_expression_in_const_context: [
    [
      "Expressões `is` em contexto constante só existem a partir da versão 2.3.2, mas este código precisa rodar em versões anteriores.",
      "The use of an is expression in a constant context wasn't supported until version 2.3.2, but this code is required to be able to run on earlier versions.",
    ],
  ],
  sdk_version_never: [
    [
      "O tipo `Never` só existe a partir da versão 2.12.0, mas este código precisa rodar em versões anteriores.",
      "The type 'Never' wasn't supported until version 2.12.0, but this code is required to be able to run on earlier versions.",
    ],
  ],
  sdk_version_set_literal: [
    [
      "Literais de set só existem a partir da versão 2.2, mas este código precisa rodar em versões anteriores.",
      "Set literals weren't supported until version 2.2, but this code is required to be able to run on earlier versions.",
    ],
  ],
  sdk_version_ui_as_code: [
    [
      "Os elementos `for`, `if` e spread só existem a partir da versão 2.3.0, mas este código precisa rodar em versões anteriores.",
      "The for, if, and spread elements weren't supported until version 2.3.0, but this code is required to be able to run on earlier versions.",
    ],
  ],
  sdk_version_ui_as_code_in_const_context: [
    [
      "Os elementos `if` e spread em expressões constantes só existem a partir da versão 2.5.0, mas este código precisa rodar em versões anteriores.",
      "The if and spread elements weren't supported in constant expressions until version 2.5.0, but this code is required to be able to run on earlier versions.",
    ],
  ],
  set_element_type_not_assignable: [
    [
      "O tipo do elemento, `{0}`, não pode ser atribuído ao tipo do set, `{1}`.",
      "The element type '{0}' can't be assigned to the set type '{1}'.",
    ],
  ],
  shared_deferred_prefix: [
    [
      "O prefixo de um import deferred não pode ser usado em outras diretivas de import.",
      "The prefix of a deferred import can't be used in other import directives.",
    ],
  ],
  size_annotation_dimensions: [
    [
      "Um `Array` precisa ter uma anotação `Array` que corresponda às dimensões.",
      "'Array's must have an 'Array' annotation that matches the dimensions.",
    ],
  ],
  static_access_to_instance_member: [
    [
      "O membro de instância `{0}` não pode ser acessado de forma estática.",
      "Instance member '{0}' can't be accessed using static access.",
    ],
  ],
  subtype_of_base_or_final_is_not_base_final_or_sealed: [
    [
      "O mixin `{0}` precisa ser `base`, porque o supertipo `{1}` é `base`.",
      "The mixin '{0}' must be 'base' because the supertype '{1}' is 'base'.",
    ],
    [
      "O mixin `{0}` precisa ser `base`, porque o supertipo `{1}` é `final`.",
      "The mixin '{0}' must be 'base' because the supertype '{1}' is 'final'.",
    ],
    [
      "O tipo `{0}` precisa ser `base`, `final` ou `sealed`, porque o supertipo `{1}` é `base`.",
      "The type '{0}' must be 'base', 'final' or 'sealed' because the supertype '{1}' is 'base'.",
    ],
    [
      "O tipo `{0}` precisa ser `base`, `final` ou `sealed`, porque o supertipo `{1}` é `final`.",
      "The type '{0}' must be 'base', 'final' or 'sealed' because the supertype '{1}' is 'final'.",
    ],
  ],
  subtype_of_deferred_class: [
    [
      "Classes e mixins não podem implementar classes deferred.",
      "Classes and mixins can't implement deferred classes.",
    ],
    [
      "Classes não podem aplicar classes deferred com `with`.",
      "Classes can't mixin deferred classes.",
    ],
    ["Classes não podem estender classes deferred.", "Classes can't extend deferred classes."],
  ],
  subtype_of_disallowed_type: [
    ["Classes não podem estender `{0}`.", "Classes can't extend '{0}'."],
    ["Classes não podem aplicar `{0}` com `with`.", "Classes can't mixin '{0}'."],
    [
      "`{0}` não pode ser usado como restrição de superclasse.",
      "'{0}' can't be used as a superclass constraint.",
    ],
    ["Classes e mixins não podem implementar `{0}`.", "Classes and mixins can't implement '{0}'."],
  ],
  subtype_of_ffi_class: [
    ["A classe `{0}` não pode estender `{1}`.", "The class '{0}' can't extend '{1}'."],
    ["A classe `{0}` não pode implementar `{1}`.", "The class '{0}' can't implement '{1}'."],
    ["A classe `{0}` não pode aplicar `{1}` com `with`.", "The class '{0}' can't mix in '{1}'."],
  ],
  subtype_of_struct_class: [
    [
      "A classe `{0}` não pode estender `{1}`, porque `{1}` é subtipo de `Struct`, `Union` ou `AbiSpecificInteger`.",
      "The class '{0}' can't extend '{1}' because '{1}' is a subtype of 'Struct', 'Union', or 'AbiSpecificInteger'.",
    ],
    [
      "A classe `{0}` não pode implementar `{1}`, porque `{1}` é subtipo de `Struct`, `Union` ou `AbiSpecificInteger`.",
      "The class '{0}' can't implement '{1}' because '{1}' is a subtype of 'Struct', 'Union', or 'AbiSpecificInteger'.",
    ],
    [
      "A classe `{0}` não pode aplicar `{1}` com `with`, porque `{1}` é subtipo de `Struct`, `Union` ou `AbiSpecificInteger`.",
      "The class '{0}' can't mix in '{1}' because '{1}' is a subtype of 'Struct', 'Union', or 'AbiSpecificInteger'.",
    ],
  ],
  super_formal_parameter_type_is_not_subtype_of_associated: [
    [
      "O tipo `{0}` deste parâmetro não é subtipo do tipo `{1}` do parâmetro correspondente no construtor da superclasse.",
      "The type '{0}' of this parameter isn't a subtype of the type '{1}' of the associated super constructor parameter.",
    ],
  ],
  super_formal_parameter_without_associated_named: [
    [
      "Este parâmetro nomeado `super.` não existe no construtor da superclasse.",
      "No associated named super constructor parameter.",
    ],
  ],
  super_formal_parameter_without_associated_positional: [
    [
      "Este parâmetro posicional `super.` não existe no construtor da superclasse.",
      "No associated positional super constructor parameter.",
    ],
  ],
  super_in_enum_constructor: [
    [
      "O construtor de um enum não pode chamar `super` no initializer list.",
      "The enum constructor can't have a 'super' initializer.",
    ],
  ],
  super_in_extension: [
    [
      "A palavra `super` não pode ser usada numa extension, porque uma extension não tem superclasse.",
      "The 'super' keyword can't be used in an extension because an extension doesn't have a superclass.",
    ],
  ],
  super_in_extension_type: [
    [
      "A palavra `super` não pode ser usada num extension type, porque um extension type não tem superclasse.",
      "The 'super' keyword can't be used in an extension type because an extension type doesn't have a superclass.",
    ],
  ],
  super_in_invalid_context: [
    ["Contexto inválido para chamar `super`.", "Invalid context for 'super' invocation."],
  ],
  super_in_redirecting_constructor: [
    [
      "Um construtor que redireciona não pode chamar `super` no initializer list.",
      "The redirecting constructor can't have a 'super' initializer.",
    ],
  ],
  super_invocation_not_last: [
    [
      "A chamada ao construtor da superclasse precisa ser a última do initializer list: `{0}`.",
      "The superconstructor call must be last in an initializer list: '{0}'.",
    ],
    [
      "A chamada ao construtor da superclasse precisa ser a última do initializer list.",
      "The superconstructor call must be last in an initializer list.",
    ],
  ],
  supertype_expands_to_type_parameter: [
    [
      "Um type alias que expande para um parâmetro de tipo não pode ser usado como superclasse.",
      "A type alias that expands to a type parameter can't be used as a superclass.",
    ],
    [
      "Um type alias que expande para um parâmetro de tipo não pode ser usado como restrição de superclasse.",
      "A type alias that expands to a type parameter can't be used as a superclass constraint.",
    ],
    [
      "Um type alias que expande para um parâmetro de tipo não pode ser aplicado com `with`.",
      "A type alias that expands to a type parameter can't be mixed in.",
    ],
    [
      "Um type alias que expande para um parâmetro de tipo não pode ser implementado.",
      "A type alias that expands to a type parameter can't be implemented.",
    ],
  ],
  switch_case_completes_normally: [
    [
      "O `case` não deveria terminar sem `break`, `return` ou `throw`.",
      "The 'case' shouldn't complete normally.",
    ],
  ],
  switch_expression_not_assignable: [
    [
      "O tipo `{0}` da expressão do `switch` não pode ser atribuído ao tipo `{1}` das expressões dos `case`.",
      "Type '{0}' of the switch expression isn't assignable to the type '{1}' of case expressions.",
    ],
  ],
  tearoff_of_generative_constructor_of_abstract_class: [
    [
      "Não dá para fazer tear-off de um construtor generativo de uma classe abstrata.",
      "A generative constructor of an abstract class can't be torn off.",
    ],
  ],
  text_direction_code_point_in_comment: [
    [
      "O code point Unicode `U+{0}` faz o texto aparecer diferente de como o compilador o interpreta.",
      "The Unicode code point 'U+{0}' changes the appearance of text from how it's interpreted by the compiler.",
    ],
  ],
  text_direction_code_point_in_literal: [
    [
      "O code point Unicode `U+{0}` faz o texto aparecer diferente de como o compilador o interpreta.",
      "The Unicode code point 'U+{0}' changes the appearance of text from how it's interpreted by the compiler.",
    ],
  ],
  throw_of_invalid_type: [
    [
      "O tipo `{0}` da expressão lançada precisa ser atribuível a `Object`.",
      "The type '{0}' of the thrown expression must be assignable to 'Object'.",
    ],
  ],
  top_level_cycle: [
    [
      "O tipo de `{0}` não pode ser inferido, porque depende de si mesmo pelo ciclo: {1}.",
      "The type of '{0}' can't be inferred because it depends on itself through the cycle: {1}.",
    ],
  ],
  type_alias_cannot_reference_itself: [
    [
      "Typedefs não podem referenciar a si mesmos, nem direta nem por outro typedef.",
      "Typedefs can't reference themselves directly or recursively via another typedef.",
    ],
  ],
  type_annotation_deferred_class: [
    [
      "O tipo deferred `{0}` não pode ser usado numa declaração, cast ou teste de tipo.",
      "The deferred type '{0}' can't be used in a declaration, cast, or type test.",
    ],
  ],
  type_check_with_null: [
    [
      "Para testar se não é nulo, use `!= null`.",
      "Tests for non-null should be done with '!= null'.",
    ],
    ["Para testar se é nulo, use `== null`.", "Tests for null should be done with '== null'."],
  ],
  type_parameter_referenced_by_static: [
    [
      "Membros estáticos não podem referenciar parâmetros de tipo da classe.",
      "Static members can't reference type parameters of the class.",
    ],
  ],
  type_parameter_supertype_of_its_bound: [
    [
      "`{0}` não pode ser supertipo do seu limite superior.",
      "'{0}' can't be a supertype of its upper bound.",
    ],
  ],
  type_test_with_non_type: [
    [
      "O nome `{0}` não é um tipo e não pode ser usado numa expressão `is`.",
      "The name '{0}' isn't a type and can't be used in an 'is' expression.",
    ],
  ],
  type_test_with_undefined_name: [
    [
      "O nome `{0}` não está definido, então não pode ser usado numa expressão `is`.",
      "The name '{0}' isn't defined, so it can't be used in an 'is' expression.",
    ],
  ],
  unawaited_return_in_try_block: [
    [
      "Um `Future` está sendo devolvido sem `await` dentro de um `try`.",
      "Returning a 'Future' without 'await' inside a try block.",
    ],
  ],
  undefined_annotation: [
    [
      "O nome `{0}`, usado como anotação, não está definido.",
      "Undefined name '{0}' used as an annotation.",
    ],
  ],
  undefined_constructor_in_initializer: [
    [
      "A classe `{0}` não tem um construtor chamado `{1}`.",
      "The class '{0}' doesn't have a constructor named '{1}'.",
    ],
    [
      "A classe `{0}` não tem um construtor sem nome.",
      "The class '{0}' doesn't have an unnamed constructor.",
    ],
  ],
  undefined_enum_constant: [
    [
      "Não existe uma constante chamada `{0}` em `{1}`.",
      "There's no constant named '{0}' in '{1}'.",
    ],
  ],
  undefined_enum_constructor: [
    [
      "O enum não tem um construtor chamado `{0}`.",
      "The enum doesn't have a constructor named '{0}'.",
    ],
    ["O enum não tem um construtor sem nome.", "The enum doesn't have an unnamed constructor."],
  ],
  undefined_extension_getter: [
    [
      "O getter `{0}` não está definido na extension `{1}`.",
      "The getter '{0}' isn't defined for the extension '{1}'.",
    ],
  ],
  undefined_extension_method: [
    [
      "O método `{0}` não está definido na extension `{1}`.",
      "The method '{0}' isn't defined for the extension '{1}'.",
    ],
  ],
  undefined_extension_operator: [
    [
      "O operador `{0}` não está definido na extension `{1}`.",
      "The operator '{0}' isn't defined for the extension '{1}'.",
    ],
  ],
  undefined_extension_setter: [
    [
      "O setter `{0}` não está definido na extension `{1}`.",
      "The setter '{0}' isn't defined for the extension '{1}'.",
    ],
  ],
  undefined_function: [["A função `{0}` não está definida.", "The function '{0}' isn't defined."]],
  undefined_hidden_name: [
    [
      "A biblioteca `{0}` não exporta um membro com o nome escondido `{1}`.",
      "The library '{0}' doesn't export a member with the hidden name '{1}'.",
    ],
  ],
  undefined_identifier_await: [
    [
      "O nome `await` não está definido num corpo de função sem `async`.",
      "Undefined name 'await' in function body not marked with 'async'.",
    ],
  ],
  undefined_lint: [
    ["`{0}` não é uma regra de lint conhecida.", "'{0}' is not a recognized lint rule."],
    ["`{0}` não é uma regra de lint conhecida.", "'{0}' isn't a recognized lint rule."],
  ],
  undefined_named_parameter: [
    ["O parâmetro nomeado `{0}` não existe.", "The named parameter '{0}' isn't defined."],
    [
      "Na chamada, o parâmetro nomeado `_{0}` deveria usar o nome público correspondente, `{0}`.",
      "The named parameter '_{0}' should use the corresponding public name '{0}' at the callsite.",
    ],
  ],
  undefined_operator: [
    [
      "O operador `{0}` não está definido para o tipo `{1}`.",
      "The operator '{0}' isn't defined for the type '{1}'.",
    ],
  ],
  undefined_prefixed_name: [
    [
      "O nome `{0}` é usado pelo prefixo `{1}`, mas não está definido em nenhuma biblioteca importada com esse prefixo.",
      "The name '{0}' is being referenced through the prefix '{1}', but it isn't defined in any of the libraries imported using that prefix.",
    ],
  ],
  undefined_referenced_parameter: [
    [
      "O parâmetro `{0}` não está definido em `{1}`.",
      "The parameter '{0}' isn't defined by '{1}'.",
    ],
  ],
  undefined_shown_name: [
    [
      "A biblioteca `{0}` não exporta um membro com o nome mostrado `{1}`.",
      "The library '{0}' doesn't export a member with the shown name '{1}'.",
    ],
  ],
  undefined_super_member: [
    [
      "O getter `{0}` não está definido em nenhuma superclasse de `{1}`.",
      "The getter '{0}' isn't defined in a superclass of '{1}'.",
    ],
    [
      "O método `{0}` não está definido em nenhuma superclasse de `{1}`.",
      "The method '{0}' isn't defined in a superclass of '{1}'.",
    ],
    [
      "O operador `{0}` não está definido em nenhuma superclasse de `{1}`.",
      "The operator '{0}' isn't defined in a superclass of '{1}'.",
    ],
    [
      "O setter `{0}` não está definido em nenhuma superclasse de `{1}`.",
      "The setter '{0}' isn't defined in a superclass of '{1}'.",
    ],
  ],
  unknown_platform: [
    ["A plataforma `{0}` não é reconhecida.", "The platform '{0}' is not a recognized platform."],
  ],
  unnecessary_cast_pattern: [["Pattern de cast desnecessário.", "Unnecessary cast pattern."]],
  unnecessary_dev_dependency: [
    [
      "A dev dependency de {0} é desnecessária, porque o pacote também está nas dependências normais.",
      "The dev dependency on {0} is unnecessary because there is also a normal dependency on that package.",
    ],
  ],
  unnecessary_nan_comparison: [
    [
      "Um `double` nunca é igual a `double.nan`, então a condição é sempre `false`.",
      "A double can't equal 'double.nan', so the condition is always 'false'.",
    ],
    [
      "Um `double` nunca é igual a `double.nan`, então a condição é sempre `true`.",
      "A double can't equal 'double.nan', so the condition is always 'true'.",
    ],
  ],
  unnecessary_no_such_method: [
    ["Declaração de `noSuchMethod` desnecessária.", "Unnecessary 'noSuchMethod' declaration."],
  ],
  unnecessary_non_null_assertion: [
    [
      "O `!` não tem efeito, porque o receptor não pode ser `null`.",
      "The '!' will have no effect because the receiver can't be null.",
    ],
  ],
  unnecessary_null_assert_pattern: [
    [
      "O pattern null-assert não tem efeito, porque o tipo comparado não é nullable.",
      "The null-assert pattern will have no effect because the matched type isn't nullable.",
    ],
  ],
  unnecessary_null_check_pattern: [
    [
      "O pattern null-check não tem efeito, porque o tipo comparado não é nullable.",
      "The null-check pattern will have no effect because the matched type isn't nullable.",
    ],
  ],
  unnecessary_null_comparison: [
    [
      "O operando nunca pode ser `null`, então a condição é sempre `false`.",
      "The operand must be 'null', so the condition is always 'false'.",
    ],
    [
      "O operando sempre é `null`, então a condição é sempre `true`.",
      "The operand must be 'null', so the condition is always 'true'.",
    ],
    [
      "O operando nunca pode ser `null`, então a condição é sempre `false`.",
      "The operand can't be 'null', so the condition is always 'false'.",
    ],
    [
      "O operando nunca pode ser `null`, então a condição é sempre `true`.",
      "The operand can't be 'null', so the condition is always 'true'.",
    ],
  ],
  unnecessary_question_mark: [
    [
      "O `?` é desnecessário, porque `{0}` já é nullable sem ele.",
      "The '?' is unnecessary because '{0}' is nullable without it.",
    ],
  ],
  unnecessary_set_literal: [
    [
      "As chaves envolvem a expressão num literal de set sem necessidade.",
      "Braces unnecessarily wrap this expression in a set literal.",
    ],
  ],
  unnecessary_wildcard_pattern: [
    ["Pattern wildcard (`_`) desnecessário.", "Unnecessary wildcard pattern."],
  ],
  unqualified_reference_to_non_local_static_member: [
    [
      "Membros estáticos de supertipos precisam ser qualificados pelo nome do tipo que os declara.",
      "Static members from supertypes must be qualified by the name of the defining type.",
    ],
  ],
  unqualified_reference_to_static_member_of_extended_type: [
    [
      "Membros estáticos do tipo estendido ou de uma superclasse dele precisam ser qualificados pelo nome do tipo que os declara.",
      "Static members from the extended type or one of its superclasses must be qualified by the name of the defining type.",
    ],
  ],
  unreachable_switch_case: [
    ["Este `case` já é coberto pelos anteriores.", "This case is covered by the previous cases."],
  ],
  unreachable_switch_default: [
    [
      "Este `default` já é coberto pelos `case` anteriores.",
      "This default clause is covered by the previous cases.",
    ],
  ],
  unrecognized_error_code: [
    ["`{0}` não é um código de erro conhecido.", "'{0}' isn't a recognized error code."],
    [
      "`{0}` não é um código de diagnóstico conhecido.",
      "'{0}' isn't a recognized diagnostic code.",
    ],
  ],
  unsupported_option: [
    ["A opção `{1}` não é aceita por `{0}`.", "The option '{1}' isn't supported by '{0}'."],
  ],
  unsupported_value: [
    ["O valor `{1}` não é aceito por `{0}`.", "The value '{1}' isn't supported by '{0}'."],
  ],
  unused_field_from_primary_constructor: [
    ["O valor do campo `{0}` não é usado.", "The value of the field '{0}' isn't used."],
  ],
  unused_label: [["O label `{0}` não é usado.", "The label '{0}' isn't used."]],
  uri_does_not_exist_in_doc_import: [
    ["O destino da URI não existe: `{0}`.", "Target of URI doesn't exist: '{0}'."],
  ],
  uri_has_not_been_generated: [
    [
      "O destino da URI ainda não foi gerado: `{0}`.",
      "Target of URI hasn't been generated: '{0}'.",
    ],
  ],
  uri_with_interpolation: [
    ["URIs não podem usar interpolação de string.", "URIs can't use string interpolation."],
  ],
  use_of_native_extension: [
    [
      "Extensões nativas do Dart estão obsoletas e não existem a partir do Dart 2.15.",
      "Dart native extensions are deprecated and aren't available in Dart 2.15.",
    ],
  ],
  values_declaration_in_enum: [
    [
      "Um membro chamado `values` não pode ser declarado num enum.",
      "A member named 'values' can't be declared in an enum.",
    ],
  ],
  variable_length_array_not_last: [
    [
      "Um `Array` de tamanho variável só pode ser o último campo de uma struct.",
      "Variable length 'Array's must only occur as the last field of Structs.",
    ],
  ],
  variable_pattern_keyword_in_declaration_context: [
    [
      "Patterns de variável num contexto de declaração não podem usar `var` nem `final`.",
      "Variable patterns in declaration context can't specify 'var' or 'final' keyword.",
    ],
  ],
  variable_type_mismatch: [
    [
      "Um valor do tipo `{0}` não pode ser atribuído a uma variável `const` do tipo `{1}`.",
      "A value of type '{0}' can't be assigned to a const variable of type '{1}'.",
    ],
  ],
  workspace_field_not_list: [
    [
      "O campo `workspace` precisa ser uma lista de caminhos relativos de arquivos.",
      "The value of the 'workspace' field is required to be a list of relative file paths.",
    ],
  ],
  workspace_value_not_string: [
    [
      "As entradas do workspace precisam ser caminhos de pasta (strings).",
      "Workspace entries are required to be directory paths (strings).",
    ],
  ],
  workspace_value_not_subdirectory: [
    [
      "Os valores de workspace precisam ser o caminho relativo de uma subpasta de `{0}`.",
      "Workspace values must be a relative path of a subdirectory of '{0}'.",
    ],
  ],
  wrong_number_of_parameters_for_operator: [
    [
      "O operador `{0}` deveria declarar exatamente {1} parâmetros, mas foram encontrados {2}.",
      "Operator '{0}' should declare exactly {1} parameters, but {2} found.",
    ],
    [
      "O operador `-` deveria declarar 0 ou 1 parâmetro, mas foram encontrados {0}.",
      "Operator '-' should declare 0 or 1 parameter, but {0} found.",
    ],
  ],
  wrong_number_of_parameters_for_setter: [
    [
      "Setters precisam declarar exatamente um parâmetro posicional obrigatório.",
      "Setters must declare exactly one required positional parameter.",
    ],
  ],
  wrong_number_of_type_arguments_constructor: [
    [
      "O construtor `{0}.{1}` não tem parâmetros de tipo.",
      "The constructor '{0}.{1}' doesn't have type parameters.",
    ],
    [
      "O construtor `{0}.{1}` não tem parâmetros de tipo.",
      "The constructor '{0}.{1}` doesn't have type parameters.",
    ],
    [
      "O dot shorthand aponta para o construtor `{0}.{1}`, e chamadas de construtor por dot shorthand não aceitam argumentos de tipo.",
      "The dot shorthand resolves to the constructor '{0}.{1}', and type parameters can't be applied to dot shorthand constructor invocations.",
    ],
  ],
  wrong_number_of_type_arguments_element: [
    [
      "`{1}` ({0}) é declarado com {2} parâmetros de tipo, mas foram passados {3} argumentos de tipo.",
      "The {0} '{1}' is declared with {2} type parameters, but {3} type arguments are given.",
    ],
  ],
  wrong_number_of_type_arguments_enum: [
    [
      "O enum é declarado com {0} parâmetros de tipo, mas foram passados {1} argumentos de tipo.",
      "The enum is declared with {0} type parameters, but {1} type arguments were given.",
    ],
  ],
  wrong_number_of_type_arguments_extension: [
    [
      "A extension `{0}` é declarada com {1} parâmetros de tipo, mas foram passados {2} argumentos de tipo.",
      "The extension '{0}' is declared with {1} type parameters, but {2} type arguments were given.",
    ],
  ],
  wrong_number_of_type_arguments_method: [
    [
      "O método `{0}` é declarado com {1} parâmetros de tipo, mas foram passados {2} argumentos de tipo.",
      "The method '{0}' is declared with {1} type parameters, but {2} type arguments are given.",
    ],
  ],
  yield_in_non_generator: [
    [
      "`yield*` precisa estar numa função geradora (`async*` ou `sync*`).",
      "Yield-each statements must be in a generator function (one marked with either 'async*' or 'sync*').",
    ],
    [
      "`yield` precisa estar numa função geradora (`async*` ou `sync*`).",
      "Yield statements must be in a generator function (one marked with either 'async*' or 'sync*').",
    ],
  ],
  yield_of_invalid_type: [
    [
      "O tipo `{0}`, dado pela expressão do `yield*`, precisa ser atribuível a `{1}`.",
      "The type '{0}' implied by the 'yield*' expression must be assignable to '{1}'.",
    ],
    [
      "Um valor do tipo `{0}` emitido por `yield` precisa ser atribuível a `{1}`.",
      "A yielded value of type '{0}' must be assignable to '{1}'.",
    ],
  ],
};
