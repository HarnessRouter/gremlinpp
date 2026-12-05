
import { AbstractParseTreeVisitor } from "antlr4ng";


import { QueryListContext } from "./GremlinPPParser.js";
import { QueryContext } from "./GremlinPPParser.js";
import { EmptyQueryContext } from "./GremlinPPParser.js";
import { TraversalSourceContext } from "./GremlinPPParser.js";
import { TransactionPartContext } from "./GremlinPPParser.js";
import { RootTraversalContext } from "./GremlinPPParser.js";
import { TraversalSourceSelfMethodContext } from "./GremlinPPParser.js";
import { TraversalSourceSelfMethod_withBulkContext } from "./GremlinPPParser.js";
import { TraversalSourceSelfMethod_withPathContext } from "./GremlinPPParser.js";
import { TraversalSourceSelfMethod_withSackContext } from "./GremlinPPParser.js";
import { TraversalSourceSelfMethod_withSideEffectContext } from "./GremlinPPParser.js";
import { TraversalSourceSelfMethod_withStrategiesContext } from "./GremlinPPParser.js";
import { TraversalSourceSelfMethod_withoutStrategiesContext } from "./GremlinPPParser.js";
import { TraversalSourceSelfMethod_withContext } from "./GremlinPPParser.js";
import { TraversalSourceSpawnMethodContext } from "./GremlinPPParser.js";
import { TraversalSourceSpawnMethod_addEContext } from "./GremlinPPParser.js";
import { TraversalSourceSpawnMethod_addVContext } from "./GremlinPPParser.js";
import { TraversalSourceSpawnMethod_EContext } from "./GremlinPPParser.js";
import { TraversalSourceSpawnMethod_VContext } from "./GremlinPPParser.js";
import { TraversalSourceSpawnMethod_injectContext } from "./GremlinPPParser.js";
import { TraversalSourceSpawnMethod_ioContext } from "./GremlinPPParser.js";
import { TraversalSourceSpawnMethod_mergeV_MapContext } from "./GremlinPPParser.js";
import { TraversalSourceSpawnMethod_mergeV_TraversalContext } from "./GremlinPPParser.js";
import { TraversalSourceSpawnMethod_mergeE_MapContext } from "./GremlinPPParser.js";
import { TraversalSourceSpawnMethod_mergeE_TraversalContext } from "./GremlinPPParser.js";
import { TraversalSourceSpawnMethod_call_emptyContext } from "./GremlinPPParser.js";
import { TraversalSourceSpawnMethod_call_stringContext } from "./GremlinPPParser.js";
import { TraversalSourceSpawnMethod_call_string_mapContext } from "./GremlinPPParser.js";
import { TraversalSourceSpawnMethod_call_string_traversalContext } from "./GremlinPPParser.js";
import { TraversalSourceSpawnMethod_call_string_map_traversalContext } from "./GremlinPPParser.js";
import { TraversalSourceSpawnMethod_unionContext } from "./GremlinPPParser.js";
import { ChainedTraversalContext } from "./GremlinPPParser.js";
import { NestedTraversalContext } from "./GremlinPPParser.js";
import { TerminatedTraversalContext } from "./GremlinPPParser.js";
import { TraversalMethodContext } from "./GremlinPPParser.js";
import { TraversalMethod_VContext } from "./GremlinPPParser.js";
import { TraversalMethod_EContext } from "./GremlinPPParser.js";
import { TraversalMethod_addE_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_addE_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_addV_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_addV_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_addV_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_aggregate_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_all_PContext } from "./GremlinPPParser.js";
import { TraversalMethod_andContext } from "./GremlinPPParser.js";
import { TraversalMethod_any_PContext } from "./GremlinPPParser.js";
import { TraversalMethod_asContext } from "./GremlinPPParser.js";
import { TraversalMethod_asBoolContext } from "./GremlinPPParser.js";
import { TraversalMethod_asDateContext } from "./GremlinPPParser.js";
import { TraversalMethod_asNumber_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_asNumber_traversalGTypeContext } from "./GremlinPPParser.js";
import { TraversalMethod_asString_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_asString_ScopeContext } from "./GremlinPPParser.js";
import { TraversalMethod_barrier_ConsumerContext } from "./GremlinPPParser.js";
import { TraversalMethod_barrier_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_barrier_intContext } from "./GremlinPPParser.js";
import { TraversalMethod_bothContext } from "./GremlinPPParser.js";
import { TraversalMethod_bothEContext } from "./GremlinPPParser.js";
import { TraversalMethod_bothVContext } from "./GremlinPPParser.js";
import { TraversalMethod_branchContext } from "./GremlinPPParser.js";
import { TraversalMethod_by_ComparatorContext } from "./GremlinPPParser.js";
import { TraversalMethod_by_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_by_FunctionContext } from "./GremlinPPParser.js";
import { TraversalMethod_by_Function_ComparatorContext } from "./GremlinPPParser.js";
import { TraversalMethod_by_OrderContext } from "./GremlinPPParser.js";
import { TraversalMethod_by_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_by_String_ComparatorContext } from "./GremlinPPParser.js";
import { TraversalMethod_by_TContext } from "./GremlinPPParser.js";
import { TraversalMethod_by_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_by_Traversal_ComparatorContext } from "./GremlinPPParser.js";
import { TraversalMethod_call_stringContext } from "./GremlinPPParser.js";
import { TraversalMethod_call_string_mapContext } from "./GremlinPPParser.js";
import { TraversalMethod_call_string_traversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_call_string_map_traversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_capContext } from "./GremlinPPParser.js";
import { TraversalMethod_choose_FunctionContext } from "./GremlinPPParser.js";
import { TraversalMethod_choose_Predicate_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_choose_Predicate_Traversal_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_choose_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_choose_Traversal_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_choose_Traversal_Traversal_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_coalesceContext } from "./GremlinPPParser.js";
import { TraversalMethod_coinContext } from "./GremlinPPParser.js";
import { TraversalMethod_combine_ObjectContext } from "./GremlinPPParser.js";
import { TraversalMethod_concat_Traversal_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_concat_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_conjoin_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_connectedComponentContext } from "./GremlinPPParser.js";
import { TraversalMethod_constantContext } from "./GremlinPPParser.js";
import { TraversalMethod_count_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_count_ScopeContext } from "./GremlinPPParser.js";
import { TraversalMethod_cyclicPathContext } from "./GremlinPPParser.js";
import { TraversalMethod_dateAddContext } from "./GremlinPPParser.js";
import { TraversalMethod_dateDiff_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_dateDiff_DateContext } from "./GremlinPPParser.js";
import { TraversalMethod_dedup_Scope_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_dedup_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_difference_ObjectContext } from "./GremlinPPParser.js";
import { TraversalMethod_discardContext } from "./GremlinPPParser.js";
import { TraversalMethod_disjunct_ObjectContext } from "./GremlinPPParser.js";
import { TraversalMethod_dropContext } from "./GremlinPPParser.js";
import { TraversalMethod_elementContext } from "./GremlinPPParser.js";
import { TraversalMethod_elementMapContext } from "./GremlinPPParser.js";
import { TraversalMethod_emit_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_emit_PredicateContext } from "./GremlinPPParser.js";
import { TraversalMethod_emit_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_fail_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_fail_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_filter_PredicateContext } from "./GremlinPPParser.js";
import { TraversalMethod_filter_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_flatMapContext } from "./GremlinPPParser.js";
import { TraversalMethod_fold_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_fold_Object_BiFunctionContext } from "./GremlinPPParser.js";
import { TraversalMethod_format_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_from_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_from_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_group_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_group_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_groupCount_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_groupCount_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_has_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_has_String_ObjectContext } from "./GremlinPPParser.js";
import { TraversalMethod_has_String_PContext } from "./GremlinPPParser.js";
import { TraversalMethod_has_String_String_ObjectContext } from "./GremlinPPParser.js";
import { TraversalMethod_has_String_String_PContext } from "./GremlinPPParser.js";
import { TraversalMethod_has_T_ObjectContext } from "./GremlinPPParser.js";
import { TraversalMethod_has_T_PContext } from "./GremlinPPParser.js";
import { TraversalMethod_hasId_Object_ObjectContext } from "./GremlinPPParser.js";
import { TraversalMethod_hasId_PContext } from "./GremlinPPParser.js";
import { TraversalMethod_hasKey_PContext } from "./GremlinPPParser.js";
import { TraversalMethod_hasKey_String_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_hasLabel_PContext } from "./GremlinPPParser.js";
import { TraversalMethod_hasLabel_String_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_hasNotContext } from "./GremlinPPParser.js";
import { TraversalMethod_hasValue_Object_ObjectContext } from "./GremlinPPParser.js";
import { TraversalMethod_hasValue_PContext } from "./GremlinPPParser.js";
import { TraversalMethod_idContext } from "./GremlinPPParser.js";
import { TraversalMethod_identityContext } from "./GremlinPPParser.js";
import { TraversalMethod_inContext } from "./GremlinPPParser.js";
import { TraversalMethod_inEContext } from "./GremlinPPParser.js";
import { TraversalMethod_intersect_ObjectContext } from "./GremlinPPParser.js";
import { TraversalMethod_inVContext } from "./GremlinPPParser.js";
import { TraversalMethod_indexContext } from "./GremlinPPParser.js";
import { TraversalMethod_injectContext } from "./GremlinPPParser.js";
import { TraversalMethod_is_ObjectContext } from "./GremlinPPParser.js";
import { TraversalMethod_is_PContext } from "./GremlinPPParser.js";
import { TraversalMethod_keyContext } from "./GremlinPPParser.js";
import { TraversalMethod_labelContext } from "./GremlinPPParser.js";
import { TraversalMethod_length_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_length_ScopeContext } from "./GremlinPPParser.js";
import { TraversalMethod_limit_Scope_longContext } from "./GremlinPPParser.js";
import { TraversalMethod_limit_longContext } from "./GremlinPPParser.js";
import { TraversalMethod_localContext } from "./GremlinPPParser.js";
import { TraversalMethod_loops_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_loops_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_lTrim_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_lTrim_ScopeContext } from "./GremlinPPParser.js";
import { TraversalMethod_mapContext } from "./GremlinPPParser.js";
import { TraversalMethod_matchContext } from "./GremlinPPParser.js";
import { TraversalMethod_mathContext } from "./GremlinPPParser.js";
import { TraversalMethod_max_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_max_ScopeContext } from "./GremlinPPParser.js";
import { TraversalMethod_mean_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_mean_ScopeContext } from "./GremlinPPParser.js";
import { TraversalMethod_merge_ObjectContext } from "./GremlinPPParser.js";
import { TraversalMethod_mergeV_emptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_mergeV_MapContext } from "./GremlinPPParser.js";
import { TraversalMethod_mergeV_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_mergeE_emptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_mergeE_MapContext } from "./GremlinPPParser.js";
import { TraversalMethod_mergeE_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_min_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_min_ScopeContext } from "./GremlinPPParser.js";
import { TraversalMethod_none_PContext } from "./GremlinPPParser.js";
import { TraversalMethod_notContext } from "./GremlinPPParser.js";
import { TraversalMethod_option_Predicate_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_option_Merge_MapContext } from "./GremlinPPParser.js";
import { TraversalMethod_option_Merge_Map_CardinalityContext } from "./GremlinPPParser.js";
import { TraversalMethod_option_Merge_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_option_Object_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_option_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_optionalContext } from "./GremlinPPParser.js";
import { TraversalMethod_orContext } from "./GremlinPPParser.js";
import { TraversalMethod_order_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_order_ScopeContext } from "./GremlinPPParser.js";
import { TraversalMethod_otherVContext } from "./GremlinPPParser.js";
import { TraversalMethod_outContext } from "./GremlinPPParser.js";
import { TraversalMethod_outEContext } from "./GremlinPPParser.js";
import { TraversalMethod_outVContext } from "./GremlinPPParser.js";
import { TraversalMethod_pageRank_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_pageRank_doubleContext } from "./GremlinPPParser.js";
import { TraversalMethod_pathContext } from "./GremlinPPParser.js";
import { TraversalMethod_peerPressureContext } from "./GremlinPPParser.js";
import { TraversalMethod_product_ObjectContext } from "./GremlinPPParser.js";
import { TraversalMethod_profile_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_profile_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_projectContext } from "./GremlinPPParser.js";
import { TraversalMethod_propertiesContext } from "./GremlinPPParser.js";
import { TraversalMethod_property_Cardinality_Object_Object_ObjectContext } from "./GremlinPPParser.js";
import { TraversalMethod_property_Cardinality_ObjectContext } from "./GremlinPPParser.js";
import { TraversalMethod_property_Object_Object_ObjectContext } from "./GremlinPPParser.js";
import { TraversalMethod_property_ObjectContext } from "./GremlinPPParser.js";
import { TraversalMethod_propertyMapContext } from "./GremlinPPParser.js";
import { TraversalMethod_range_Scope_long_longContext } from "./GremlinPPParser.js";
import { TraversalMethod_range_long_longContext } from "./GremlinPPParser.js";
import { TraversalMethod_readContext } from "./GremlinPPParser.js";
import { TraversalMethod_repeat_String_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_repeat_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_replace_String_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_replace_Scope_String_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_reverse_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_rTrim_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_rTrim_ScopeContext } from "./GremlinPPParser.js";
import { TraversalMethod_sack_BiFunctionContext } from "./GremlinPPParser.js";
import { TraversalMethod_sack_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_sample_Scope_intContext } from "./GremlinPPParser.js";
import { TraversalMethod_sample_intContext } from "./GremlinPPParser.js";
import { TraversalMethod_select_ColumnContext } from "./GremlinPPParser.js";
import { TraversalMethod_select_Pop_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_select_Pop_String_String_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_select_Pop_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_select_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_select_String_String_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_select_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_shortestPathContext } from "./GremlinPPParser.js";
import { TraversalMethod_sideEffectContext } from "./GremlinPPParser.js";
import { TraversalMethod_simplePathContext } from "./GremlinPPParser.js";
import { TraversalMethod_skip_Scope_longContext } from "./GremlinPPParser.js";
import { TraversalMethod_skip_longContext } from "./GremlinPPParser.js";
import { TraversalMethod_split_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_split_Scope_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_subgraphContext } from "./GremlinPPParser.js";
import { TraversalMethod_substring_intContext } from "./GremlinPPParser.js";
import { TraversalMethod_substring_Scope_intContext } from "./GremlinPPParser.js";
import { TraversalMethod_substring_int_intContext } from "./GremlinPPParser.js";
import { TraversalMethod_substring_Scope_int_intContext } from "./GremlinPPParser.js";
import { TraversalMethod_sum_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_sum_ScopeContext } from "./GremlinPPParser.js";
import { TraversalMethod_tail_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_tail_ScopeContext } from "./GremlinPPParser.js";
import { TraversalMethod_tail_Scope_longContext } from "./GremlinPPParser.js";
import { TraversalMethod_tail_longContext } from "./GremlinPPParser.js";
import { TraversalMethod_timeLimitContext } from "./GremlinPPParser.js";
import { TraversalMethod_timesContext } from "./GremlinPPParser.js";
import { TraversalMethod_to_Direction_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_to_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_to_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_toEContext } from "./GremlinPPParser.js";
import { TraversalMethod_toLower_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_toLower_ScopeContext } from "./GremlinPPParser.js";
import { TraversalMethod_toUpper_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_toUpper_ScopeContext } from "./GremlinPPParser.js";
import { TraversalMethod_toVContext } from "./GremlinPPParser.js";
import { TraversalMethod_tree_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_tree_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_trim_EmptyContext } from "./GremlinPPParser.js";
import { TraversalMethod_trim_ScopeContext } from "./GremlinPPParser.js";
import { TraversalMethod_unfoldContext } from "./GremlinPPParser.js";
import { TraversalMethod_unionContext } from "./GremlinPPParser.js";
import { TraversalMethod_until_PredicateContext } from "./GremlinPPParser.js";
import { TraversalMethod_until_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_valueContext } from "./GremlinPPParser.js";
import { TraversalMethod_valueMap_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_valueMap_boolean_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_valuesContext } from "./GremlinPPParser.js";
import { TraversalMethod_where_PContext } from "./GremlinPPParser.js";
import { TraversalMethod_where_String_PContext } from "./GremlinPPParser.js";
import { TraversalMethod_where_TraversalContext } from "./GremlinPPParser.js";
import { TraversalMethod_with_StringContext } from "./GremlinPPParser.js";
import { TraversalMethod_with_String_ObjectContext } from "./GremlinPPParser.js";
import { TraversalMethod_writeContext } from "./GremlinPPParser.js";
import { TraversalStrategyContext } from "./GremlinPPParser.js";
import { ConfigurationContext } from "./GremlinPPParser.js";
import { TraversalScopeContext } from "./GremlinPPParser.js";
import { TraversalBarrierContext } from "./GremlinPPParser.js";
import { TraversalTContext } from "./GremlinPPParser.js";
import { TraversalTShortContext } from "./GremlinPPParser.js";
import { TraversalTLongContext } from "./GremlinPPParser.js";
import { TraversalMergeContext } from "./GremlinPPParser.js";
import { TraversalOrderContext } from "./GremlinPPParser.js";
import { TraversalDirectionContext } from "./GremlinPPParser.js";
import { TraversalDirectionShortContext } from "./GremlinPPParser.js";
import { TraversalDirectionLongContext } from "./GremlinPPParser.js";
import { TraversalCardinalityContext } from "./GremlinPPParser.js";
import { TraversalColumnContext } from "./GremlinPPParser.js";
import { TraversalPopContext } from "./GremlinPPParser.js";
import { TraversalOperatorContext } from "./GremlinPPParser.js";
import { TraversalPickContext } from "./GremlinPPParser.js";
import { TraversalDTContext } from "./GremlinPPParser.js";
import { TraversalGTypeContext } from "./GremlinPPParser.js";
import { TraversalPredicateContext } from "./GremlinPPParser.js";
import { TraversalTerminalMethodContext } from "./GremlinPPParser.js";
import { TraversalSackMethodContext } from "./GremlinPPParser.js";
import { TraversalComparatorContext } from "./GremlinPPParser.js";
import { TraversalFunctionContext } from "./GremlinPPParser.js";
import { TraversalBiFunctionContext } from "./GremlinPPParser.js";
import { TraversalPredicate_eqContext } from "./GremlinPPParser.js";
import { TraversalPredicate_neqContext } from "./GremlinPPParser.js";
import { TraversalPredicate_typeOfContext } from "./GremlinPPParser.js";
import { TraversalPredicate_ltContext } from "./GremlinPPParser.js";
import { TraversalPredicate_lteContext } from "./GremlinPPParser.js";
import { TraversalPredicate_gtContext } from "./GremlinPPParser.js";
import { TraversalPredicate_gteContext } from "./GremlinPPParser.js";
import { TraversalPredicate_insideContext } from "./GremlinPPParser.js";
import { TraversalPredicate_outsideContext } from "./GremlinPPParser.js";
import { TraversalPredicate_betweenContext } from "./GremlinPPParser.js";
import { TraversalPredicate_withinContext } from "./GremlinPPParser.js";
import { TraversalPredicate_withoutContext } from "./GremlinPPParser.js";
import { TraversalPredicate_notContext } from "./GremlinPPParser.js";
import { TraversalPredicate_containingContext } from "./GremlinPPParser.js";
import { TraversalPredicate_notContainingContext } from "./GremlinPPParser.js";
import { TraversalPredicate_startingWithContext } from "./GremlinPPParser.js";
import { TraversalPredicate_notStartingWithContext } from "./GremlinPPParser.js";
import { TraversalPredicate_endingWithContext } from "./GremlinPPParser.js";
import { TraversalPredicate_notEndingWithContext } from "./GremlinPPParser.js";
import { TraversalPredicate_regexContext } from "./GremlinPPParser.js";
import { TraversalPredicate_notRegexContext } from "./GremlinPPParser.js";
import { TraversalTerminalMethod_explainContext } from "./GremlinPPParser.js";
import { TraversalTerminalMethod_hasNextContext } from "./GremlinPPParser.js";
import { TraversalTerminalMethod_iterateContext } from "./GremlinPPParser.js";
import { TraversalTerminalMethod_tryNextContext } from "./GremlinPPParser.js";
import { TraversalTerminalMethod_nextContext } from "./GremlinPPParser.js";
import { TraversalTerminalMethod_toListContext } from "./GremlinPPParser.js";
import { TraversalTerminalMethod_toSetContext } from "./GremlinPPParser.js";
import { TraversalTerminalMethod_toBulkSetContext } from "./GremlinPPParser.js";
import { WithOptionKeysContext } from "./GremlinPPParser.js";
import { ConnectedComponentConstantsContext } from "./GremlinPPParser.js";
import { PageRankConstantsContext } from "./GremlinPPParser.js";
import { PeerPressureConstantsContext } from "./GremlinPPParser.js";
import { ShortestPathConstantsContext } from "./GremlinPPParser.js";
import { WithOptionsValuesContext } from "./GremlinPPParser.js";
import { IoOptionsKeysContext } from "./GremlinPPParser.js";
import { IoOptionsValuesContext } from "./GremlinPPParser.js";
import { ConnectedComponentConstants_componentContext } from "./GremlinPPParser.js";
import { ConnectedComponentConstants_edgesContext } from "./GremlinPPParser.js";
import { ConnectedComponentConstants_propertyNameContext } from "./GremlinPPParser.js";
import { PageRankConstants_edgesContext } from "./GremlinPPParser.js";
import { PageRankConstants_timesContext } from "./GremlinPPParser.js";
import { PageRankConstants_propertyNameContext } from "./GremlinPPParser.js";
import { PeerPressureConstants_edgesContext } from "./GremlinPPParser.js";
import { PeerPressureConstants_timesContext } from "./GremlinPPParser.js";
import { PeerPressureConstants_propertyNameContext } from "./GremlinPPParser.js";
import { ShortestPathConstants_targetContext } from "./GremlinPPParser.js";
import { ShortestPathConstants_edgesContext } from "./GremlinPPParser.js";
import { ShortestPathConstants_distanceContext } from "./GremlinPPParser.js";
import { ShortestPathConstants_maxDistanceContext } from "./GremlinPPParser.js";
import { ShortestPathConstants_includeEdgesContext } from "./GremlinPPParser.js";
import { WithOptionsConstants_tokensContext } from "./GremlinPPParser.js";
import { WithOptionsConstants_noneContext } from "./GremlinPPParser.js";
import { WithOptionsConstants_idsContext } from "./GremlinPPParser.js";
import { WithOptionsConstants_labelsContext } from "./GremlinPPParser.js";
import { WithOptionsConstants_keysContext } from "./GremlinPPParser.js";
import { WithOptionsConstants_valuesContext } from "./GremlinPPParser.js";
import { WithOptionsConstants_allContext } from "./GremlinPPParser.js";
import { WithOptionsConstants_indexerContext } from "./GremlinPPParser.js";
import { WithOptionsConstants_listContext } from "./GremlinPPParser.js";
import { WithOptionsConstants_mapContext } from "./GremlinPPParser.js";
import { IoOptionsConstants_readerContext } from "./GremlinPPParser.js";
import { IoOptionsConstants_writerContext } from "./GremlinPPParser.js";
import { IoOptionsConstants_gryoContext } from "./GremlinPPParser.js";
import { IoOptionsConstants_graphsonContext } from "./GremlinPPParser.js";
import { IoOptionsConstants_graphmlContext } from "./GremlinPPParser.js";
import { ConnectedComponentStringConstantContext } from "./GremlinPPParser.js";
import { PageRankStringConstantContext } from "./GremlinPPParser.js";
import { PeerPressureStringConstantContext } from "./GremlinPPParser.js";
import { ShortestPathStringConstantContext } from "./GremlinPPParser.js";
import { WithOptionsStringConstantContext } from "./GremlinPPParser.js";
import { IoOptionsStringConstantContext } from "./GremlinPPParser.js";
import { BooleanArgumentContext } from "./GremlinPPParser.js";
import { IntegerArgumentContext } from "./GremlinPPParser.js";
import { StringArgumentContext } from "./GremlinPPParser.js";
import { StringNullableArgumentContext } from "./GremlinPPParser.js";
import { StringNullableArgumentVarargsContext } from "./GremlinPPParser.js";
import { DateArgumentContext } from "./GremlinPPParser.js";
import { GenericArgumentContext } from "./GremlinPPParser.js";
import { GenericArgumentVarargsContext } from "./GremlinPPParser.js";
import { GenericMapArgumentContext } from "./GremlinPPParser.js";
import { GenericMapNullableArgumentContext } from "./GremlinPPParser.js";
import { TraversalStrategyVarargsContext } from "./GremlinPPParser.js";
import { TraversalStrategyExprContext } from "./GremlinPPParser.js";
import { ClassTypeListContext } from "./GremlinPPParser.js";
import { ClassTypeExprContext } from "./GremlinPPParser.js";
import { NestedTraversalListContext } from "./GremlinPPParser.js";
import { NestedTraversalExprContext } from "./GremlinPPParser.js";
import { GenericCollectionLiteralContext } from "./GremlinPPParser.js";
import { GenericLiteralVarargsContext } from "./GremlinPPParser.js";
import { GenericLiteralExprContext } from "./GremlinPPParser.js";
import { GenericMapNullableLiteralContext } from "./GremlinPPParser.js";
import { GenericRangeLiteralContext } from "./GremlinPPParser.js";
import { GenericSetLiteralContext } from "./GremlinPPParser.js";
import { StringNullableLiteralVarargsContext } from "./GremlinPPParser.js";
import { GenericLiteralContext } from "./GremlinPPParser.js";
import { GenericMapLiteralContext } from "./GremlinPPParser.js";
import { MapKeyContext } from "./GremlinPPParser.js";
import { MapEntryContext } from "./GremlinPPParser.js";
import { StringLiteralContext } from "./GremlinPPParser.js";
import { StringNullableLiteralContext } from "./GremlinPPParser.js";
import { IntegerLiteralContext } from "./GremlinPPParser.js";
import { FloatLiteralContext } from "./GremlinPPParser.js";
import { NumericLiteralContext } from "./GremlinPPParser.js";
import { BooleanLiteralContext } from "./GremlinPPParser.js";
import { DateLiteralContext } from "./GremlinPPParser.js";
import { NullLiteralContext } from "./GremlinPPParser.js";
import { NanLiteralContext } from "./GremlinPPParser.js";
import { InfLiteralContext } from "./GremlinPPParser.js";
import { UuidLiteralContext } from "./GremlinPPParser.js";
import { NakedKeyContext } from "./GremlinPPParser.js";
import { ClassTypeContext } from "./GremlinPPParser.js";
import { VariableContext } from "./GremlinPPParser.js";
import { KeywordContext } from "./GremlinPPParser.js";
import { TraversalMethod_textSearchContext } from "./GremlinPPParser.js";
import { TraversalMethod_vectorSearchContext } from "./GremlinPPParser.js";
import { TraversalMethod_semanticSearchContext } from "./GremlinPPParser.js";
import { VectorArgumentContext } from "./GremlinPPParser.js";
import { VectorLiteralContext } from "./GremlinPPParser.js";
import { TraversalMethod_scoreContext } from "./GremlinPPParser.js";
import { TraversalMethod_fileContext } from "./GremlinPPParser.js";
import { SchemaStatementContext } from "./GremlinPPParser.js";
import { VertexLabelDefinitionContext } from "./GremlinPPParser.js";
import { EdgeLabelDefinitionContext } from "./GremlinPPParser.js";
import { LabelMemberContext } from "./GremlinPPParser.js";
import { DescriptionClauseContext } from "./GremlinPPParser.js";
import { ConnectClauseContext } from "./GremlinPPParser.js";
import { PropertyDefinitionContext } from "./GremlinPPParser.js";
import { PropertyModifierContext } from "./GremlinPPParser.js";
import { DataTypeContext } from "./GremlinPPParser.js";
import { IndexKindContext } from "./GremlinPPParser.js";
import { GremlinppKeywordContext } from "./GremlinPPParser.js";


/**
 * This interface defines a complete generic visitor for a parse tree produced
 * by `GremlinPPParser`.
 *
 * @param <Result> The return type of the visit operation. Use `void` for
 * operations with no return type.
 */
export class GremlinPPVisitor<Result> extends AbstractParseTreeVisitor<Result> {
    /**
     * Visit a parse tree produced by `GremlinPPParser.queryList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitQueryList?: (ctx: QueryListContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.query`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitQuery?: (ctx: QueryContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.emptyQuery`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitEmptyQuery?: (ctx: EmptyQueryContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalSource`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSource?: (ctx: TraversalSourceContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.transactionPart`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTransactionPart?: (ctx: TransactionPartContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.rootTraversal`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitRootTraversal?: (ctx: RootTraversalContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalSourceSelfMethod`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSelfMethod?: (ctx: TraversalSourceSelfMethodContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalSourceSelfMethod_withBulk`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSelfMethod_withBulk?: (ctx: TraversalSourceSelfMethod_withBulkContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalSourceSelfMethod_withPath`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSelfMethod_withPath?: (ctx: TraversalSourceSelfMethod_withPathContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalSourceSelfMethod_withSack`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSelfMethod_withSack?: (ctx: TraversalSourceSelfMethod_withSackContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalSourceSelfMethod_withSideEffect`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSelfMethod_withSideEffect?: (ctx: TraversalSourceSelfMethod_withSideEffectContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalSourceSelfMethod_withStrategies`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSelfMethod_withStrategies?: (ctx: TraversalSourceSelfMethod_withStrategiesContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalSourceSelfMethod_withoutStrategies`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSelfMethod_withoutStrategies?: (ctx: TraversalSourceSelfMethod_withoutStrategiesContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalSourceSelfMethod_with`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSelfMethod_with?: (ctx: TraversalSourceSelfMethod_withContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalSourceSpawnMethod`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSpawnMethod?: (ctx: TraversalSourceSpawnMethodContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalSourceSpawnMethod_addE`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSpawnMethod_addE?: (ctx: TraversalSourceSpawnMethod_addEContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalSourceSpawnMethod_addV`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSpawnMethod_addV?: (ctx: TraversalSourceSpawnMethod_addVContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalSourceSpawnMethod_E`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSpawnMethod_E?: (ctx: TraversalSourceSpawnMethod_EContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalSourceSpawnMethod_V`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSpawnMethod_V?: (ctx: TraversalSourceSpawnMethod_VContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalSourceSpawnMethod_inject`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSpawnMethod_inject?: (ctx: TraversalSourceSpawnMethod_injectContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalSourceSpawnMethod_io`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSpawnMethod_io?: (ctx: TraversalSourceSpawnMethod_ioContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalSourceSpawnMethod_mergeV_Map`
     * labeled alternative in `GremlinPPParser.traversalSourceSpawnMethod_mergeV`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSpawnMethod_mergeV_Map?: (ctx: TraversalSourceSpawnMethod_mergeV_MapContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalSourceSpawnMethod_mergeV_Traversal`
     * labeled alternative in `GremlinPPParser.traversalSourceSpawnMethod_mergeV`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSpawnMethod_mergeV_Traversal?: (ctx: TraversalSourceSpawnMethod_mergeV_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalSourceSpawnMethod_mergeE_Map`
     * labeled alternative in `GremlinPPParser.traversalSourceSpawnMethod_mergeE`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSpawnMethod_mergeE_Map?: (ctx: TraversalSourceSpawnMethod_mergeE_MapContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalSourceSpawnMethod_mergeE_Traversal`
     * labeled alternative in `GremlinPPParser.traversalSourceSpawnMethod_mergeE`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSpawnMethod_mergeE_Traversal?: (ctx: TraversalSourceSpawnMethod_mergeE_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalSourceSpawnMethod_call_empty`
     * labeled alternative in `GremlinPPParser.traversalSourceSpawnMethod_call`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSpawnMethod_call_empty?: (ctx: TraversalSourceSpawnMethod_call_emptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalSourceSpawnMethod_call_string`
     * labeled alternative in `GremlinPPParser.traversalSourceSpawnMethod_call`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSpawnMethod_call_string?: (ctx: TraversalSourceSpawnMethod_call_stringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalSourceSpawnMethod_call_string_map`
     * labeled alternative in `GremlinPPParser.traversalSourceSpawnMethod_call`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSpawnMethod_call_string_map?: (ctx: TraversalSourceSpawnMethod_call_string_mapContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalSourceSpawnMethod_call_string_traversal`
     * labeled alternative in `GremlinPPParser.traversalSourceSpawnMethod_call`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSpawnMethod_call_string_traversal?: (ctx: TraversalSourceSpawnMethod_call_string_traversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalSourceSpawnMethod_call_string_map_traversal`
     * labeled alternative in `GremlinPPParser.traversalSourceSpawnMethod_call`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSpawnMethod_call_string_map_traversal?: (ctx: TraversalSourceSpawnMethod_call_string_map_traversalContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalSourceSpawnMethod_union`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSourceSpawnMethod_union?: (ctx: TraversalSourceSpawnMethod_unionContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.chainedTraversal`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitChainedTraversal?: (ctx: ChainedTraversalContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.nestedTraversal`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNestedTraversal?: (ctx: NestedTraversalContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.terminatedTraversal`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTerminatedTraversal?: (ctx: TerminatedTraversalContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod?: (ctx: TraversalMethodContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_V`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_V?: (ctx: TraversalMethod_VContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_E`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_E?: (ctx: TraversalMethod_EContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_addE_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_addE`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_addE_String?: (ctx: TraversalMethod_addE_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_addE_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_addE`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_addE_Traversal?: (ctx: TraversalMethod_addE_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_addV_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_addV`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_addV_Empty?: (ctx: TraversalMethod_addV_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_addV_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_addV`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_addV_String?: (ctx: TraversalMethod_addV_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_addV_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_addV`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_addV_Traversal?: (ctx: TraversalMethod_addV_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_aggregate_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_aggregate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_aggregate_String?: (ctx: TraversalMethod_aggregate_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_all_P`
     * labeled alternative in `GremlinPPParser.traversalMethod_all`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_all_P?: (ctx: TraversalMethod_all_PContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_and`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_and?: (ctx: TraversalMethod_andContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_any_P`
     * labeled alternative in `GremlinPPParser.traversalMethod_any`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_any_P?: (ctx: TraversalMethod_any_PContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_as`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_as?: (ctx: TraversalMethod_asContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_asBool`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_asBool?: (ctx: TraversalMethod_asBoolContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_asDate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_asDate?: (ctx: TraversalMethod_asDateContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_asNumber_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_asNumber`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_asNumber_Empty?: (ctx: TraversalMethod_asNumber_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_asNumber_traversalGType`
     * labeled alternative in `GremlinPPParser.traversalMethod_asNumber`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_asNumber_traversalGType?: (ctx: TraversalMethod_asNumber_traversalGTypeContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_asString_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_asString`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_asString_Empty?: (ctx: TraversalMethod_asString_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_asString_Scope`
     * labeled alternative in `GremlinPPParser.traversalMethod_asString`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_asString_Scope?: (ctx: TraversalMethod_asString_ScopeContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_barrier_Consumer`
     * labeled alternative in `GremlinPPParser.traversalMethod_barrier`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_barrier_Consumer?: (ctx: TraversalMethod_barrier_ConsumerContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_barrier_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_barrier`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_barrier_Empty?: (ctx: TraversalMethod_barrier_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_barrier_int`
     * labeled alternative in `GremlinPPParser.traversalMethod_barrier`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_barrier_int?: (ctx: TraversalMethod_barrier_intContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_both`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_both?: (ctx: TraversalMethod_bothContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_bothE`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_bothE?: (ctx: TraversalMethod_bothEContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_bothV`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_bothV?: (ctx: TraversalMethod_bothVContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_branch`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_branch?: (ctx: TraversalMethod_branchContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_by_Comparator`
     * labeled alternative in `GremlinPPParser.traversalMethod_by`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_by_Comparator?: (ctx: TraversalMethod_by_ComparatorContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_by_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_by`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_by_Empty?: (ctx: TraversalMethod_by_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_by_Function`
     * labeled alternative in `GremlinPPParser.traversalMethod_by`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_by_Function?: (ctx: TraversalMethod_by_FunctionContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_by_Function_Comparator`
     * labeled alternative in `GremlinPPParser.traversalMethod_by`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_by_Function_Comparator?: (ctx: TraversalMethod_by_Function_ComparatorContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_by_Order`
     * labeled alternative in `GremlinPPParser.traversalMethod_by`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_by_Order?: (ctx: TraversalMethod_by_OrderContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_by_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_by`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_by_String?: (ctx: TraversalMethod_by_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_by_String_Comparator`
     * labeled alternative in `GremlinPPParser.traversalMethod_by`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_by_String_Comparator?: (ctx: TraversalMethod_by_String_ComparatorContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_by_T`
     * labeled alternative in `GremlinPPParser.traversalMethod_by`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_by_T?: (ctx: TraversalMethod_by_TContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_by_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_by`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_by_Traversal?: (ctx: TraversalMethod_by_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_by_Traversal_Comparator`
     * labeled alternative in `GremlinPPParser.traversalMethod_by`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_by_Traversal_Comparator?: (ctx: TraversalMethod_by_Traversal_ComparatorContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_call_string`
     * labeled alternative in `GremlinPPParser.traversalMethod_call`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_call_string?: (ctx: TraversalMethod_call_stringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_call_string_map`
     * labeled alternative in `GremlinPPParser.traversalMethod_call`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_call_string_map?: (ctx: TraversalMethod_call_string_mapContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_call_string_traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_call`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_call_string_traversal?: (ctx: TraversalMethod_call_string_traversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_call_string_map_traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_call`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_call_string_map_traversal?: (ctx: TraversalMethod_call_string_map_traversalContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_cap`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_cap?: (ctx: TraversalMethod_capContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_choose_Function`
     * labeled alternative in `GremlinPPParser.traversalMethod_choose`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_choose_Function?: (ctx: TraversalMethod_choose_FunctionContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_choose_Predicate_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_choose`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_choose_Predicate_Traversal?: (ctx: TraversalMethod_choose_Predicate_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_choose_Predicate_Traversal_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_choose`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_choose_Predicate_Traversal_Traversal?: (ctx: TraversalMethod_choose_Predicate_Traversal_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_choose_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_choose`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_choose_Traversal?: (ctx: TraversalMethod_choose_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_choose_Traversal_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_choose`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_choose_Traversal_Traversal?: (ctx: TraversalMethod_choose_Traversal_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_choose_Traversal_Traversal_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_choose`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_choose_Traversal_Traversal_Traversal?: (ctx: TraversalMethod_choose_Traversal_Traversal_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_coalesce`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_coalesce?: (ctx: TraversalMethod_coalesceContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_coin`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_coin?: (ctx: TraversalMethod_coinContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_combine_Object`
     * labeled alternative in `GremlinPPParser.traversalMethod_combine`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_combine_Object?: (ctx: TraversalMethod_combine_ObjectContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_concat_Traversal_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_concat`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_concat_Traversal_Traversal?: (ctx: TraversalMethod_concat_Traversal_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_concat_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_concat`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_concat_String?: (ctx: TraversalMethod_concat_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_conjoin_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_conjoin`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_conjoin_String?: (ctx: TraversalMethod_conjoin_StringContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_connectedComponent`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_connectedComponent?: (ctx: TraversalMethod_connectedComponentContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_constant`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_constant?: (ctx: TraversalMethod_constantContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_count_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_count`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_count_Empty?: (ctx: TraversalMethod_count_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_count_Scope`
     * labeled alternative in `GremlinPPParser.traversalMethod_count`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_count_Scope?: (ctx: TraversalMethod_count_ScopeContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_cyclicPath`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_cyclicPath?: (ctx: TraversalMethod_cyclicPathContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_dateAdd`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_dateAdd?: (ctx: TraversalMethod_dateAddContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_dateDiff_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_dateDiff`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_dateDiff_Traversal?: (ctx: TraversalMethod_dateDiff_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_dateDiff_Date`
     * labeled alternative in `GremlinPPParser.traversalMethod_dateDiff`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_dateDiff_Date?: (ctx: TraversalMethod_dateDiff_DateContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_dedup_Scope_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_dedup`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_dedup_Scope_String?: (ctx: TraversalMethod_dedup_Scope_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_dedup_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_dedup`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_dedup_String?: (ctx: TraversalMethod_dedup_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_difference_Object`
     * labeled alternative in `GremlinPPParser.traversalMethod_difference`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_difference_Object?: (ctx: TraversalMethod_difference_ObjectContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_discard`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_discard?: (ctx: TraversalMethod_discardContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_disjunct_Object`
     * labeled alternative in `GremlinPPParser.traversalMethod_disjunct`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_disjunct_Object?: (ctx: TraversalMethod_disjunct_ObjectContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_drop`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_drop?: (ctx: TraversalMethod_dropContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_element`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_element?: (ctx: TraversalMethod_elementContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_elementMap`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_elementMap?: (ctx: TraversalMethod_elementMapContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_emit_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_emit`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_emit_Empty?: (ctx: TraversalMethod_emit_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_emit_Predicate`
     * labeled alternative in `GremlinPPParser.traversalMethod_emit`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_emit_Predicate?: (ctx: TraversalMethod_emit_PredicateContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_emit_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_emit`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_emit_Traversal?: (ctx: TraversalMethod_emit_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_fail_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_fail`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_fail_Empty?: (ctx: TraversalMethod_fail_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_fail_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_fail`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_fail_String?: (ctx: TraversalMethod_fail_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_filter_Predicate`
     * labeled alternative in `GremlinPPParser.traversalMethod_filter`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_filter_Predicate?: (ctx: TraversalMethod_filter_PredicateContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_filter_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_filter`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_filter_Traversal?: (ctx: TraversalMethod_filter_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_flatMap`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_flatMap?: (ctx: TraversalMethod_flatMapContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_fold_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_fold`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_fold_Empty?: (ctx: TraversalMethod_fold_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_fold_Object_BiFunction`
     * labeled alternative in `GremlinPPParser.traversalMethod_fold`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_fold_Object_BiFunction?: (ctx: TraversalMethod_fold_Object_BiFunctionContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_format_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_format`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_format_String?: (ctx: TraversalMethod_format_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_from_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_from`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_from_String?: (ctx: TraversalMethod_from_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_from_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_from`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_from_Traversal?: (ctx: TraversalMethod_from_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_group_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_group`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_group_Empty?: (ctx: TraversalMethod_group_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_group_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_group`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_group_String?: (ctx: TraversalMethod_group_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_groupCount_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_groupCount`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_groupCount_Empty?: (ctx: TraversalMethod_groupCount_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_groupCount_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_groupCount`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_groupCount_String?: (ctx: TraversalMethod_groupCount_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_has_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_has`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_has_String?: (ctx: TraversalMethod_has_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_has_String_Object`
     * labeled alternative in `GremlinPPParser.traversalMethod_has`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_has_String_Object?: (ctx: TraversalMethod_has_String_ObjectContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_has_String_P`
     * labeled alternative in `GremlinPPParser.traversalMethod_has`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_has_String_P?: (ctx: TraversalMethod_has_String_PContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_has_String_String_Object`
     * labeled alternative in `GremlinPPParser.traversalMethod_has`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_has_String_String_Object?: (ctx: TraversalMethod_has_String_String_ObjectContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_has_String_String_P`
     * labeled alternative in `GremlinPPParser.traversalMethod_has`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_has_String_String_P?: (ctx: TraversalMethod_has_String_String_PContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_has_T_Object`
     * labeled alternative in `GremlinPPParser.traversalMethod_has`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_has_T_Object?: (ctx: TraversalMethod_has_T_ObjectContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_has_T_P`
     * labeled alternative in `GremlinPPParser.traversalMethod_has`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_has_T_P?: (ctx: TraversalMethod_has_T_PContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_hasId_Object_Object`
     * labeled alternative in `GremlinPPParser.traversalMethod_hasId`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_hasId_Object_Object?: (ctx: TraversalMethod_hasId_Object_ObjectContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_hasId_P`
     * labeled alternative in `GremlinPPParser.traversalMethod_hasId`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_hasId_P?: (ctx: TraversalMethod_hasId_PContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_hasKey_P`
     * labeled alternative in `GremlinPPParser.traversalMethod_hasKey`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_hasKey_P?: (ctx: TraversalMethod_hasKey_PContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_hasKey_String_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_hasKey`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_hasKey_String_String?: (ctx: TraversalMethod_hasKey_String_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_hasLabel_P`
     * labeled alternative in `GremlinPPParser.traversalMethod_hasLabel`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_hasLabel_P?: (ctx: TraversalMethod_hasLabel_PContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_hasLabel_String_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_hasLabel`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_hasLabel_String_String?: (ctx: TraversalMethod_hasLabel_String_StringContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_hasNot`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_hasNot?: (ctx: TraversalMethod_hasNotContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_hasValue_Object_Object`
     * labeled alternative in `GremlinPPParser.traversalMethod_hasValue`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_hasValue_Object_Object?: (ctx: TraversalMethod_hasValue_Object_ObjectContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_hasValue_P`
     * labeled alternative in `GremlinPPParser.traversalMethod_hasValue`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_hasValue_P?: (ctx: TraversalMethod_hasValue_PContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_id`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_id?: (ctx: TraversalMethod_idContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_identity`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_identity?: (ctx: TraversalMethod_identityContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_in`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_in?: (ctx: TraversalMethod_inContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_inE`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_inE?: (ctx: TraversalMethod_inEContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_intersect_Object`
     * labeled alternative in `GremlinPPParser.traversalMethod_intersect`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_intersect_Object?: (ctx: TraversalMethod_intersect_ObjectContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_inV`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_inV?: (ctx: TraversalMethod_inVContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_index`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_index?: (ctx: TraversalMethod_indexContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_inject`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_inject?: (ctx: TraversalMethod_injectContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_is_Object`
     * labeled alternative in `GremlinPPParser.traversalMethod_is`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_is_Object?: (ctx: TraversalMethod_is_ObjectContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_is_P`
     * labeled alternative in `GremlinPPParser.traversalMethod_is`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_is_P?: (ctx: TraversalMethod_is_PContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_key`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_key?: (ctx: TraversalMethod_keyContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_label`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_label?: (ctx: TraversalMethod_labelContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_length_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_length`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_length_Empty?: (ctx: TraversalMethod_length_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_length_Scope`
     * labeled alternative in `GremlinPPParser.traversalMethod_length`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_length_Scope?: (ctx: TraversalMethod_length_ScopeContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_limit_Scope_long`
     * labeled alternative in `GremlinPPParser.traversalMethod_limit`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_limit_Scope_long?: (ctx: TraversalMethod_limit_Scope_longContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_limit_long`
     * labeled alternative in `GremlinPPParser.traversalMethod_limit`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_limit_long?: (ctx: TraversalMethod_limit_longContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_local`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_local?: (ctx: TraversalMethod_localContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_loops_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_loops`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_loops_Empty?: (ctx: TraversalMethod_loops_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_loops_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_loops`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_loops_String?: (ctx: TraversalMethod_loops_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_lTrim_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_lTrim`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_lTrim_Empty?: (ctx: TraversalMethod_lTrim_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_lTrim_Scope`
     * labeled alternative in `GremlinPPParser.traversalMethod_lTrim`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_lTrim_Scope?: (ctx: TraversalMethod_lTrim_ScopeContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_map`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_map?: (ctx: TraversalMethod_mapContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_match`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_match?: (ctx: TraversalMethod_matchContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_math`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_math?: (ctx: TraversalMethod_mathContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_max_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_max`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_max_Empty?: (ctx: TraversalMethod_max_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_max_Scope`
     * labeled alternative in `GremlinPPParser.traversalMethod_max`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_max_Scope?: (ctx: TraversalMethod_max_ScopeContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_mean_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_mean`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_mean_Empty?: (ctx: TraversalMethod_mean_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_mean_Scope`
     * labeled alternative in `GremlinPPParser.traversalMethod_mean`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_mean_Scope?: (ctx: TraversalMethod_mean_ScopeContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_merge_Object`
     * labeled alternative in `GremlinPPParser.traversalMethod_merge`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_merge_Object?: (ctx: TraversalMethod_merge_ObjectContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_mergeV_empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_mergeV`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_mergeV_empty?: (ctx: TraversalMethod_mergeV_emptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_mergeV_Map`
     * labeled alternative in `GremlinPPParser.traversalMethod_mergeV`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_mergeV_Map?: (ctx: TraversalMethod_mergeV_MapContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_mergeV_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_mergeV`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_mergeV_Traversal?: (ctx: TraversalMethod_mergeV_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_mergeE_empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_mergeE`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_mergeE_empty?: (ctx: TraversalMethod_mergeE_emptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_mergeE_Map`
     * labeled alternative in `GremlinPPParser.traversalMethod_mergeE`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_mergeE_Map?: (ctx: TraversalMethod_mergeE_MapContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_mergeE_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_mergeE`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_mergeE_Traversal?: (ctx: TraversalMethod_mergeE_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_min_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_min`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_min_Empty?: (ctx: TraversalMethod_min_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_min_Scope`
     * labeled alternative in `GremlinPPParser.traversalMethod_min`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_min_Scope?: (ctx: TraversalMethod_min_ScopeContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_none_P`
     * labeled alternative in `GremlinPPParser.traversalMethod_none`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_none_P?: (ctx: TraversalMethod_none_PContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_not`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_not?: (ctx: TraversalMethod_notContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_option_Predicate_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_option`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_option_Predicate_Traversal?: (ctx: TraversalMethod_option_Predicate_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_option_Merge_Map`
     * labeled alternative in `GremlinPPParser.traversalMethod_option`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_option_Merge_Map?: (ctx: TraversalMethod_option_Merge_MapContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_option_Merge_Map_Cardinality`
     * labeled alternative in `GremlinPPParser.traversalMethod_option`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_option_Merge_Map_Cardinality?: (ctx: TraversalMethod_option_Merge_Map_CardinalityContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_option_Merge_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_option`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_option_Merge_Traversal?: (ctx: TraversalMethod_option_Merge_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_option_Object_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_option`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_option_Object_Traversal?: (ctx: TraversalMethod_option_Object_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_option_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_option`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_option_Traversal?: (ctx: TraversalMethod_option_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_optional`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_optional?: (ctx: TraversalMethod_optionalContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_or`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_or?: (ctx: TraversalMethod_orContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_order_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_order`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_order_Empty?: (ctx: TraversalMethod_order_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_order_Scope`
     * labeled alternative in `GremlinPPParser.traversalMethod_order`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_order_Scope?: (ctx: TraversalMethod_order_ScopeContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_otherV`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_otherV?: (ctx: TraversalMethod_otherVContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_out`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_out?: (ctx: TraversalMethod_outContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_outE`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_outE?: (ctx: TraversalMethod_outEContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_outV`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_outV?: (ctx: TraversalMethod_outVContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_pageRank_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_pageRank`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_pageRank_Empty?: (ctx: TraversalMethod_pageRank_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_pageRank_double`
     * labeled alternative in `GremlinPPParser.traversalMethod_pageRank`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_pageRank_double?: (ctx: TraversalMethod_pageRank_doubleContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_path`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_path?: (ctx: TraversalMethod_pathContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_peerPressure`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_peerPressure?: (ctx: TraversalMethod_peerPressureContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_product_Object`
     * labeled alternative in `GremlinPPParser.traversalMethod_product`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_product_Object?: (ctx: TraversalMethod_product_ObjectContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_profile_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_profile`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_profile_Empty?: (ctx: TraversalMethod_profile_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_profile_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_profile`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_profile_String?: (ctx: TraversalMethod_profile_StringContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_project`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_project?: (ctx: TraversalMethod_projectContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_properties`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_properties?: (ctx: TraversalMethod_propertiesContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_property_Cardinality_Object_Object_Object`
     * labeled alternative in `GremlinPPParser.traversalMethod_property`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_property_Cardinality_Object_Object_Object?: (ctx: TraversalMethod_property_Cardinality_Object_Object_ObjectContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_property_Cardinality_Object`
     * labeled alternative in `GremlinPPParser.traversalMethod_property`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_property_Cardinality_Object?: (ctx: TraversalMethod_property_Cardinality_ObjectContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_property_Object_Object_Object`
     * labeled alternative in `GremlinPPParser.traversalMethod_property`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_property_Object_Object_Object?: (ctx: TraversalMethod_property_Object_Object_ObjectContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_property_Object`
     * labeled alternative in `GremlinPPParser.traversalMethod_property`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_property_Object?: (ctx: TraversalMethod_property_ObjectContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_propertyMap`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_propertyMap?: (ctx: TraversalMethod_propertyMapContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_range_Scope_long_long`
     * labeled alternative in `GremlinPPParser.traversalMethod_range`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_range_Scope_long_long?: (ctx: TraversalMethod_range_Scope_long_longContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_range_long_long`
     * labeled alternative in `GremlinPPParser.traversalMethod_range`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_range_long_long?: (ctx: TraversalMethod_range_long_longContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_read`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_read?: (ctx: TraversalMethod_readContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_repeat_String_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_repeat`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_repeat_String_Traversal?: (ctx: TraversalMethod_repeat_String_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_repeat_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_repeat`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_repeat_Traversal?: (ctx: TraversalMethod_repeat_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_replace_String_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_replace`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_replace_String_String?: (ctx: TraversalMethod_replace_String_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_replace_Scope_String_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_replace`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_replace_Scope_String_String?: (ctx: TraversalMethod_replace_Scope_String_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_reverse_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_reverse`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_reverse_Empty?: (ctx: TraversalMethod_reverse_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_rTrim_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_rTrim`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_rTrim_Empty?: (ctx: TraversalMethod_rTrim_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_rTrim_Scope`
     * labeled alternative in `GremlinPPParser.traversalMethod_rTrim`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_rTrim_Scope?: (ctx: TraversalMethod_rTrim_ScopeContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_sack_BiFunction`
     * labeled alternative in `GremlinPPParser.traversalMethod_sack`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_sack_BiFunction?: (ctx: TraversalMethod_sack_BiFunctionContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_sack_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_sack`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_sack_Empty?: (ctx: TraversalMethod_sack_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_sample_Scope_int`
     * labeled alternative in `GremlinPPParser.traversalMethod_sample`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_sample_Scope_int?: (ctx: TraversalMethod_sample_Scope_intContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_sample_int`
     * labeled alternative in `GremlinPPParser.traversalMethod_sample`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_sample_int?: (ctx: TraversalMethod_sample_intContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_select_Column`
     * labeled alternative in `GremlinPPParser.traversalMethod_select`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_select_Column?: (ctx: TraversalMethod_select_ColumnContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_select_Pop_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_select`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_select_Pop_String?: (ctx: TraversalMethod_select_Pop_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_select_Pop_String_String_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_select`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_select_Pop_String_String_String?: (ctx: TraversalMethod_select_Pop_String_String_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_select_Pop_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_select`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_select_Pop_Traversal?: (ctx: TraversalMethod_select_Pop_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_select_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_select`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_select_String?: (ctx: TraversalMethod_select_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_select_String_String_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_select`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_select_String_String_String?: (ctx: TraversalMethod_select_String_String_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_select_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_select`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_select_Traversal?: (ctx: TraversalMethod_select_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_shortestPath`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_shortestPath?: (ctx: TraversalMethod_shortestPathContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_sideEffect`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_sideEffect?: (ctx: TraversalMethod_sideEffectContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_simplePath`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_simplePath?: (ctx: TraversalMethod_simplePathContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_skip_Scope_long`
     * labeled alternative in `GremlinPPParser.traversalMethod_skip`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_skip_Scope_long?: (ctx: TraversalMethod_skip_Scope_longContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_skip_long`
     * labeled alternative in `GremlinPPParser.traversalMethod_skip`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_skip_long?: (ctx: TraversalMethod_skip_longContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_split_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_split`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_split_String?: (ctx: TraversalMethod_split_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_split_Scope_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_split`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_split_Scope_String?: (ctx: TraversalMethod_split_Scope_StringContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_subgraph`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_subgraph?: (ctx: TraversalMethod_subgraphContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_substring_int`
     * labeled alternative in `GremlinPPParser.traversalMethod_substring`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_substring_int?: (ctx: TraversalMethod_substring_intContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_substring_Scope_int`
     * labeled alternative in `GremlinPPParser.traversalMethod_substring`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_substring_Scope_int?: (ctx: TraversalMethod_substring_Scope_intContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_substring_int_int`
     * labeled alternative in `GremlinPPParser.traversalMethod_substring`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_substring_int_int?: (ctx: TraversalMethod_substring_int_intContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_substring_Scope_int_int`
     * labeled alternative in `GremlinPPParser.traversalMethod_substring`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_substring_Scope_int_int?: (ctx: TraversalMethod_substring_Scope_int_intContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_sum_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_sum`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_sum_Empty?: (ctx: TraversalMethod_sum_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_sum_Scope`
     * labeled alternative in `GremlinPPParser.traversalMethod_sum`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_sum_Scope?: (ctx: TraversalMethod_sum_ScopeContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_tail_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_tail`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_tail_Empty?: (ctx: TraversalMethod_tail_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_tail_Scope`
     * labeled alternative in `GremlinPPParser.traversalMethod_tail`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_tail_Scope?: (ctx: TraversalMethod_tail_ScopeContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_tail_Scope_long`
     * labeled alternative in `GremlinPPParser.traversalMethod_tail`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_tail_Scope_long?: (ctx: TraversalMethod_tail_Scope_longContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_tail_long`
     * labeled alternative in `GremlinPPParser.traversalMethod_tail`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_tail_long?: (ctx: TraversalMethod_tail_longContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_timeLimit`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_timeLimit?: (ctx: TraversalMethod_timeLimitContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_times`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_times?: (ctx: TraversalMethod_timesContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_to_Direction_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_to`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_to_Direction_String?: (ctx: TraversalMethod_to_Direction_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_to_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_to`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_to_String?: (ctx: TraversalMethod_to_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_to_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_to`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_to_Traversal?: (ctx: TraversalMethod_to_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_toE`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_toE?: (ctx: TraversalMethod_toEContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_toLower_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_toLower`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_toLower_Empty?: (ctx: TraversalMethod_toLower_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_toLower_Scope`
     * labeled alternative in `GremlinPPParser.traversalMethod_toLower`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_toLower_Scope?: (ctx: TraversalMethod_toLower_ScopeContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_toUpper_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_toUpper`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_toUpper_Empty?: (ctx: TraversalMethod_toUpper_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_toUpper_Scope`
     * labeled alternative in `GremlinPPParser.traversalMethod_toUpper`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_toUpper_Scope?: (ctx: TraversalMethod_toUpper_ScopeContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_toV`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_toV?: (ctx: TraversalMethod_toVContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_tree_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_tree`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_tree_Empty?: (ctx: TraversalMethod_tree_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_tree_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_tree`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_tree_String?: (ctx: TraversalMethod_tree_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_trim_Empty`
     * labeled alternative in `GremlinPPParser.traversalMethod_trim`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_trim_Empty?: (ctx: TraversalMethod_trim_EmptyContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_trim_Scope`
     * labeled alternative in `GremlinPPParser.traversalMethod_trim`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_trim_Scope?: (ctx: TraversalMethod_trim_ScopeContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_unfold`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_unfold?: (ctx: TraversalMethod_unfoldContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_union`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_union?: (ctx: TraversalMethod_unionContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_until_Predicate`
     * labeled alternative in `GremlinPPParser.traversalMethod_until`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_until_Predicate?: (ctx: TraversalMethod_until_PredicateContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_until_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_until`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_until_Traversal?: (ctx: TraversalMethod_until_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_value`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_value?: (ctx: TraversalMethod_valueContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_valueMap_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_valueMap`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_valueMap_String?: (ctx: TraversalMethod_valueMap_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_valueMap_boolean_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_valueMap`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_valueMap_boolean_String?: (ctx: TraversalMethod_valueMap_boolean_StringContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_values`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_values?: (ctx: TraversalMethod_valuesContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_where_P`
     * labeled alternative in `GremlinPPParser.traversalMethod_where`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_where_P?: (ctx: TraversalMethod_where_PContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_where_String_P`
     * labeled alternative in `GremlinPPParser.traversalMethod_where`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_where_String_P?: (ctx: TraversalMethod_where_String_PContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_where_Traversal`
     * labeled alternative in `GremlinPPParser.traversalMethod_where`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_where_Traversal?: (ctx: TraversalMethod_where_TraversalContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_with_String`
     * labeled alternative in `GremlinPPParser.traversalMethod_with`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_with_String?: (ctx: TraversalMethod_with_StringContext) => Result;
    /**
     * Visit a parse tree produced by the `traversalMethod_with_String_Object`
     * labeled alternative in `GremlinPPParser.traversalMethod_with`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_with_String_Object?: (ctx: TraversalMethod_with_String_ObjectContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_write`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_write?: (ctx: TraversalMethod_writeContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalStrategy`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalStrategy?: (ctx: TraversalStrategyContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.configuration`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitConfiguration?: (ctx: ConfigurationContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalScope`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalScope?: (ctx: TraversalScopeContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalBarrier`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalBarrier?: (ctx: TraversalBarrierContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalT`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalT?: (ctx: TraversalTContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalTShort`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalTShort?: (ctx: TraversalTShortContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalTLong`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalTLong?: (ctx: TraversalTLongContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMerge`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMerge?: (ctx: TraversalMergeContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalOrder`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalOrder?: (ctx: TraversalOrderContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalDirection`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalDirection?: (ctx: TraversalDirectionContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalDirectionShort`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalDirectionShort?: (ctx: TraversalDirectionShortContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalDirectionLong`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalDirectionLong?: (ctx: TraversalDirectionLongContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalCardinality`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalCardinality?: (ctx: TraversalCardinalityContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalColumn`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalColumn?: (ctx: TraversalColumnContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPop`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPop?: (ctx: TraversalPopContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalOperator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalOperator?: (ctx: TraversalOperatorContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPick`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPick?: (ctx: TraversalPickContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalDT`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalDT?: (ctx: TraversalDTContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalGType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalGType?: (ctx: TraversalGTypeContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate?: (ctx: TraversalPredicateContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalTerminalMethod`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalTerminalMethod?: (ctx: TraversalTerminalMethodContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalSackMethod`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalSackMethod?: (ctx: TraversalSackMethodContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalComparator`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalComparator?: (ctx: TraversalComparatorContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalFunction?: (ctx: TraversalFunctionContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalBiFunction`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalBiFunction?: (ctx: TraversalBiFunctionContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_eq`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_eq?: (ctx: TraversalPredicate_eqContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_neq`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_neq?: (ctx: TraversalPredicate_neqContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_typeOf`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_typeOf?: (ctx: TraversalPredicate_typeOfContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_lt`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_lt?: (ctx: TraversalPredicate_ltContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_lte`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_lte?: (ctx: TraversalPredicate_lteContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_gt`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_gt?: (ctx: TraversalPredicate_gtContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_gte`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_gte?: (ctx: TraversalPredicate_gteContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_inside`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_inside?: (ctx: TraversalPredicate_insideContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_outside`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_outside?: (ctx: TraversalPredicate_outsideContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_between`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_between?: (ctx: TraversalPredicate_betweenContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_within`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_within?: (ctx: TraversalPredicate_withinContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_without`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_without?: (ctx: TraversalPredicate_withoutContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_not`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_not?: (ctx: TraversalPredicate_notContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_containing`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_containing?: (ctx: TraversalPredicate_containingContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_notContaining`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_notContaining?: (ctx: TraversalPredicate_notContainingContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_startingWith`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_startingWith?: (ctx: TraversalPredicate_startingWithContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_notStartingWith`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_notStartingWith?: (ctx: TraversalPredicate_notStartingWithContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_endingWith`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_endingWith?: (ctx: TraversalPredicate_endingWithContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_notEndingWith`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_notEndingWith?: (ctx: TraversalPredicate_notEndingWithContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_regex`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_regex?: (ctx: TraversalPredicate_regexContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalPredicate_notRegex`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalPredicate_notRegex?: (ctx: TraversalPredicate_notRegexContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalTerminalMethod_explain`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalTerminalMethod_explain?: (ctx: TraversalTerminalMethod_explainContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalTerminalMethod_hasNext`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalTerminalMethod_hasNext?: (ctx: TraversalTerminalMethod_hasNextContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalTerminalMethod_iterate`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalTerminalMethod_iterate?: (ctx: TraversalTerminalMethod_iterateContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalTerminalMethod_tryNext`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalTerminalMethod_tryNext?: (ctx: TraversalTerminalMethod_tryNextContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalTerminalMethod_next`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalTerminalMethod_next?: (ctx: TraversalTerminalMethod_nextContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalTerminalMethod_toList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalTerminalMethod_toList?: (ctx: TraversalTerminalMethod_toListContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalTerminalMethod_toSet`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalTerminalMethod_toSet?: (ctx: TraversalTerminalMethod_toSetContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalTerminalMethod_toBulkSet`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalTerminalMethod_toBulkSet?: (ctx: TraversalTerminalMethod_toBulkSetContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.withOptionKeys`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWithOptionKeys?: (ctx: WithOptionKeysContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.connectedComponentConstants`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitConnectedComponentConstants?: (ctx: ConnectedComponentConstantsContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.pageRankConstants`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPageRankConstants?: (ctx: PageRankConstantsContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.peerPressureConstants`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPeerPressureConstants?: (ctx: PeerPressureConstantsContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.shortestPathConstants`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShortestPathConstants?: (ctx: ShortestPathConstantsContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.withOptionsValues`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWithOptionsValues?: (ctx: WithOptionsValuesContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.ioOptionsKeys`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIoOptionsKeys?: (ctx: IoOptionsKeysContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.ioOptionsValues`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIoOptionsValues?: (ctx: IoOptionsValuesContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.connectedComponentConstants_component`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitConnectedComponentConstants_component?: (ctx: ConnectedComponentConstants_componentContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.connectedComponentConstants_edges`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitConnectedComponentConstants_edges?: (ctx: ConnectedComponentConstants_edgesContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.connectedComponentConstants_propertyName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitConnectedComponentConstants_propertyName?: (ctx: ConnectedComponentConstants_propertyNameContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.pageRankConstants_edges`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPageRankConstants_edges?: (ctx: PageRankConstants_edgesContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.pageRankConstants_times`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPageRankConstants_times?: (ctx: PageRankConstants_timesContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.pageRankConstants_propertyName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPageRankConstants_propertyName?: (ctx: PageRankConstants_propertyNameContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.peerPressureConstants_edges`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPeerPressureConstants_edges?: (ctx: PeerPressureConstants_edgesContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.peerPressureConstants_times`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPeerPressureConstants_times?: (ctx: PeerPressureConstants_timesContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.peerPressureConstants_propertyName`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPeerPressureConstants_propertyName?: (ctx: PeerPressureConstants_propertyNameContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.shortestPathConstants_target`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShortestPathConstants_target?: (ctx: ShortestPathConstants_targetContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.shortestPathConstants_edges`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShortestPathConstants_edges?: (ctx: ShortestPathConstants_edgesContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.shortestPathConstants_distance`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShortestPathConstants_distance?: (ctx: ShortestPathConstants_distanceContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.shortestPathConstants_maxDistance`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShortestPathConstants_maxDistance?: (ctx: ShortestPathConstants_maxDistanceContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.shortestPathConstants_includeEdges`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShortestPathConstants_includeEdges?: (ctx: ShortestPathConstants_includeEdgesContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.withOptionsConstants_tokens`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWithOptionsConstants_tokens?: (ctx: WithOptionsConstants_tokensContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.withOptionsConstants_none`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWithOptionsConstants_none?: (ctx: WithOptionsConstants_noneContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.withOptionsConstants_ids`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWithOptionsConstants_ids?: (ctx: WithOptionsConstants_idsContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.withOptionsConstants_labels`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWithOptionsConstants_labels?: (ctx: WithOptionsConstants_labelsContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.withOptionsConstants_keys`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWithOptionsConstants_keys?: (ctx: WithOptionsConstants_keysContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.withOptionsConstants_values`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWithOptionsConstants_values?: (ctx: WithOptionsConstants_valuesContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.withOptionsConstants_all`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWithOptionsConstants_all?: (ctx: WithOptionsConstants_allContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.withOptionsConstants_indexer`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWithOptionsConstants_indexer?: (ctx: WithOptionsConstants_indexerContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.withOptionsConstants_list`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWithOptionsConstants_list?: (ctx: WithOptionsConstants_listContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.withOptionsConstants_map`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWithOptionsConstants_map?: (ctx: WithOptionsConstants_mapContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.ioOptionsConstants_reader`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIoOptionsConstants_reader?: (ctx: IoOptionsConstants_readerContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.ioOptionsConstants_writer`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIoOptionsConstants_writer?: (ctx: IoOptionsConstants_writerContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.ioOptionsConstants_gryo`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIoOptionsConstants_gryo?: (ctx: IoOptionsConstants_gryoContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.ioOptionsConstants_graphson`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIoOptionsConstants_graphson?: (ctx: IoOptionsConstants_graphsonContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.ioOptionsConstants_graphml`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIoOptionsConstants_graphml?: (ctx: IoOptionsConstants_graphmlContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.connectedComponentStringConstant`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitConnectedComponentStringConstant?: (ctx: ConnectedComponentStringConstantContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.pageRankStringConstant`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPageRankStringConstant?: (ctx: PageRankStringConstantContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.peerPressureStringConstant`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPeerPressureStringConstant?: (ctx: PeerPressureStringConstantContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.shortestPathStringConstant`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitShortestPathStringConstant?: (ctx: ShortestPathStringConstantContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.withOptionsStringConstant`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitWithOptionsStringConstant?: (ctx: WithOptionsStringConstantContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.ioOptionsStringConstant`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIoOptionsStringConstant?: (ctx: IoOptionsStringConstantContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.booleanArgument`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitBooleanArgument?: (ctx: BooleanArgumentContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.integerArgument`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIntegerArgument?: (ctx: IntegerArgumentContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.stringArgument`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStringArgument?: (ctx: StringArgumentContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.stringNullableArgument`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStringNullableArgument?: (ctx: StringNullableArgumentContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.stringNullableArgumentVarargs`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStringNullableArgumentVarargs?: (ctx: StringNullableArgumentVarargsContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.dateArgument`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDateArgument?: (ctx: DateArgumentContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.genericArgument`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGenericArgument?: (ctx: GenericArgumentContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.genericArgumentVarargs`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGenericArgumentVarargs?: (ctx: GenericArgumentVarargsContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.genericMapArgument`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGenericMapArgument?: (ctx: GenericMapArgumentContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.genericMapNullableArgument`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGenericMapNullableArgument?: (ctx: GenericMapNullableArgumentContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalStrategyVarargs`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalStrategyVarargs?: (ctx: TraversalStrategyVarargsContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalStrategyExpr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalStrategyExpr?: (ctx: TraversalStrategyExprContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.classTypeList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitClassTypeList?: (ctx: ClassTypeListContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.classTypeExpr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitClassTypeExpr?: (ctx: ClassTypeExprContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.nestedTraversalList`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNestedTraversalList?: (ctx: NestedTraversalListContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.nestedTraversalExpr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNestedTraversalExpr?: (ctx: NestedTraversalExprContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.genericCollectionLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGenericCollectionLiteral?: (ctx: GenericCollectionLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.genericLiteralVarargs`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGenericLiteralVarargs?: (ctx: GenericLiteralVarargsContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.genericLiteralExpr`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGenericLiteralExpr?: (ctx: GenericLiteralExprContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.genericMapNullableLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGenericMapNullableLiteral?: (ctx: GenericMapNullableLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.genericRangeLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGenericRangeLiteral?: (ctx: GenericRangeLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.genericSetLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGenericSetLiteral?: (ctx: GenericSetLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.stringNullableLiteralVarargs`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStringNullableLiteralVarargs?: (ctx: StringNullableLiteralVarargsContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.genericLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGenericLiteral?: (ctx: GenericLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.genericMapLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGenericMapLiteral?: (ctx: GenericMapLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.mapKey`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMapKey?: (ctx: MapKeyContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.mapEntry`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitMapEntry?: (ctx: MapEntryContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.stringLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStringLiteral?: (ctx: StringLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.stringNullableLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitStringNullableLiteral?: (ctx: StringNullableLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.integerLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIntegerLiteral?: (ctx: IntegerLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.floatLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitFloatLiteral?: (ctx: FloatLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.numericLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNumericLiteral?: (ctx: NumericLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.booleanLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitBooleanLiteral?: (ctx: BooleanLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.dateLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDateLiteral?: (ctx: DateLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.nullLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNullLiteral?: (ctx: NullLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.nanLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNanLiteral?: (ctx: NanLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.infLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitInfLiteral?: (ctx: InfLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.uuidLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitUuidLiteral?: (ctx: UuidLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.nakedKey`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitNakedKey?: (ctx: NakedKeyContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.classType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitClassType?: (ctx: ClassTypeContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.variable`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitVariable?: (ctx: VariableContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.keyword`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitKeyword?: (ctx: KeywordContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_textSearch`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_textSearch?: (ctx: TraversalMethod_textSearchContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_vectorSearch`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_vectorSearch?: (ctx: TraversalMethod_vectorSearchContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_semanticSearch`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_semanticSearch?: (ctx: TraversalMethod_semanticSearchContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.vectorArgument`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitVectorArgument?: (ctx: VectorArgumentContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.vectorLiteral`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitVectorLiteral?: (ctx: VectorLiteralContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_score`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_score?: (ctx: TraversalMethod_scoreContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.traversalMethod_file`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitTraversalMethod_file?: (ctx: TraversalMethod_fileContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.schemaStatement`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitSchemaStatement?: (ctx: SchemaStatementContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.vertexLabelDefinition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitVertexLabelDefinition?: (ctx: VertexLabelDefinitionContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.edgeLabelDefinition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitEdgeLabelDefinition?: (ctx: EdgeLabelDefinitionContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.labelMember`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitLabelMember?: (ctx: LabelMemberContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.descriptionClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDescriptionClause?: (ctx: DescriptionClauseContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.connectClause`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitConnectClause?: (ctx: ConnectClauseContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.propertyDefinition`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPropertyDefinition?: (ctx: PropertyDefinitionContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.propertyModifier`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitPropertyModifier?: (ctx: PropertyModifierContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.dataType`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitDataType?: (ctx: DataTypeContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.indexKind`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitIndexKind?: (ctx: IndexKindContext) => Result;
    /**
     * Visit a parse tree produced by `GremlinPPParser.gremlinppKeyword`.
     * @param ctx the parse tree
     * @return the visitor result
     */
    visitGremlinppKeyword?: (ctx: GremlinppKeywordContext) => Result;
}

