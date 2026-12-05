from antlr4 import *
if "." in __name__:
    from .GremlinPPParser import GremlinPPParser
else:
    from GremlinPPParser import GremlinPPParser

# This class defines a complete generic visitor for a parse tree produced by GremlinPPParser.

class GremlinPPVisitor(ParseTreeVisitor):

    # Visit a parse tree produced by GremlinPPParser#queryList.
    def visitQueryList(self, ctx:GremlinPPParser.QueryListContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#query.
    def visitQuery(self, ctx:GremlinPPParser.QueryContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#emptyQuery.
    def visitEmptyQuery(self, ctx:GremlinPPParser.EmptyQueryContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSource.
    def visitTraversalSource(self, ctx:GremlinPPParser.TraversalSourceContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#transactionPart.
    def visitTransactionPart(self, ctx:GremlinPPParser.TransactionPartContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#rootTraversal.
    def visitRootTraversal(self, ctx:GremlinPPParser.RootTraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSelfMethod.
    def visitTraversalSourceSelfMethod(self, ctx:GremlinPPParser.TraversalSourceSelfMethodContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSelfMethod_withBulk.
    def visitTraversalSourceSelfMethod_withBulk(self, ctx:GremlinPPParser.TraversalSourceSelfMethod_withBulkContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSelfMethod_withPath.
    def visitTraversalSourceSelfMethod_withPath(self, ctx:GremlinPPParser.TraversalSourceSelfMethod_withPathContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSelfMethod_withSack.
    def visitTraversalSourceSelfMethod_withSack(self, ctx:GremlinPPParser.TraversalSourceSelfMethod_withSackContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSelfMethod_withSideEffect.
    def visitTraversalSourceSelfMethod_withSideEffect(self, ctx:GremlinPPParser.TraversalSourceSelfMethod_withSideEffectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSelfMethod_withStrategies.
    def visitTraversalSourceSelfMethod_withStrategies(self, ctx:GremlinPPParser.TraversalSourceSelfMethod_withStrategiesContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSelfMethod_withoutStrategies.
    def visitTraversalSourceSelfMethod_withoutStrategies(self, ctx:GremlinPPParser.TraversalSourceSelfMethod_withoutStrategiesContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSelfMethod_with.
    def visitTraversalSourceSelfMethod_with(self, ctx:GremlinPPParser.TraversalSourceSelfMethod_withContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSpawnMethod.
    def visitTraversalSourceSpawnMethod(self, ctx:GremlinPPParser.TraversalSourceSpawnMethodContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSpawnMethod_addE.
    def visitTraversalSourceSpawnMethod_addE(self, ctx:GremlinPPParser.TraversalSourceSpawnMethod_addEContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSpawnMethod_addV.
    def visitTraversalSourceSpawnMethod_addV(self, ctx:GremlinPPParser.TraversalSourceSpawnMethod_addVContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSpawnMethod_E.
    def visitTraversalSourceSpawnMethod_E(self, ctx:GremlinPPParser.TraversalSourceSpawnMethod_EContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSpawnMethod_V.
    def visitTraversalSourceSpawnMethod_V(self, ctx:GremlinPPParser.TraversalSourceSpawnMethod_VContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSpawnMethod_inject.
    def visitTraversalSourceSpawnMethod_inject(self, ctx:GremlinPPParser.TraversalSourceSpawnMethod_injectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSpawnMethod_io.
    def visitTraversalSourceSpawnMethod_io(self, ctx:GremlinPPParser.TraversalSourceSpawnMethod_ioContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSpawnMethod_mergeV_Map.
    def visitTraversalSourceSpawnMethod_mergeV_Map(self, ctx:GremlinPPParser.TraversalSourceSpawnMethod_mergeV_MapContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSpawnMethod_mergeV_Traversal.
    def visitTraversalSourceSpawnMethod_mergeV_Traversal(self, ctx:GremlinPPParser.TraversalSourceSpawnMethod_mergeV_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSpawnMethod_mergeE_Map.
    def visitTraversalSourceSpawnMethod_mergeE_Map(self, ctx:GremlinPPParser.TraversalSourceSpawnMethod_mergeE_MapContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSpawnMethod_mergeE_Traversal.
    def visitTraversalSourceSpawnMethod_mergeE_Traversal(self, ctx:GremlinPPParser.TraversalSourceSpawnMethod_mergeE_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSpawnMethod_call_empty.
    def visitTraversalSourceSpawnMethod_call_empty(self, ctx:GremlinPPParser.TraversalSourceSpawnMethod_call_emptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSpawnMethod_call_string.
    def visitTraversalSourceSpawnMethod_call_string(self, ctx:GremlinPPParser.TraversalSourceSpawnMethod_call_stringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSpawnMethod_call_string_map.
    def visitTraversalSourceSpawnMethod_call_string_map(self, ctx:GremlinPPParser.TraversalSourceSpawnMethod_call_string_mapContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSpawnMethod_call_string_traversal.
    def visitTraversalSourceSpawnMethod_call_string_traversal(self, ctx:GremlinPPParser.TraversalSourceSpawnMethod_call_string_traversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSpawnMethod_call_string_map_traversal.
    def visitTraversalSourceSpawnMethod_call_string_map_traversal(self, ctx:GremlinPPParser.TraversalSourceSpawnMethod_call_string_map_traversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSourceSpawnMethod_union.
    def visitTraversalSourceSpawnMethod_union(self, ctx:GremlinPPParser.TraversalSourceSpawnMethod_unionContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#chainedTraversal.
    def visitChainedTraversal(self, ctx:GremlinPPParser.ChainedTraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#nestedTraversal.
    def visitNestedTraversal(self, ctx:GremlinPPParser.NestedTraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#terminatedTraversal.
    def visitTerminatedTraversal(self, ctx:GremlinPPParser.TerminatedTraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod.
    def visitTraversalMethod(self, ctx:GremlinPPParser.TraversalMethodContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_V.
    def visitTraversalMethod_V(self, ctx:GremlinPPParser.TraversalMethod_VContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_E.
    def visitTraversalMethod_E(self, ctx:GremlinPPParser.TraversalMethod_EContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_addE_String.
    def visitTraversalMethod_addE_String(self, ctx:GremlinPPParser.TraversalMethod_addE_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_addE_Traversal.
    def visitTraversalMethod_addE_Traversal(self, ctx:GremlinPPParser.TraversalMethod_addE_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_addV_Empty.
    def visitTraversalMethod_addV_Empty(self, ctx:GremlinPPParser.TraversalMethod_addV_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_addV_String.
    def visitTraversalMethod_addV_String(self, ctx:GremlinPPParser.TraversalMethod_addV_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_addV_Traversal.
    def visitTraversalMethod_addV_Traversal(self, ctx:GremlinPPParser.TraversalMethod_addV_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_aggregate_String.
    def visitTraversalMethod_aggregate_String(self, ctx:GremlinPPParser.TraversalMethod_aggregate_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_all_P.
    def visitTraversalMethod_all_P(self, ctx:GremlinPPParser.TraversalMethod_all_PContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_and.
    def visitTraversalMethod_and(self, ctx:GremlinPPParser.TraversalMethod_andContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_any_P.
    def visitTraversalMethod_any_P(self, ctx:GremlinPPParser.TraversalMethod_any_PContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_as.
    def visitTraversalMethod_as(self, ctx:GremlinPPParser.TraversalMethod_asContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_asBool.
    def visitTraversalMethod_asBool(self, ctx:GremlinPPParser.TraversalMethod_asBoolContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_asDate.
    def visitTraversalMethod_asDate(self, ctx:GremlinPPParser.TraversalMethod_asDateContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_asNumber_Empty.
    def visitTraversalMethod_asNumber_Empty(self, ctx:GremlinPPParser.TraversalMethod_asNumber_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_asNumber_traversalGType.
    def visitTraversalMethod_asNumber_traversalGType(self, ctx:GremlinPPParser.TraversalMethod_asNumber_traversalGTypeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_asString_Empty.
    def visitTraversalMethod_asString_Empty(self, ctx:GremlinPPParser.TraversalMethod_asString_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_asString_Scope.
    def visitTraversalMethod_asString_Scope(self, ctx:GremlinPPParser.TraversalMethod_asString_ScopeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_barrier_Consumer.
    def visitTraversalMethod_barrier_Consumer(self, ctx:GremlinPPParser.TraversalMethod_barrier_ConsumerContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_barrier_Empty.
    def visitTraversalMethod_barrier_Empty(self, ctx:GremlinPPParser.TraversalMethod_barrier_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_barrier_int.
    def visitTraversalMethod_barrier_int(self, ctx:GremlinPPParser.TraversalMethod_barrier_intContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_both.
    def visitTraversalMethod_both(self, ctx:GremlinPPParser.TraversalMethod_bothContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_bothE.
    def visitTraversalMethod_bothE(self, ctx:GremlinPPParser.TraversalMethod_bothEContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_bothV.
    def visitTraversalMethod_bothV(self, ctx:GremlinPPParser.TraversalMethod_bothVContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_branch.
    def visitTraversalMethod_branch(self, ctx:GremlinPPParser.TraversalMethod_branchContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_by_Comparator.
    def visitTraversalMethod_by_Comparator(self, ctx:GremlinPPParser.TraversalMethod_by_ComparatorContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_by_Empty.
    def visitTraversalMethod_by_Empty(self, ctx:GremlinPPParser.TraversalMethod_by_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_by_Function.
    def visitTraversalMethod_by_Function(self, ctx:GremlinPPParser.TraversalMethod_by_FunctionContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_by_Function_Comparator.
    def visitTraversalMethod_by_Function_Comparator(self, ctx:GremlinPPParser.TraversalMethod_by_Function_ComparatorContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_by_Order.
    def visitTraversalMethod_by_Order(self, ctx:GremlinPPParser.TraversalMethod_by_OrderContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_by_String.
    def visitTraversalMethod_by_String(self, ctx:GremlinPPParser.TraversalMethod_by_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_by_String_Comparator.
    def visitTraversalMethod_by_String_Comparator(self, ctx:GremlinPPParser.TraversalMethod_by_String_ComparatorContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_by_T.
    def visitTraversalMethod_by_T(self, ctx:GremlinPPParser.TraversalMethod_by_TContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_by_Traversal.
    def visitTraversalMethod_by_Traversal(self, ctx:GremlinPPParser.TraversalMethod_by_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_by_Traversal_Comparator.
    def visitTraversalMethod_by_Traversal_Comparator(self, ctx:GremlinPPParser.TraversalMethod_by_Traversal_ComparatorContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_call_string.
    def visitTraversalMethod_call_string(self, ctx:GremlinPPParser.TraversalMethod_call_stringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_call_string_map.
    def visitTraversalMethod_call_string_map(self, ctx:GremlinPPParser.TraversalMethod_call_string_mapContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_call_string_traversal.
    def visitTraversalMethod_call_string_traversal(self, ctx:GremlinPPParser.TraversalMethod_call_string_traversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_call_string_map_traversal.
    def visitTraversalMethod_call_string_map_traversal(self, ctx:GremlinPPParser.TraversalMethod_call_string_map_traversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_cap.
    def visitTraversalMethod_cap(self, ctx:GremlinPPParser.TraversalMethod_capContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_choose_Function.
    def visitTraversalMethod_choose_Function(self, ctx:GremlinPPParser.TraversalMethod_choose_FunctionContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_choose_Predicate_Traversal.
    def visitTraversalMethod_choose_Predicate_Traversal(self, ctx:GremlinPPParser.TraversalMethod_choose_Predicate_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_choose_Predicate_Traversal_Traversal.
    def visitTraversalMethod_choose_Predicate_Traversal_Traversal(self, ctx:GremlinPPParser.TraversalMethod_choose_Predicate_Traversal_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_choose_Traversal.
    def visitTraversalMethod_choose_Traversal(self, ctx:GremlinPPParser.TraversalMethod_choose_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_choose_Traversal_Traversal.
    def visitTraversalMethod_choose_Traversal_Traversal(self, ctx:GremlinPPParser.TraversalMethod_choose_Traversal_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_choose_Traversal_Traversal_Traversal.
    def visitTraversalMethod_choose_Traversal_Traversal_Traversal(self, ctx:GremlinPPParser.TraversalMethod_choose_Traversal_Traversal_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_coalesce.
    def visitTraversalMethod_coalesce(self, ctx:GremlinPPParser.TraversalMethod_coalesceContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_coin.
    def visitTraversalMethod_coin(self, ctx:GremlinPPParser.TraversalMethod_coinContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_combine_Object.
    def visitTraversalMethod_combine_Object(self, ctx:GremlinPPParser.TraversalMethod_combine_ObjectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_concat_Traversal_Traversal.
    def visitTraversalMethod_concat_Traversal_Traversal(self, ctx:GremlinPPParser.TraversalMethod_concat_Traversal_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_concat_String.
    def visitTraversalMethod_concat_String(self, ctx:GremlinPPParser.TraversalMethod_concat_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_conjoin_String.
    def visitTraversalMethod_conjoin_String(self, ctx:GremlinPPParser.TraversalMethod_conjoin_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_connectedComponent.
    def visitTraversalMethod_connectedComponent(self, ctx:GremlinPPParser.TraversalMethod_connectedComponentContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_constant.
    def visitTraversalMethod_constant(self, ctx:GremlinPPParser.TraversalMethod_constantContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_count_Empty.
    def visitTraversalMethod_count_Empty(self, ctx:GremlinPPParser.TraversalMethod_count_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_count_Scope.
    def visitTraversalMethod_count_Scope(self, ctx:GremlinPPParser.TraversalMethod_count_ScopeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_cyclicPath.
    def visitTraversalMethod_cyclicPath(self, ctx:GremlinPPParser.TraversalMethod_cyclicPathContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_dateAdd.
    def visitTraversalMethod_dateAdd(self, ctx:GremlinPPParser.TraversalMethod_dateAddContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_dateDiff_Traversal.
    def visitTraversalMethod_dateDiff_Traversal(self, ctx:GremlinPPParser.TraversalMethod_dateDiff_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_dateDiff_Date.
    def visitTraversalMethod_dateDiff_Date(self, ctx:GremlinPPParser.TraversalMethod_dateDiff_DateContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_dedup_Scope_String.
    def visitTraversalMethod_dedup_Scope_String(self, ctx:GremlinPPParser.TraversalMethod_dedup_Scope_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_dedup_String.
    def visitTraversalMethod_dedup_String(self, ctx:GremlinPPParser.TraversalMethod_dedup_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_difference_Object.
    def visitTraversalMethod_difference_Object(self, ctx:GremlinPPParser.TraversalMethod_difference_ObjectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_discard.
    def visitTraversalMethod_discard(self, ctx:GremlinPPParser.TraversalMethod_discardContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_disjunct_Object.
    def visitTraversalMethod_disjunct_Object(self, ctx:GremlinPPParser.TraversalMethod_disjunct_ObjectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_drop.
    def visitTraversalMethod_drop(self, ctx:GremlinPPParser.TraversalMethod_dropContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_element.
    def visitTraversalMethod_element(self, ctx:GremlinPPParser.TraversalMethod_elementContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_elementMap.
    def visitTraversalMethod_elementMap(self, ctx:GremlinPPParser.TraversalMethod_elementMapContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_emit_Empty.
    def visitTraversalMethod_emit_Empty(self, ctx:GremlinPPParser.TraversalMethod_emit_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_emit_Predicate.
    def visitTraversalMethod_emit_Predicate(self, ctx:GremlinPPParser.TraversalMethod_emit_PredicateContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_emit_Traversal.
    def visitTraversalMethod_emit_Traversal(self, ctx:GremlinPPParser.TraversalMethod_emit_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_fail_Empty.
    def visitTraversalMethod_fail_Empty(self, ctx:GremlinPPParser.TraversalMethod_fail_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_fail_String.
    def visitTraversalMethod_fail_String(self, ctx:GremlinPPParser.TraversalMethod_fail_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_filter_Predicate.
    def visitTraversalMethod_filter_Predicate(self, ctx:GremlinPPParser.TraversalMethod_filter_PredicateContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_filter_Traversal.
    def visitTraversalMethod_filter_Traversal(self, ctx:GremlinPPParser.TraversalMethod_filter_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_flatMap.
    def visitTraversalMethod_flatMap(self, ctx:GremlinPPParser.TraversalMethod_flatMapContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_fold_Empty.
    def visitTraversalMethod_fold_Empty(self, ctx:GremlinPPParser.TraversalMethod_fold_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_fold_Object_BiFunction.
    def visitTraversalMethod_fold_Object_BiFunction(self, ctx:GremlinPPParser.TraversalMethod_fold_Object_BiFunctionContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_format_String.
    def visitTraversalMethod_format_String(self, ctx:GremlinPPParser.TraversalMethod_format_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_from_String.
    def visitTraversalMethod_from_String(self, ctx:GremlinPPParser.TraversalMethod_from_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_from_Traversal.
    def visitTraversalMethod_from_Traversal(self, ctx:GremlinPPParser.TraversalMethod_from_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_group_Empty.
    def visitTraversalMethod_group_Empty(self, ctx:GremlinPPParser.TraversalMethod_group_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_group_String.
    def visitTraversalMethod_group_String(self, ctx:GremlinPPParser.TraversalMethod_group_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_groupCount_Empty.
    def visitTraversalMethod_groupCount_Empty(self, ctx:GremlinPPParser.TraversalMethod_groupCount_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_groupCount_String.
    def visitTraversalMethod_groupCount_String(self, ctx:GremlinPPParser.TraversalMethod_groupCount_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_has_String.
    def visitTraversalMethod_has_String(self, ctx:GremlinPPParser.TraversalMethod_has_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_has_String_Object.
    def visitTraversalMethod_has_String_Object(self, ctx:GremlinPPParser.TraversalMethod_has_String_ObjectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_has_String_P.
    def visitTraversalMethod_has_String_P(self, ctx:GremlinPPParser.TraversalMethod_has_String_PContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_has_String_String_Object.
    def visitTraversalMethod_has_String_String_Object(self, ctx:GremlinPPParser.TraversalMethod_has_String_String_ObjectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_has_String_String_P.
    def visitTraversalMethod_has_String_String_P(self, ctx:GremlinPPParser.TraversalMethod_has_String_String_PContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_has_T_Object.
    def visitTraversalMethod_has_T_Object(self, ctx:GremlinPPParser.TraversalMethod_has_T_ObjectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_has_T_P.
    def visitTraversalMethod_has_T_P(self, ctx:GremlinPPParser.TraversalMethod_has_T_PContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_hasId_Object_Object.
    def visitTraversalMethod_hasId_Object_Object(self, ctx:GremlinPPParser.TraversalMethod_hasId_Object_ObjectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_hasId_P.
    def visitTraversalMethod_hasId_P(self, ctx:GremlinPPParser.TraversalMethod_hasId_PContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_hasKey_P.
    def visitTraversalMethod_hasKey_P(self, ctx:GremlinPPParser.TraversalMethod_hasKey_PContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_hasKey_String_String.
    def visitTraversalMethod_hasKey_String_String(self, ctx:GremlinPPParser.TraversalMethod_hasKey_String_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_hasLabel_P.
    def visitTraversalMethod_hasLabel_P(self, ctx:GremlinPPParser.TraversalMethod_hasLabel_PContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_hasLabel_String_String.
    def visitTraversalMethod_hasLabel_String_String(self, ctx:GremlinPPParser.TraversalMethod_hasLabel_String_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_hasNot.
    def visitTraversalMethod_hasNot(self, ctx:GremlinPPParser.TraversalMethod_hasNotContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_hasValue_Object_Object.
    def visitTraversalMethod_hasValue_Object_Object(self, ctx:GremlinPPParser.TraversalMethod_hasValue_Object_ObjectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_hasValue_P.
    def visitTraversalMethod_hasValue_P(self, ctx:GremlinPPParser.TraversalMethod_hasValue_PContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_id.
    def visitTraversalMethod_id(self, ctx:GremlinPPParser.TraversalMethod_idContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_identity.
    def visitTraversalMethod_identity(self, ctx:GremlinPPParser.TraversalMethod_identityContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_in.
    def visitTraversalMethod_in(self, ctx:GremlinPPParser.TraversalMethod_inContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_inE.
    def visitTraversalMethod_inE(self, ctx:GremlinPPParser.TraversalMethod_inEContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_intersect_Object.
    def visitTraversalMethod_intersect_Object(self, ctx:GremlinPPParser.TraversalMethod_intersect_ObjectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_inV.
    def visitTraversalMethod_inV(self, ctx:GremlinPPParser.TraversalMethod_inVContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_index.
    def visitTraversalMethod_index(self, ctx:GremlinPPParser.TraversalMethod_indexContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_inject.
    def visitTraversalMethod_inject(self, ctx:GremlinPPParser.TraversalMethod_injectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_is_Object.
    def visitTraversalMethod_is_Object(self, ctx:GremlinPPParser.TraversalMethod_is_ObjectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_is_P.
    def visitTraversalMethod_is_P(self, ctx:GremlinPPParser.TraversalMethod_is_PContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_key.
    def visitTraversalMethod_key(self, ctx:GremlinPPParser.TraversalMethod_keyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_label.
    def visitTraversalMethod_label(self, ctx:GremlinPPParser.TraversalMethod_labelContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_length_Empty.
    def visitTraversalMethod_length_Empty(self, ctx:GremlinPPParser.TraversalMethod_length_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_length_Scope.
    def visitTraversalMethod_length_Scope(self, ctx:GremlinPPParser.TraversalMethod_length_ScopeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_limit_Scope_long.
    def visitTraversalMethod_limit_Scope_long(self, ctx:GremlinPPParser.TraversalMethod_limit_Scope_longContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_limit_long.
    def visitTraversalMethod_limit_long(self, ctx:GremlinPPParser.TraversalMethod_limit_longContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_local.
    def visitTraversalMethod_local(self, ctx:GremlinPPParser.TraversalMethod_localContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_loops_Empty.
    def visitTraversalMethod_loops_Empty(self, ctx:GremlinPPParser.TraversalMethod_loops_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_loops_String.
    def visitTraversalMethod_loops_String(self, ctx:GremlinPPParser.TraversalMethod_loops_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_lTrim_Empty.
    def visitTraversalMethod_lTrim_Empty(self, ctx:GremlinPPParser.TraversalMethod_lTrim_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_lTrim_Scope.
    def visitTraversalMethod_lTrim_Scope(self, ctx:GremlinPPParser.TraversalMethod_lTrim_ScopeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_map.
    def visitTraversalMethod_map(self, ctx:GremlinPPParser.TraversalMethod_mapContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_match.
    def visitTraversalMethod_match(self, ctx:GremlinPPParser.TraversalMethod_matchContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_math.
    def visitTraversalMethod_math(self, ctx:GremlinPPParser.TraversalMethod_mathContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_max_Empty.
    def visitTraversalMethod_max_Empty(self, ctx:GremlinPPParser.TraversalMethod_max_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_max_Scope.
    def visitTraversalMethod_max_Scope(self, ctx:GremlinPPParser.TraversalMethod_max_ScopeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_mean_Empty.
    def visitTraversalMethod_mean_Empty(self, ctx:GremlinPPParser.TraversalMethod_mean_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_mean_Scope.
    def visitTraversalMethod_mean_Scope(self, ctx:GremlinPPParser.TraversalMethod_mean_ScopeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_merge_Object.
    def visitTraversalMethod_merge_Object(self, ctx:GremlinPPParser.TraversalMethod_merge_ObjectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_mergeV_empty.
    def visitTraversalMethod_mergeV_empty(self, ctx:GremlinPPParser.TraversalMethod_mergeV_emptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_mergeV_Map.
    def visitTraversalMethod_mergeV_Map(self, ctx:GremlinPPParser.TraversalMethod_mergeV_MapContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_mergeV_Traversal.
    def visitTraversalMethod_mergeV_Traversal(self, ctx:GremlinPPParser.TraversalMethod_mergeV_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_mergeE_empty.
    def visitTraversalMethod_mergeE_empty(self, ctx:GremlinPPParser.TraversalMethod_mergeE_emptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_mergeE_Map.
    def visitTraversalMethod_mergeE_Map(self, ctx:GremlinPPParser.TraversalMethod_mergeE_MapContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_mergeE_Traversal.
    def visitTraversalMethod_mergeE_Traversal(self, ctx:GremlinPPParser.TraversalMethod_mergeE_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_min_Empty.
    def visitTraversalMethod_min_Empty(self, ctx:GremlinPPParser.TraversalMethod_min_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_min_Scope.
    def visitTraversalMethod_min_Scope(self, ctx:GremlinPPParser.TraversalMethod_min_ScopeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_none_P.
    def visitTraversalMethod_none_P(self, ctx:GremlinPPParser.TraversalMethod_none_PContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_not.
    def visitTraversalMethod_not(self, ctx:GremlinPPParser.TraversalMethod_notContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_option_Predicate_Traversal.
    def visitTraversalMethod_option_Predicate_Traversal(self, ctx:GremlinPPParser.TraversalMethod_option_Predicate_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_option_Merge_Map.
    def visitTraversalMethod_option_Merge_Map(self, ctx:GremlinPPParser.TraversalMethod_option_Merge_MapContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_option_Merge_Map_Cardinality.
    def visitTraversalMethod_option_Merge_Map_Cardinality(self, ctx:GremlinPPParser.TraversalMethod_option_Merge_Map_CardinalityContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_option_Merge_Traversal.
    def visitTraversalMethod_option_Merge_Traversal(self, ctx:GremlinPPParser.TraversalMethod_option_Merge_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_option_Object_Traversal.
    def visitTraversalMethod_option_Object_Traversal(self, ctx:GremlinPPParser.TraversalMethod_option_Object_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_option_Traversal.
    def visitTraversalMethod_option_Traversal(self, ctx:GremlinPPParser.TraversalMethod_option_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_optional.
    def visitTraversalMethod_optional(self, ctx:GremlinPPParser.TraversalMethod_optionalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_or.
    def visitTraversalMethod_or(self, ctx:GremlinPPParser.TraversalMethod_orContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_order_Empty.
    def visitTraversalMethod_order_Empty(self, ctx:GremlinPPParser.TraversalMethod_order_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_order_Scope.
    def visitTraversalMethod_order_Scope(self, ctx:GremlinPPParser.TraversalMethod_order_ScopeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_otherV.
    def visitTraversalMethod_otherV(self, ctx:GremlinPPParser.TraversalMethod_otherVContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_out.
    def visitTraversalMethod_out(self, ctx:GremlinPPParser.TraversalMethod_outContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_outE.
    def visitTraversalMethod_outE(self, ctx:GremlinPPParser.TraversalMethod_outEContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_outV.
    def visitTraversalMethod_outV(self, ctx:GremlinPPParser.TraversalMethod_outVContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_pageRank_Empty.
    def visitTraversalMethod_pageRank_Empty(self, ctx:GremlinPPParser.TraversalMethod_pageRank_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_pageRank_double.
    def visitTraversalMethod_pageRank_double(self, ctx:GremlinPPParser.TraversalMethod_pageRank_doubleContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_path.
    def visitTraversalMethod_path(self, ctx:GremlinPPParser.TraversalMethod_pathContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_peerPressure.
    def visitTraversalMethod_peerPressure(self, ctx:GremlinPPParser.TraversalMethod_peerPressureContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_product_Object.
    def visitTraversalMethod_product_Object(self, ctx:GremlinPPParser.TraversalMethod_product_ObjectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_profile_Empty.
    def visitTraversalMethod_profile_Empty(self, ctx:GremlinPPParser.TraversalMethod_profile_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_profile_String.
    def visitTraversalMethod_profile_String(self, ctx:GremlinPPParser.TraversalMethod_profile_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_project.
    def visitTraversalMethod_project(self, ctx:GremlinPPParser.TraversalMethod_projectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_properties.
    def visitTraversalMethod_properties(self, ctx:GremlinPPParser.TraversalMethod_propertiesContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_property_Cardinality_Object_Object_Object.
    def visitTraversalMethod_property_Cardinality_Object_Object_Object(self, ctx:GremlinPPParser.TraversalMethod_property_Cardinality_Object_Object_ObjectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_property_Cardinality_Object.
    def visitTraversalMethod_property_Cardinality_Object(self, ctx:GremlinPPParser.TraversalMethod_property_Cardinality_ObjectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_property_Object_Object_Object.
    def visitTraversalMethod_property_Object_Object_Object(self, ctx:GremlinPPParser.TraversalMethod_property_Object_Object_ObjectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_property_Object.
    def visitTraversalMethod_property_Object(self, ctx:GremlinPPParser.TraversalMethod_property_ObjectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_propertyMap.
    def visitTraversalMethod_propertyMap(self, ctx:GremlinPPParser.TraversalMethod_propertyMapContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_range_Scope_long_long.
    def visitTraversalMethod_range_Scope_long_long(self, ctx:GremlinPPParser.TraversalMethod_range_Scope_long_longContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_range_long_long.
    def visitTraversalMethod_range_long_long(self, ctx:GremlinPPParser.TraversalMethod_range_long_longContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_read.
    def visitTraversalMethod_read(self, ctx:GremlinPPParser.TraversalMethod_readContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_repeat_String_Traversal.
    def visitTraversalMethod_repeat_String_Traversal(self, ctx:GremlinPPParser.TraversalMethod_repeat_String_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_repeat_Traversal.
    def visitTraversalMethod_repeat_Traversal(self, ctx:GremlinPPParser.TraversalMethod_repeat_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_replace_String_String.
    def visitTraversalMethod_replace_String_String(self, ctx:GremlinPPParser.TraversalMethod_replace_String_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_replace_Scope_String_String.
    def visitTraversalMethod_replace_Scope_String_String(self, ctx:GremlinPPParser.TraversalMethod_replace_Scope_String_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_reverse_Empty.
    def visitTraversalMethod_reverse_Empty(self, ctx:GremlinPPParser.TraversalMethod_reverse_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_rTrim_Empty.
    def visitTraversalMethod_rTrim_Empty(self, ctx:GremlinPPParser.TraversalMethod_rTrim_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_rTrim_Scope.
    def visitTraversalMethod_rTrim_Scope(self, ctx:GremlinPPParser.TraversalMethod_rTrim_ScopeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_sack_BiFunction.
    def visitTraversalMethod_sack_BiFunction(self, ctx:GremlinPPParser.TraversalMethod_sack_BiFunctionContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_sack_Empty.
    def visitTraversalMethod_sack_Empty(self, ctx:GremlinPPParser.TraversalMethod_sack_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_sample_Scope_int.
    def visitTraversalMethod_sample_Scope_int(self, ctx:GremlinPPParser.TraversalMethod_sample_Scope_intContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_sample_int.
    def visitTraversalMethod_sample_int(self, ctx:GremlinPPParser.TraversalMethod_sample_intContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_select_Column.
    def visitTraversalMethod_select_Column(self, ctx:GremlinPPParser.TraversalMethod_select_ColumnContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_select_Pop_String.
    def visitTraversalMethod_select_Pop_String(self, ctx:GremlinPPParser.TraversalMethod_select_Pop_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_select_Pop_String_String_String.
    def visitTraversalMethod_select_Pop_String_String_String(self, ctx:GremlinPPParser.TraversalMethod_select_Pop_String_String_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_select_Pop_Traversal.
    def visitTraversalMethod_select_Pop_Traversal(self, ctx:GremlinPPParser.TraversalMethod_select_Pop_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_select_String.
    def visitTraversalMethod_select_String(self, ctx:GremlinPPParser.TraversalMethod_select_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_select_String_String_String.
    def visitTraversalMethod_select_String_String_String(self, ctx:GremlinPPParser.TraversalMethod_select_String_String_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_select_Traversal.
    def visitTraversalMethod_select_Traversal(self, ctx:GremlinPPParser.TraversalMethod_select_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_shortestPath.
    def visitTraversalMethod_shortestPath(self, ctx:GremlinPPParser.TraversalMethod_shortestPathContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_sideEffect.
    def visitTraversalMethod_sideEffect(self, ctx:GremlinPPParser.TraversalMethod_sideEffectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_simplePath.
    def visitTraversalMethod_simplePath(self, ctx:GremlinPPParser.TraversalMethod_simplePathContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_skip_Scope_long.
    def visitTraversalMethod_skip_Scope_long(self, ctx:GremlinPPParser.TraversalMethod_skip_Scope_longContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_skip_long.
    def visitTraversalMethod_skip_long(self, ctx:GremlinPPParser.TraversalMethod_skip_longContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_split_String.
    def visitTraversalMethod_split_String(self, ctx:GremlinPPParser.TraversalMethod_split_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_split_Scope_String.
    def visitTraversalMethod_split_Scope_String(self, ctx:GremlinPPParser.TraversalMethod_split_Scope_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_subgraph.
    def visitTraversalMethod_subgraph(self, ctx:GremlinPPParser.TraversalMethod_subgraphContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_substring_int.
    def visitTraversalMethod_substring_int(self, ctx:GremlinPPParser.TraversalMethod_substring_intContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_substring_Scope_int.
    def visitTraversalMethod_substring_Scope_int(self, ctx:GremlinPPParser.TraversalMethod_substring_Scope_intContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_substring_int_int.
    def visitTraversalMethod_substring_int_int(self, ctx:GremlinPPParser.TraversalMethod_substring_int_intContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_substring_Scope_int_int.
    def visitTraversalMethod_substring_Scope_int_int(self, ctx:GremlinPPParser.TraversalMethod_substring_Scope_int_intContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_sum_Empty.
    def visitTraversalMethod_sum_Empty(self, ctx:GremlinPPParser.TraversalMethod_sum_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_sum_Scope.
    def visitTraversalMethod_sum_Scope(self, ctx:GremlinPPParser.TraversalMethod_sum_ScopeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_tail_Empty.
    def visitTraversalMethod_tail_Empty(self, ctx:GremlinPPParser.TraversalMethod_tail_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_tail_Scope.
    def visitTraversalMethod_tail_Scope(self, ctx:GremlinPPParser.TraversalMethod_tail_ScopeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_tail_Scope_long.
    def visitTraversalMethod_tail_Scope_long(self, ctx:GremlinPPParser.TraversalMethod_tail_Scope_longContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_tail_long.
    def visitTraversalMethod_tail_long(self, ctx:GremlinPPParser.TraversalMethod_tail_longContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_timeLimit.
    def visitTraversalMethod_timeLimit(self, ctx:GremlinPPParser.TraversalMethod_timeLimitContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_times.
    def visitTraversalMethod_times(self, ctx:GremlinPPParser.TraversalMethod_timesContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_to_Direction_String.
    def visitTraversalMethod_to_Direction_String(self, ctx:GremlinPPParser.TraversalMethod_to_Direction_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_to_String.
    def visitTraversalMethod_to_String(self, ctx:GremlinPPParser.TraversalMethod_to_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_to_Traversal.
    def visitTraversalMethod_to_Traversal(self, ctx:GremlinPPParser.TraversalMethod_to_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_toE.
    def visitTraversalMethod_toE(self, ctx:GremlinPPParser.TraversalMethod_toEContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_toLower_Empty.
    def visitTraversalMethod_toLower_Empty(self, ctx:GremlinPPParser.TraversalMethod_toLower_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_toLower_Scope.
    def visitTraversalMethod_toLower_Scope(self, ctx:GremlinPPParser.TraversalMethod_toLower_ScopeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_toUpper_Empty.
    def visitTraversalMethod_toUpper_Empty(self, ctx:GremlinPPParser.TraversalMethod_toUpper_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_toUpper_Scope.
    def visitTraversalMethod_toUpper_Scope(self, ctx:GremlinPPParser.TraversalMethod_toUpper_ScopeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_toV.
    def visitTraversalMethod_toV(self, ctx:GremlinPPParser.TraversalMethod_toVContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_tree_Empty.
    def visitTraversalMethod_tree_Empty(self, ctx:GremlinPPParser.TraversalMethod_tree_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_tree_String.
    def visitTraversalMethod_tree_String(self, ctx:GremlinPPParser.TraversalMethod_tree_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_trim_Empty.
    def visitTraversalMethod_trim_Empty(self, ctx:GremlinPPParser.TraversalMethod_trim_EmptyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_trim_Scope.
    def visitTraversalMethod_trim_Scope(self, ctx:GremlinPPParser.TraversalMethod_trim_ScopeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_unfold.
    def visitTraversalMethod_unfold(self, ctx:GremlinPPParser.TraversalMethod_unfoldContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_union.
    def visitTraversalMethod_union(self, ctx:GremlinPPParser.TraversalMethod_unionContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_until_Predicate.
    def visitTraversalMethod_until_Predicate(self, ctx:GremlinPPParser.TraversalMethod_until_PredicateContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_until_Traversal.
    def visitTraversalMethod_until_Traversal(self, ctx:GremlinPPParser.TraversalMethod_until_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_value.
    def visitTraversalMethod_value(self, ctx:GremlinPPParser.TraversalMethod_valueContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_valueMap_String.
    def visitTraversalMethod_valueMap_String(self, ctx:GremlinPPParser.TraversalMethod_valueMap_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_valueMap_boolean_String.
    def visitTraversalMethod_valueMap_boolean_String(self, ctx:GremlinPPParser.TraversalMethod_valueMap_boolean_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_values.
    def visitTraversalMethod_values(self, ctx:GremlinPPParser.TraversalMethod_valuesContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_where_P.
    def visitTraversalMethod_where_P(self, ctx:GremlinPPParser.TraversalMethod_where_PContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_where_String_P.
    def visitTraversalMethod_where_String_P(self, ctx:GremlinPPParser.TraversalMethod_where_String_PContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_where_Traversal.
    def visitTraversalMethod_where_Traversal(self, ctx:GremlinPPParser.TraversalMethod_where_TraversalContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_with_String.
    def visitTraversalMethod_with_String(self, ctx:GremlinPPParser.TraversalMethod_with_StringContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_with_String_Object.
    def visitTraversalMethod_with_String_Object(self, ctx:GremlinPPParser.TraversalMethod_with_String_ObjectContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_write.
    def visitTraversalMethod_write(self, ctx:GremlinPPParser.TraversalMethod_writeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalStrategy.
    def visitTraversalStrategy(self, ctx:GremlinPPParser.TraversalStrategyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#configuration.
    def visitConfiguration(self, ctx:GremlinPPParser.ConfigurationContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalScope.
    def visitTraversalScope(self, ctx:GremlinPPParser.TraversalScopeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalBarrier.
    def visitTraversalBarrier(self, ctx:GremlinPPParser.TraversalBarrierContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalT.
    def visitTraversalT(self, ctx:GremlinPPParser.TraversalTContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalTShort.
    def visitTraversalTShort(self, ctx:GremlinPPParser.TraversalTShortContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalTLong.
    def visitTraversalTLong(self, ctx:GremlinPPParser.TraversalTLongContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMerge.
    def visitTraversalMerge(self, ctx:GremlinPPParser.TraversalMergeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalOrder.
    def visitTraversalOrder(self, ctx:GremlinPPParser.TraversalOrderContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalDirection.
    def visitTraversalDirection(self, ctx:GremlinPPParser.TraversalDirectionContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalDirectionShort.
    def visitTraversalDirectionShort(self, ctx:GremlinPPParser.TraversalDirectionShortContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalDirectionLong.
    def visitTraversalDirectionLong(self, ctx:GremlinPPParser.TraversalDirectionLongContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalCardinality.
    def visitTraversalCardinality(self, ctx:GremlinPPParser.TraversalCardinalityContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalColumn.
    def visitTraversalColumn(self, ctx:GremlinPPParser.TraversalColumnContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPop.
    def visitTraversalPop(self, ctx:GremlinPPParser.TraversalPopContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalOperator.
    def visitTraversalOperator(self, ctx:GremlinPPParser.TraversalOperatorContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPick.
    def visitTraversalPick(self, ctx:GremlinPPParser.TraversalPickContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalDT.
    def visitTraversalDT(self, ctx:GremlinPPParser.TraversalDTContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalGType.
    def visitTraversalGType(self, ctx:GremlinPPParser.TraversalGTypeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate.
    def visitTraversalPredicate(self, ctx:GremlinPPParser.TraversalPredicateContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalTerminalMethod.
    def visitTraversalTerminalMethod(self, ctx:GremlinPPParser.TraversalTerminalMethodContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalSackMethod.
    def visitTraversalSackMethod(self, ctx:GremlinPPParser.TraversalSackMethodContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalComparator.
    def visitTraversalComparator(self, ctx:GremlinPPParser.TraversalComparatorContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalFunction.
    def visitTraversalFunction(self, ctx:GremlinPPParser.TraversalFunctionContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalBiFunction.
    def visitTraversalBiFunction(self, ctx:GremlinPPParser.TraversalBiFunctionContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_eq.
    def visitTraversalPredicate_eq(self, ctx:GremlinPPParser.TraversalPredicate_eqContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_neq.
    def visitTraversalPredicate_neq(self, ctx:GremlinPPParser.TraversalPredicate_neqContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_typeOf.
    def visitTraversalPredicate_typeOf(self, ctx:GremlinPPParser.TraversalPredicate_typeOfContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_lt.
    def visitTraversalPredicate_lt(self, ctx:GremlinPPParser.TraversalPredicate_ltContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_lte.
    def visitTraversalPredicate_lte(self, ctx:GremlinPPParser.TraversalPredicate_lteContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_gt.
    def visitTraversalPredicate_gt(self, ctx:GremlinPPParser.TraversalPredicate_gtContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_gte.
    def visitTraversalPredicate_gte(self, ctx:GremlinPPParser.TraversalPredicate_gteContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_inside.
    def visitTraversalPredicate_inside(self, ctx:GremlinPPParser.TraversalPredicate_insideContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_outside.
    def visitTraversalPredicate_outside(self, ctx:GremlinPPParser.TraversalPredicate_outsideContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_between.
    def visitTraversalPredicate_between(self, ctx:GremlinPPParser.TraversalPredicate_betweenContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_within.
    def visitTraversalPredicate_within(self, ctx:GremlinPPParser.TraversalPredicate_withinContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_without.
    def visitTraversalPredicate_without(self, ctx:GremlinPPParser.TraversalPredicate_withoutContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_not.
    def visitTraversalPredicate_not(self, ctx:GremlinPPParser.TraversalPredicate_notContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_containing.
    def visitTraversalPredicate_containing(self, ctx:GremlinPPParser.TraversalPredicate_containingContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_notContaining.
    def visitTraversalPredicate_notContaining(self, ctx:GremlinPPParser.TraversalPredicate_notContainingContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_startingWith.
    def visitTraversalPredicate_startingWith(self, ctx:GremlinPPParser.TraversalPredicate_startingWithContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_notStartingWith.
    def visitTraversalPredicate_notStartingWith(self, ctx:GremlinPPParser.TraversalPredicate_notStartingWithContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_endingWith.
    def visitTraversalPredicate_endingWith(self, ctx:GremlinPPParser.TraversalPredicate_endingWithContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_notEndingWith.
    def visitTraversalPredicate_notEndingWith(self, ctx:GremlinPPParser.TraversalPredicate_notEndingWithContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_regex.
    def visitTraversalPredicate_regex(self, ctx:GremlinPPParser.TraversalPredicate_regexContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalPredicate_notRegex.
    def visitTraversalPredicate_notRegex(self, ctx:GremlinPPParser.TraversalPredicate_notRegexContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalTerminalMethod_explain.
    def visitTraversalTerminalMethod_explain(self, ctx:GremlinPPParser.TraversalTerminalMethod_explainContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalTerminalMethod_hasNext.
    def visitTraversalTerminalMethod_hasNext(self, ctx:GremlinPPParser.TraversalTerminalMethod_hasNextContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalTerminalMethod_iterate.
    def visitTraversalTerminalMethod_iterate(self, ctx:GremlinPPParser.TraversalTerminalMethod_iterateContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalTerminalMethod_tryNext.
    def visitTraversalTerminalMethod_tryNext(self, ctx:GremlinPPParser.TraversalTerminalMethod_tryNextContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalTerminalMethod_next.
    def visitTraversalTerminalMethod_next(self, ctx:GremlinPPParser.TraversalTerminalMethod_nextContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalTerminalMethod_toList.
    def visitTraversalTerminalMethod_toList(self, ctx:GremlinPPParser.TraversalTerminalMethod_toListContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalTerminalMethod_toSet.
    def visitTraversalTerminalMethod_toSet(self, ctx:GremlinPPParser.TraversalTerminalMethod_toSetContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalTerminalMethod_toBulkSet.
    def visitTraversalTerminalMethod_toBulkSet(self, ctx:GremlinPPParser.TraversalTerminalMethod_toBulkSetContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#withOptionKeys.
    def visitWithOptionKeys(self, ctx:GremlinPPParser.WithOptionKeysContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#connectedComponentConstants.
    def visitConnectedComponentConstants(self, ctx:GremlinPPParser.ConnectedComponentConstantsContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#pageRankConstants.
    def visitPageRankConstants(self, ctx:GremlinPPParser.PageRankConstantsContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#peerPressureConstants.
    def visitPeerPressureConstants(self, ctx:GremlinPPParser.PeerPressureConstantsContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#shortestPathConstants.
    def visitShortestPathConstants(self, ctx:GremlinPPParser.ShortestPathConstantsContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#withOptionsValues.
    def visitWithOptionsValues(self, ctx:GremlinPPParser.WithOptionsValuesContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#ioOptionsKeys.
    def visitIoOptionsKeys(self, ctx:GremlinPPParser.IoOptionsKeysContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#ioOptionsValues.
    def visitIoOptionsValues(self, ctx:GremlinPPParser.IoOptionsValuesContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#connectedComponentConstants_component.
    def visitConnectedComponentConstants_component(self, ctx:GremlinPPParser.ConnectedComponentConstants_componentContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#connectedComponentConstants_edges.
    def visitConnectedComponentConstants_edges(self, ctx:GremlinPPParser.ConnectedComponentConstants_edgesContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#connectedComponentConstants_propertyName.
    def visitConnectedComponentConstants_propertyName(self, ctx:GremlinPPParser.ConnectedComponentConstants_propertyNameContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#pageRankConstants_edges.
    def visitPageRankConstants_edges(self, ctx:GremlinPPParser.PageRankConstants_edgesContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#pageRankConstants_times.
    def visitPageRankConstants_times(self, ctx:GremlinPPParser.PageRankConstants_timesContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#pageRankConstants_propertyName.
    def visitPageRankConstants_propertyName(self, ctx:GremlinPPParser.PageRankConstants_propertyNameContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#peerPressureConstants_edges.
    def visitPeerPressureConstants_edges(self, ctx:GremlinPPParser.PeerPressureConstants_edgesContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#peerPressureConstants_times.
    def visitPeerPressureConstants_times(self, ctx:GremlinPPParser.PeerPressureConstants_timesContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#peerPressureConstants_propertyName.
    def visitPeerPressureConstants_propertyName(self, ctx:GremlinPPParser.PeerPressureConstants_propertyNameContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#shortestPathConstants_target.
    def visitShortestPathConstants_target(self, ctx:GremlinPPParser.ShortestPathConstants_targetContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#shortestPathConstants_edges.
    def visitShortestPathConstants_edges(self, ctx:GremlinPPParser.ShortestPathConstants_edgesContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#shortestPathConstants_distance.
    def visitShortestPathConstants_distance(self, ctx:GremlinPPParser.ShortestPathConstants_distanceContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#shortestPathConstants_maxDistance.
    def visitShortestPathConstants_maxDistance(self, ctx:GremlinPPParser.ShortestPathConstants_maxDistanceContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#shortestPathConstants_includeEdges.
    def visitShortestPathConstants_includeEdges(self, ctx:GremlinPPParser.ShortestPathConstants_includeEdgesContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#withOptionsConstants_tokens.
    def visitWithOptionsConstants_tokens(self, ctx:GremlinPPParser.WithOptionsConstants_tokensContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#withOptionsConstants_none.
    def visitWithOptionsConstants_none(self, ctx:GremlinPPParser.WithOptionsConstants_noneContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#withOptionsConstants_ids.
    def visitWithOptionsConstants_ids(self, ctx:GremlinPPParser.WithOptionsConstants_idsContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#withOptionsConstants_labels.
    def visitWithOptionsConstants_labels(self, ctx:GremlinPPParser.WithOptionsConstants_labelsContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#withOptionsConstants_keys.
    def visitWithOptionsConstants_keys(self, ctx:GremlinPPParser.WithOptionsConstants_keysContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#withOptionsConstants_values.
    def visitWithOptionsConstants_values(self, ctx:GremlinPPParser.WithOptionsConstants_valuesContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#withOptionsConstants_all.
    def visitWithOptionsConstants_all(self, ctx:GremlinPPParser.WithOptionsConstants_allContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#withOptionsConstants_indexer.
    def visitWithOptionsConstants_indexer(self, ctx:GremlinPPParser.WithOptionsConstants_indexerContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#withOptionsConstants_list.
    def visitWithOptionsConstants_list(self, ctx:GremlinPPParser.WithOptionsConstants_listContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#withOptionsConstants_map.
    def visitWithOptionsConstants_map(self, ctx:GremlinPPParser.WithOptionsConstants_mapContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#ioOptionsConstants_reader.
    def visitIoOptionsConstants_reader(self, ctx:GremlinPPParser.IoOptionsConstants_readerContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#ioOptionsConstants_writer.
    def visitIoOptionsConstants_writer(self, ctx:GremlinPPParser.IoOptionsConstants_writerContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#ioOptionsConstants_gryo.
    def visitIoOptionsConstants_gryo(self, ctx:GremlinPPParser.IoOptionsConstants_gryoContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#ioOptionsConstants_graphson.
    def visitIoOptionsConstants_graphson(self, ctx:GremlinPPParser.IoOptionsConstants_graphsonContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#ioOptionsConstants_graphml.
    def visitIoOptionsConstants_graphml(self, ctx:GremlinPPParser.IoOptionsConstants_graphmlContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#connectedComponentStringConstant.
    def visitConnectedComponentStringConstant(self, ctx:GremlinPPParser.ConnectedComponentStringConstantContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#pageRankStringConstant.
    def visitPageRankStringConstant(self, ctx:GremlinPPParser.PageRankStringConstantContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#peerPressureStringConstant.
    def visitPeerPressureStringConstant(self, ctx:GremlinPPParser.PeerPressureStringConstantContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#shortestPathStringConstant.
    def visitShortestPathStringConstant(self, ctx:GremlinPPParser.ShortestPathStringConstantContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#withOptionsStringConstant.
    def visitWithOptionsStringConstant(self, ctx:GremlinPPParser.WithOptionsStringConstantContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#ioOptionsStringConstant.
    def visitIoOptionsStringConstant(self, ctx:GremlinPPParser.IoOptionsStringConstantContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#booleanArgument.
    def visitBooleanArgument(self, ctx:GremlinPPParser.BooleanArgumentContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#integerArgument.
    def visitIntegerArgument(self, ctx:GremlinPPParser.IntegerArgumentContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#stringArgument.
    def visitStringArgument(self, ctx:GremlinPPParser.StringArgumentContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#stringNullableArgument.
    def visitStringNullableArgument(self, ctx:GremlinPPParser.StringNullableArgumentContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#stringNullableArgumentVarargs.
    def visitStringNullableArgumentVarargs(self, ctx:GremlinPPParser.StringNullableArgumentVarargsContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#dateArgument.
    def visitDateArgument(self, ctx:GremlinPPParser.DateArgumentContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#genericArgument.
    def visitGenericArgument(self, ctx:GremlinPPParser.GenericArgumentContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#genericArgumentVarargs.
    def visitGenericArgumentVarargs(self, ctx:GremlinPPParser.GenericArgumentVarargsContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#genericMapArgument.
    def visitGenericMapArgument(self, ctx:GremlinPPParser.GenericMapArgumentContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#genericMapNullableArgument.
    def visitGenericMapNullableArgument(self, ctx:GremlinPPParser.GenericMapNullableArgumentContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalStrategyVarargs.
    def visitTraversalStrategyVarargs(self, ctx:GremlinPPParser.TraversalStrategyVarargsContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalStrategyExpr.
    def visitTraversalStrategyExpr(self, ctx:GremlinPPParser.TraversalStrategyExprContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#classTypeList.
    def visitClassTypeList(self, ctx:GremlinPPParser.ClassTypeListContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#classTypeExpr.
    def visitClassTypeExpr(self, ctx:GremlinPPParser.ClassTypeExprContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#nestedTraversalList.
    def visitNestedTraversalList(self, ctx:GremlinPPParser.NestedTraversalListContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#nestedTraversalExpr.
    def visitNestedTraversalExpr(self, ctx:GremlinPPParser.NestedTraversalExprContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#genericCollectionLiteral.
    def visitGenericCollectionLiteral(self, ctx:GremlinPPParser.GenericCollectionLiteralContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#genericLiteralVarargs.
    def visitGenericLiteralVarargs(self, ctx:GremlinPPParser.GenericLiteralVarargsContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#genericLiteralExpr.
    def visitGenericLiteralExpr(self, ctx:GremlinPPParser.GenericLiteralExprContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#genericMapNullableLiteral.
    def visitGenericMapNullableLiteral(self, ctx:GremlinPPParser.GenericMapNullableLiteralContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#genericRangeLiteral.
    def visitGenericRangeLiteral(self, ctx:GremlinPPParser.GenericRangeLiteralContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#genericSetLiteral.
    def visitGenericSetLiteral(self, ctx:GremlinPPParser.GenericSetLiteralContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#stringNullableLiteralVarargs.
    def visitStringNullableLiteralVarargs(self, ctx:GremlinPPParser.StringNullableLiteralVarargsContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#genericLiteral.
    def visitGenericLiteral(self, ctx:GremlinPPParser.GenericLiteralContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#genericMapLiteral.
    def visitGenericMapLiteral(self, ctx:GremlinPPParser.GenericMapLiteralContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#mapKey.
    def visitMapKey(self, ctx:GremlinPPParser.MapKeyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#mapEntry.
    def visitMapEntry(self, ctx:GremlinPPParser.MapEntryContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#stringLiteral.
    def visitStringLiteral(self, ctx:GremlinPPParser.StringLiteralContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#stringNullableLiteral.
    def visitStringNullableLiteral(self, ctx:GremlinPPParser.StringNullableLiteralContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#integerLiteral.
    def visitIntegerLiteral(self, ctx:GremlinPPParser.IntegerLiteralContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#floatLiteral.
    def visitFloatLiteral(self, ctx:GremlinPPParser.FloatLiteralContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#numericLiteral.
    def visitNumericLiteral(self, ctx:GremlinPPParser.NumericLiteralContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#booleanLiteral.
    def visitBooleanLiteral(self, ctx:GremlinPPParser.BooleanLiteralContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#dateLiteral.
    def visitDateLiteral(self, ctx:GremlinPPParser.DateLiteralContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#nullLiteral.
    def visitNullLiteral(self, ctx:GremlinPPParser.NullLiteralContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#nanLiteral.
    def visitNanLiteral(self, ctx:GremlinPPParser.NanLiteralContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#infLiteral.
    def visitInfLiteral(self, ctx:GremlinPPParser.InfLiteralContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#uuidLiteral.
    def visitUuidLiteral(self, ctx:GremlinPPParser.UuidLiteralContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#nakedKey.
    def visitNakedKey(self, ctx:GremlinPPParser.NakedKeyContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#classType.
    def visitClassType(self, ctx:GremlinPPParser.ClassTypeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#variable.
    def visitVariable(self, ctx:GremlinPPParser.VariableContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#keyword.
    def visitKeyword(self, ctx:GremlinPPParser.KeywordContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_textSearch.
    def visitTraversalMethod_textSearch(self, ctx:GremlinPPParser.TraversalMethod_textSearchContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_vectorSearch.
    def visitTraversalMethod_vectorSearch(self, ctx:GremlinPPParser.TraversalMethod_vectorSearchContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_semanticSearch.
    def visitTraversalMethod_semanticSearch(self, ctx:GremlinPPParser.TraversalMethod_semanticSearchContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#vectorArgument.
    def visitVectorArgument(self, ctx:GremlinPPParser.VectorArgumentContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#vectorLiteral.
    def visitVectorLiteral(self, ctx:GremlinPPParser.VectorLiteralContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_score.
    def visitTraversalMethod_score(self, ctx:GremlinPPParser.TraversalMethod_scoreContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#traversalMethod_file.
    def visitTraversalMethod_file(self, ctx:GremlinPPParser.TraversalMethod_fileContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#schemaStatement.
    def visitSchemaStatement(self, ctx:GremlinPPParser.SchemaStatementContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#vertexLabelDefinition.
    def visitVertexLabelDefinition(self, ctx:GremlinPPParser.VertexLabelDefinitionContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#edgeLabelDefinition.
    def visitEdgeLabelDefinition(self, ctx:GremlinPPParser.EdgeLabelDefinitionContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#labelMember.
    def visitLabelMember(self, ctx:GremlinPPParser.LabelMemberContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#descriptionClause.
    def visitDescriptionClause(self, ctx:GremlinPPParser.DescriptionClauseContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#connectClause.
    def visitConnectClause(self, ctx:GremlinPPParser.ConnectClauseContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#propertyDefinition.
    def visitPropertyDefinition(self, ctx:GremlinPPParser.PropertyDefinitionContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#propertyModifier.
    def visitPropertyModifier(self, ctx:GremlinPPParser.PropertyModifierContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#dataType.
    def visitDataType(self, ctx:GremlinPPParser.DataTypeContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#indexKind.
    def visitIndexKind(self, ctx:GremlinPPParser.IndexKindContext):
        return self.visitChildren(ctx)


    # Visit a parse tree produced by GremlinPPParser#gremlinppKeyword.
    def visitGremlinppKeyword(self, ctx:GremlinPPParser.GremlinppKeywordContext):
        return self.visitChildren(ctx)



del GremlinPPParser