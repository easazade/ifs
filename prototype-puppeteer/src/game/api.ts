import {
  getHello,
  setApiBaseUrl,
  createAction,
  deleteAction,
  getAction,
  listActions,
  updateAction,
  type CreateActionDto,
  type UpdateActionDto,
  type ActionResponseDto,
  createAssessment,
  deleteAssessment,
  getAssessment,
  listAssessments,
  updateAssessment,
  type CreateAssessmentDto,
  type UpdateAssessmentDto,
  type AssessmentResponseDto,
  createAssessmentResult,
  deleteAssessmentResult,
  getAssessmentResult,
  listAssessmentResults,
  updateAssessmentResult,
  type CreateAssessmentResultDto,
  type UpdateAssessmentResultDto,
  type AssessmentResultResponseDto,
  createAssessmentRule,
  deleteAssessmentRule,
  getAssessmentRule,
  listAssessmentRules,
  updateAssessmentRule,
  type CreateAssessmentRuleDto,
  type UpdateAssessmentRuleDto,
  type AssessmentRuleResponseDto,
  createAssessmentWeight,
  deleteAssessmentWeight,
  getAssessmentWeight,
  listAssessmentWeights,
  updateAssessmentWeight,
  type CreateAssessmentWeightDto,
  type UpdateAssessmentWeightDto,
  type AssessmentWeightResponseDto,
  createChange,
  deleteChange,
  getChange,
  listChanges,
  updateChange,
  type CreateChangeDto,
  type UpdateChangeDto,
  type ChangeResponseDto,
  createChangeItem,
  deleteChangeItem,
  getChangeItem,
  listChangeItems,
  updateChangeItem,
  type CreateChangeItemDto,
  type UpdateChangeItemDto,
  type ChangeItemResponseDto,
  createComment,
  deleteComment,
  getComment,
  listComments,
  updateComment,
  type CreateCommentDto,
  type UpdateCommentDto,
  type CommentResponseDto,
  createDecision,
  deleteDecision,
  getDecision,
  listDecisions,
  updateDecision,
  type CreateDecisionDto,
  type UpdateDecisionDto,
  type DecisionResponseDto,
  createDelegation,
  deleteDelegation,
  getDelegation,
  listDelegations,
  updateDelegation,
  type CreateDelegationDto,
  type UpdateDelegationDto,
  type DelegationResponseDto,
  createForum,
  deleteForum,
  getForum,
  listForums,
  updateForum,
  type CreateForumDto,
  type UpdateForumDto,
  type ForumResponseDto,
  createFunction,
  deleteFunction,
  getFunction,
  listFunctions,
  updateFunction,
  type CreateFunctionDto,
  type UpdateFunctionDto,
  type FunctionResponseDto,
  createFunctionExecution,
  deleteFunctionExecution,
  getFunctionExecution,
  listFunctionExecutions,
  updateFunctionExecution,
  type CreateFunctionExecutionDto,
  type UpdateFunctionExecutionDto,
  type FunctionExecutionResponseDto,
  createGeographicArea,
  deleteGeographicArea,
  getGeographicArea,
  listGeographicAreas,
  updateGeographicArea,
  type CreateGeographicAreaDto,
  type UpdateGeographicAreaDto,
  type GeographicAreaResponseDto,
  createGroup,
  deleteGroup,
  getGroup,
  listGroups,
  updateGroup,
  type CreateGroupDto,
  type UpdateGroupDto,
  type GroupResponseDto,
  createIntelligence,
  deleteIntelligence,
  getIntelligence,
  listIntelligences,
  updateIntelligence,
  type CreateIntelligenceDto,
  type UpdateIntelligenceDto,
  type IntelligenceResponseDto,
  createInvariant,
  deleteInvariant,
  getInvariant,
  listInvariants,
  updateInvariant,
  type CreateInvariantDto,
  type UpdateInvariantDto,
  type InvariantResponseDto,
  createLabel,
  deleteLabel,
  getLabel,
  listLabels,
  updateLabel,
  type CreateLabelDto,
  type UpdateLabelDto,
  type LabelResponseDto,
  createMeasurement,
  deleteMeasurement,
  getMeasurement,
  listMeasurements,
  updateMeasurement,
  type CreateMeasurementDto,
  type UpdateMeasurementDto,
  type MeasurementResponseDto,
  createMeasurementCalculation,
  deleteMeasurementCalculation,
  getMeasurementCalculation,
  listMeasurementCalculations,
  updateMeasurementCalculation,
  type CreateMeasurementCalculationDto,
  type UpdateMeasurementCalculationDto,
  type MeasurementCalculationResponseDto,
  createMeasurementCollection,
  deleteMeasurementCollection,
  getMeasurementCollection,
  listMeasurementCollections,
  updateMeasurementCollection,
  type CreateMeasurementCollectionDto,
  type UpdateMeasurementCollectionDto,
  type MeasurementCollectionResponseDto,
  createMeasurementInput,
  deleteMeasurementInput,
  getMeasurementInput,
  listMeasurementInputs,
  updateMeasurementInput,
  type CreateMeasurementInputDto,
  type UpdateMeasurementInputDto,
  type MeasurementInputResponseDto,
  createMeasurementMethod,
  deleteMeasurementMethod,
  getMeasurementMethod,
  listMeasurementMethods,
  updateMeasurementMethod,
  type CreateMeasurementMethodDto,
  type UpdateMeasurementMethodDto,
  type MeasurementMethodResponseDto,
  createMember,
  deleteMember,
  getMember,
  listMembers,
  updateMember,
  type CreateMemberDto,
  type UpdateMemberDto,
  type MemberResponseDto,
  createMetric,
  deleteMetric,
  getMetric,
  listMetrics,
  updateMetric,
  type CreateMetricDto,
  type UpdateMetricDto,
  type MetricResponseDto,
  createObservation,
  deleteObservation,
  getObservation,
  listObservations,
  updateObservation,
  type CreateObservationDto,
  type UpdateObservationDto,
  type ObservationResponseDto,
  createOccurrence,
  deleteOccurrence,
  getOccurrence,
  listOccurrences,
  updateOccurrence,
  type CreateOccurrenceDto,
  type UpdateOccurrenceDto,
  type OccurrenceResponseDto,
  createOrganization,
  deleteOrganization,
  getOrganization,
  listOrganizations,
  updateOrganization,
  type CreateOrganizationDto,
  type UpdateOrganizationDto,
  type OrganizationResponseDto,
  createPermission,
  deletePermission,
  getPermission,
  listPermissions,
  updatePermission,
  type CreatePermissionDto,
  type UpdatePermissionDto,
  type PermissionResponseDto,
  createPlace,
  deletePlace,
  getPlace,
  listPlaces,
  updatePlace,
  type CreatePlaceDto,
  type UpdatePlaceDto,
  type PlaceResponseDto,
  createProtocol,
  deleteProtocol,
  getProtocol,
  listProtocols,
  updateProtocol,
  type CreateProtocolDto,
  type UpdateProtocolDto,
  type ProtocolResponseDto,
  createRecurrence,
  deleteRecurrence,
  getRecurrence,
  listRecurrences,
  updateRecurrence,
  type CreateRecurrenceDto,
  type UpdateRecurrenceDto,
  type RecurrenceResponseDto,
  createRelationship,
  deleteRelationship,
  getRelationship,
  listRelationships,
  updateRelationship,
  type CreateRelationshipDto,
  type UpdateRelationshipDto,
  type RelationshipResponseDto,
  createRelationshipType,
  deleteRelationshipType,
  getRelationshipType,
  listRelationshipTypes,
  updateRelationshipType,
  type CreateRelationshipTypeDto,
  type UpdateRelationshipTypeDto,
  type RelationshipTypeResponseDto,
  createReviewComment,
  deleteReviewComment,
  getReviewComment,
  listReviewComments,
  updateReviewComment,
  type CreateReviewCommentDto,
  type UpdateReviewCommentDto,
  type ReviewCommentResponseDto,
  createRole,
  deleteRole,
  getRole,
  listRoles,
  updateRole,
  type CreateRoleDto,
  type UpdateRoleDto,
  type RoleResponseDto,
  createRule,
  deleteRule,
  getRule,
  listRules,
  updateRule,
  type CreateRuleDto,
  type UpdateRuleDto,
  type RuleResponseDto,
  createScope,
  deleteScope,
  getScope,
  listScopes,
  updateScope,
  type CreateScopeDto,
  type UpdateScopeDto,
  type ScopeResponseDto,
  createTask,
  deleteTask,
  getTask,
  listTasks,
  updateTask,
  type CreateTaskDto,
  type UpdateTaskDto,
  type TaskResponseDto,
  createTaskExecution,
  deleteTaskExecution,
  getTaskExecution,
  listTaskExecutions,
  updateTaskExecution,
  type CreateTaskExecutionDto,
  type UpdateTaskExecutionDto,
  type TaskExecutionResponseDto,
  createVote,
  deleteVote,
  getVote,
  listVotes,
  updateVote,
  type CreateVoteDto,
  type UpdateVoteDto,
  type VoteResponseDto,
  createWhen,
  deleteWhen,
  getWhen,
  listWhens,
  updateWhen,
  type CreateWhenDto,
  type UpdateWhenDto,
  type WhenResponseDto,
  createWhere,
  deleteWhere,
  getWhere,
  listWheres,
  updateWhere,
  type CreateWhereDto,
  type UpdateWhereDto,
  type WhereResponseDto,
} from "prototype-client";

export class Api {
  setApiBaseUrl(url: string): void {
    setApiBaseUrl(url);
  }

  async hello(): Promise<boolean> {
    try {
      await getHello();
      return true;
    } catch {
      return false;
    }
  }

  async createAction(input: CreateActionDto): Promise<ActionResponseDto | void> {
    const response = await createAction(input);
    return response.data;
  }

  async listActions(): Promise<ActionResponseDto[]> {
    const response = await listActions();
    return response.data;
  }

  async getAction(id: string): Promise<ActionResponseDto | void> {
    const response = await getAction(id);
    return response.data;
  }

  async updateAction(id: string, input: UpdateActionDto): Promise<ActionResponseDto | void> {
    const response = await updateAction(id, input);
    return response.data;
  }

  async deleteAction(id: string): Promise<void> {
    await deleteAction(id);
  }

  async createAssessment(input: CreateAssessmentDto): Promise<AssessmentResponseDto | void> {
    const response = await createAssessment(input);
    return response.data;
  }

  async listAssessments(): Promise<AssessmentResponseDto[]> {
    const response = await listAssessments();
    return response.data;
  }

  async getAssessment(id: string): Promise<AssessmentResponseDto | void> {
    const response = await getAssessment(id);
    return response.data;
  }

  async updateAssessment(id: string, input: UpdateAssessmentDto): Promise<AssessmentResponseDto | void> {
    const response = await updateAssessment(id, input);
    return response.data;
  }

  async deleteAssessment(id: string): Promise<void> {
    await deleteAssessment(id);
  }

  async createAssessmentResult(input: CreateAssessmentResultDto): Promise<AssessmentResultResponseDto | void> {
    const response = await createAssessmentResult(input);
    return response.data;
  }

  async listAssessmentResults(): Promise<AssessmentResultResponseDto[]> {
    const response = await listAssessmentResults();
    return response.data;
  }

  async getAssessmentResult(id: string): Promise<AssessmentResultResponseDto | void> {
    const response = await getAssessmentResult(id);
    return response.data;
  }

  async updateAssessmentResult(id: string, input: UpdateAssessmentResultDto): Promise<AssessmentResultResponseDto | void> {
    const response = await updateAssessmentResult(id, input);
    return response.data;
  }

  async deleteAssessmentResult(id: string): Promise<void> {
    await deleteAssessmentResult(id);
  }

  async createAssessmentRule(input: CreateAssessmentRuleDto): Promise<AssessmentRuleResponseDto | void> {
    const response = await createAssessmentRule(input);
    return response.data;
  }

  async listAssessmentRules(): Promise<AssessmentRuleResponseDto[]> {
    const response = await listAssessmentRules();
    return response.data;
  }

  async getAssessmentRule(id: string): Promise<AssessmentRuleResponseDto | void> {
    const response = await getAssessmentRule(id);
    return response.data;
  }

  async updateAssessmentRule(id: string, input: UpdateAssessmentRuleDto): Promise<AssessmentRuleResponseDto | void> {
    const response = await updateAssessmentRule(id, input);
    return response.data;
  }

  async deleteAssessmentRule(id: string): Promise<void> {
    await deleteAssessmentRule(id);
  }

  async createAssessmentWeight(input: CreateAssessmentWeightDto): Promise<AssessmentWeightResponseDto | void> {
    const response = await createAssessmentWeight(input);
    return response.data;
  }

  async listAssessmentWeights(): Promise<AssessmentWeightResponseDto[]> {
    const response = await listAssessmentWeights();
    return response.data;
  }

  async getAssessmentWeight(id: string): Promise<AssessmentWeightResponseDto | void> {
    const response = await getAssessmentWeight(id);
    return response.data;
  }

  async updateAssessmentWeight(id: string, input: UpdateAssessmentWeightDto): Promise<AssessmentWeightResponseDto | void> {
    const response = await updateAssessmentWeight(id, input);
    return response.data;
  }

  async deleteAssessmentWeight(id: string): Promise<void> {
    await deleteAssessmentWeight(id);
  }

  async createChange(input: CreateChangeDto): Promise<ChangeResponseDto | void> {
    const response = await createChange(input);
    return response.data;
  }

  async listChanges(): Promise<ChangeResponseDto[]> {
    const response = await listChanges();
    return response.data;
  }

  async getChange(id: string): Promise<ChangeResponseDto | void> {
    const response = await getChange(id);
    return response.data;
  }

  async updateChange(id: string, input: UpdateChangeDto): Promise<ChangeResponseDto | void> {
    const response = await updateChange(id, input);
    return response.data;
  }

  async deleteChange(id: string): Promise<void> {
    await deleteChange(id);
  }

  async createChangeItem(input: CreateChangeItemDto): Promise<ChangeItemResponseDto | void> {
    const response = await createChangeItem(input);
    return response.data;
  }

  async listChangeItems(): Promise<ChangeItemResponseDto[]> {
    const response = await listChangeItems();
    return response.data;
  }

  async getChangeItem(id: string): Promise<ChangeItemResponseDto | void> {
    const response = await getChangeItem(id);
    return response.data;
  }

  async updateChangeItem(id: string, input: UpdateChangeItemDto): Promise<ChangeItemResponseDto | void> {
    const response = await updateChangeItem(id, input);
    return response.data;
  }

  async deleteChangeItem(id: string): Promise<void> {
    await deleteChangeItem(id);
  }

  async createComment(input: CreateCommentDto): Promise<CommentResponseDto | void> {
    const response = await createComment(input);
    return response.data;
  }

  async listComments(): Promise<CommentResponseDto[]> {
    const response = await listComments();
    return response.data;
  }

  async getComment(id: string): Promise<CommentResponseDto | void> {
    const response = await getComment(id);
    return response.data;
  }

  async updateComment(id: string, input: UpdateCommentDto): Promise<CommentResponseDto | void> {
    const response = await updateComment(id, input);
    return response.data;
  }

  async deleteComment(id: string): Promise<void> {
    await deleteComment(id);
  }

  async createDecision(input: CreateDecisionDto): Promise<DecisionResponseDto | void> {
    const response = await createDecision(input);
    return response.data;
  }

  async listDecisions(): Promise<DecisionResponseDto[]> {
    const response = await listDecisions();
    return response.data;
  }

  async getDecision(id: string): Promise<DecisionResponseDto | void> {
    const response = await getDecision(id);
    return response.data;
  }

  async updateDecision(id: string, input: UpdateDecisionDto): Promise<DecisionResponseDto | void> {
    const response = await updateDecision(id, input);
    return response.data;
  }

  async deleteDecision(id: string): Promise<void> {
    await deleteDecision(id);
  }

  async createDelegation(input: CreateDelegationDto): Promise<DelegationResponseDto | void> {
    const response = await createDelegation(input);
    return response.data;
  }

  async listDelegations(): Promise<DelegationResponseDto[]> {
    const response = await listDelegations();
    return response.data;
  }

  async getDelegation(id: string): Promise<DelegationResponseDto | void> {
    const response = await getDelegation(id);
    return response.data;
  }

  async updateDelegation(id: string, input: UpdateDelegationDto): Promise<DelegationResponseDto | void> {
    const response = await updateDelegation(id, input);
    return response.data;
  }

  async deleteDelegation(id: string): Promise<void> {
    await deleteDelegation(id);
  }

  async createForum(input: CreateForumDto): Promise<ForumResponseDto | void> {
    const response = await createForum(input);
    return response.data;
  }

  async listForums(): Promise<ForumResponseDto[]> {
    const response = await listForums();
    return response.data;
  }

  async getForum(id: string): Promise<ForumResponseDto | void> {
    const response = await getForum(id);
    return response.data;
  }

  async updateForum(id: string, input: UpdateForumDto): Promise<ForumResponseDto | void> {
    const response = await updateForum(id, input);
    return response.data;
  }

  async deleteForum(id: string): Promise<void> {
    await deleteForum(id);
  }

  async createFunction(input: CreateFunctionDto): Promise<FunctionResponseDto | void> {
    const response = await createFunction(input);
    return response.data;
  }

  async listFunctions(): Promise<FunctionResponseDto[]> {
    const response = await listFunctions();
    return response.data;
  }

  async getFunction(id: string): Promise<FunctionResponseDto | void> {
    const response = await getFunction(id);
    return response.data;
  }

  async updateFunction(id: string, input: UpdateFunctionDto): Promise<FunctionResponseDto | void> {
    const response = await updateFunction(id, input);
    return response.data;
  }

  async deleteFunction(id: string): Promise<void> {
    await deleteFunction(id);
  }

  async createFunctionExecution(input: CreateFunctionExecutionDto): Promise<FunctionExecutionResponseDto | void> {
    const response = await createFunctionExecution(input);
    return response.data;
  }

  async listFunctionExecutions(): Promise<FunctionExecutionResponseDto[]> {
    const response = await listFunctionExecutions();
    return response.data;
  }

  async getFunctionExecution(id: string): Promise<FunctionExecutionResponseDto | void> {
    const response = await getFunctionExecution(id);
    return response.data;
  }

  async updateFunctionExecution(id: string, input: UpdateFunctionExecutionDto): Promise<FunctionExecutionResponseDto | void> {
    const response = await updateFunctionExecution(id, input);
    return response.data;
  }

  async deleteFunctionExecution(id: string): Promise<void> {
    await deleteFunctionExecution(id);
  }

  async createGeographicArea(input: CreateGeographicAreaDto): Promise<GeographicAreaResponseDto | void> {
    const response = await createGeographicArea(input);
    return response.data;
  }

  async listGeographicAreas(): Promise<GeographicAreaResponseDto[]> {
    const response = await listGeographicAreas();
    return response.data;
  }

  async getGeographicArea(id: string): Promise<GeographicAreaResponseDto | void> {
    const response = await getGeographicArea(id);
    return response.data;
  }

  async updateGeographicArea(id: string, input: UpdateGeographicAreaDto): Promise<GeographicAreaResponseDto | void> {
    const response = await updateGeographicArea(id, input);
    return response.data;
  }

  async deleteGeographicArea(id: string): Promise<void> {
    await deleteGeographicArea(id);
  }

  async createGroup(input: CreateGroupDto): Promise<GroupResponseDto | void> {
    const response = await createGroup(input);
    return response.data;
  }

  async listGroups(): Promise<GroupResponseDto[]> {
    const response = await listGroups();
    return response.data;
  }

  async getGroup(id: string): Promise<GroupResponseDto | void> {
    const response = await getGroup(id);
    return response.data;
  }

  async updateGroup(id: string, input: UpdateGroupDto): Promise<GroupResponseDto | void> {
    const response = await updateGroup(id, input);
    return response.data;
  }

  async deleteGroup(id: string): Promise<void> {
    await deleteGroup(id);
  }

  async createIntelligence(input: CreateIntelligenceDto): Promise<IntelligenceResponseDto | void> {
    const response = await createIntelligence(input);
    return response.data;
  }

  async listIntelligences(): Promise<IntelligenceResponseDto[]> {
    const response = await listIntelligences();
    return response.data;
  }

  async getIntelligence(id: string): Promise<IntelligenceResponseDto | void> {
    const response = await getIntelligence(id);
    return response.data;
  }

  async updateIntelligence(id: string, input: UpdateIntelligenceDto): Promise<IntelligenceResponseDto | void> {
    const response = await updateIntelligence(id, input);
    return response.data;
  }

  async deleteIntelligence(id: string): Promise<void> {
    await deleteIntelligence(id);
  }

  async createInvariant(input: CreateInvariantDto): Promise<InvariantResponseDto | void> {
    const response = await createInvariant(input);
    return response.data;
  }

  async listInvariants(): Promise<InvariantResponseDto[]> {
    const response = await listInvariants();
    return response.data;
  }

  async getInvariant(id: string): Promise<InvariantResponseDto | void> {
    const response = await getInvariant(id);
    return response.data;
  }

  async updateInvariant(id: string, input: UpdateInvariantDto): Promise<InvariantResponseDto | void> {
    const response = await updateInvariant(id, input);
    return response.data;
  }

  async deleteInvariant(id: string): Promise<void> {
    await deleteInvariant(id);
  }

  async createLabel(input: CreateLabelDto): Promise<LabelResponseDto | void> {
    const response = await createLabel(input);
    return response.data;
  }

  async listLabels(): Promise<LabelResponseDto[]> {
    const response = await listLabels();
    return response.data;
  }

  async getLabel(id: string): Promise<LabelResponseDto | void> {
    const response = await getLabel(id);
    return response.data;
  }

  async updateLabel(id: string, input: UpdateLabelDto): Promise<LabelResponseDto | void> {
    const response = await updateLabel(id, input);
    return response.data;
  }

  async deleteLabel(id: string): Promise<void> {
    await deleteLabel(id);
  }

  async createMeasurement(input: CreateMeasurementDto): Promise<MeasurementResponseDto | void> {
    const response = await createMeasurement(input);
    return response.data;
  }

  async listMeasurements(): Promise<MeasurementResponseDto[]> {
    const response = await listMeasurements();
    return response.data;
  }

  async getMeasurement(id: string): Promise<MeasurementResponseDto | void> {
    const response = await getMeasurement(id);
    return response.data;
  }

  async updateMeasurement(id: string, input: UpdateMeasurementDto): Promise<MeasurementResponseDto | void> {
    const response = await updateMeasurement(id, input);
    return response.data;
  }

  async deleteMeasurement(id: string): Promise<void> {
    await deleteMeasurement(id);
  }

  async createMeasurementCalculation(input: CreateMeasurementCalculationDto): Promise<MeasurementCalculationResponseDto | void> {
    const response = await createMeasurementCalculation(input);
    return response.data;
  }

  async listMeasurementCalculations(): Promise<MeasurementCalculationResponseDto[]> {
    const response = await listMeasurementCalculations();
    return response.data;
  }

  async getMeasurementCalculation(id: string): Promise<MeasurementCalculationResponseDto | void> {
    const response = await getMeasurementCalculation(id);
    return response.data;
  }

  async updateMeasurementCalculation(id: string, input: UpdateMeasurementCalculationDto): Promise<MeasurementCalculationResponseDto | void> {
    const response = await updateMeasurementCalculation(id, input);
    return response.data;
  }

  async deleteMeasurementCalculation(id: string): Promise<void> {
    await deleteMeasurementCalculation(id);
  }

  async createMeasurementCollection(input: CreateMeasurementCollectionDto): Promise<MeasurementCollectionResponseDto | void> {
    const response = await createMeasurementCollection(input);
    return response.data;
  }

  async listMeasurementCollections(): Promise<MeasurementCollectionResponseDto[]> {
    const response = await listMeasurementCollections();
    return response.data;
  }

  async getMeasurementCollection(id: string): Promise<MeasurementCollectionResponseDto | void> {
    const response = await getMeasurementCollection(id);
    return response.data;
  }

  async updateMeasurementCollection(id: string, input: UpdateMeasurementCollectionDto): Promise<MeasurementCollectionResponseDto | void> {
    const response = await updateMeasurementCollection(id, input);
    return response.data;
  }

  async deleteMeasurementCollection(id: string): Promise<void> {
    await deleteMeasurementCollection(id);
  }

  async createMeasurementInput(input: CreateMeasurementInputDto): Promise<MeasurementInputResponseDto | void> {
    const response = await createMeasurementInput(input);
    return response.data;
  }

  async listMeasurementInputs(): Promise<MeasurementInputResponseDto[]> {
    const response = await listMeasurementInputs();
    return response.data;
  }

  async getMeasurementInput(id: string): Promise<MeasurementInputResponseDto | void> {
    const response = await getMeasurementInput(id);
    return response.data;
  }

  async updateMeasurementInput(id: string, input: UpdateMeasurementInputDto): Promise<MeasurementInputResponseDto | void> {
    const response = await updateMeasurementInput(id, input);
    return response.data;
  }

  async deleteMeasurementInput(id: string): Promise<void> {
    await deleteMeasurementInput(id);
  }

  async createMeasurementMethod(input: CreateMeasurementMethodDto): Promise<MeasurementMethodResponseDto | void> {
    const response = await createMeasurementMethod(input);
    return response.data;
  }

  async listMeasurementMethods(): Promise<MeasurementMethodResponseDto[]> {
    const response = await listMeasurementMethods();
    return response.data;
  }

  async getMeasurementMethod(id: string): Promise<MeasurementMethodResponseDto | void> {
    const response = await getMeasurementMethod(id);
    return response.data;
  }

  async updateMeasurementMethod(id: string, input: UpdateMeasurementMethodDto): Promise<MeasurementMethodResponseDto | void> {
    const response = await updateMeasurementMethod(id, input);
    return response.data;
  }

  async deleteMeasurementMethod(id: string): Promise<void> {
    await deleteMeasurementMethod(id);
  }

  async createMember(input: CreateMemberDto): Promise<MemberResponseDto | void> {
    const response = await createMember(input);
    return response.data;
  }

  async listMembers(): Promise<MemberResponseDto[]> {
    const response = await listMembers();
    return response.data;
  }

  async getMember(id: string): Promise<MemberResponseDto | void> {
    const response = await getMember(id);
    return response.data;
  }

  async updateMember(id: string, input: UpdateMemberDto): Promise<MemberResponseDto | void> {
    const response = await updateMember(id, input);
    return response.data;
  }

  async deleteMember(id: string): Promise<void> {
    await deleteMember(id);
  }

  async createMetric(input: CreateMetricDto): Promise<MetricResponseDto | void> {
    const response = await createMetric(input);
    return response.data;
  }

  async listMetrics(): Promise<MetricResponseDto[]> {
    const response = await listMetrics();
    return response.data;
  }

  async getMetric(id: string): Promise<MetricResponseDto | void> {
    const response = await getMetric(id);
    return response.data;
  }

  async updateMetric(id: string, input: UpdateMetricDto): Promise<MetricResponseDto | void> {
    const response = await updateMetric(id, input);
    return response.data;
  }

  async deleteMetric(id: string): Promise<void> {
    await deleteMetric(id);
  }

  async createObservation(input: CreateObservationDto): Promise<ObservationResponseDto | void> {
    const response = await createObservation(input);
    return response.data;
  }

  async listObservations(): Promise<ObservationResponseDto[]> {
    const response = await listObservations();
    return response.data;
  }

  async getObservation(id: string): Promise<ObservationResponseDto | void> {
    const response = await getObservation(id);
    return response.data;
  }

  async updateObservation(id: string, input: UpdateObservationDto): Promise<ObservationResponseDto | void> {
    const response = await updateObservation(id, input);
    return response.data;
  }

  async deleteObservation(id: string): Promise<void> {
    await deleteObservation(id);
  }

  async createOccurrence(input: CreateOccurrenceDto): Promise<OccurrenceResponseDto | void> {
    const response = await createOccurrence(input);
    return response.data;
  }

  async listOccurrences(): Promise<OccurrenceResponseDto[]> {
    const response = await listOccurrences();
    return response.data;
  }

  async getOccurrence(id: string): Promise<OccurrenceResponseDto | void> {
    const response = await getOccurrence(id);
    return response.data;
  }

  async updateOccurrence(id: string, input: UpdateOccurrenceDto): Promise<OccurrenceResponseDto | void> {
    const response = await updateOccurrence(id, input);
    return response.data;
  }

  async deleteOccurrence(id: string): Promise<void> {
    await deleteOccurrence(id);
  }

  async createOrganization(input: CreateOrganizationDto): Promise<OrganizationResponseDto | void> {
    const response = await createOrganization(input);
    return response.data;
  }

  async listOrganizations(): Promise<OrganizationResponseDto[]> {
    const response = await listOrganizations();
    return response.data;
  }

  async getOrganization(id: string): Promise<OrganizationResponseDto | void> {
    const response = await getOrganization(id);
    return response.data;
  }

  async updateOrganization(id: string, input: UpdateOrganizationDto): Promise<OrganizationResponseDto | void> {
    const response = await updateOrganization(id, input);
    return response.data;
  }

  async deleteOrganization(id: string): Promise<void> {
    await deleteOrganization(id);
  }

  async createPermission(input: CreatePermissionDto): Promise<PermissionResponseDto | void> {
    const response = await createPermission(input);
    return response.data;
  }

  async listPermissions(): Promise<PermissionResponseDto[]> {
    const response = await listPermissions();
    return response.data;
  }

  async getPermission(id: string): Promise<PermissionResponseDto | void> {
    const response = await getPermission(id);
    return response.data;
  }

  async updatePermission(id: string, input: UpdatePermissionDto): Promise<PermissionResponseDto | void> {
    const response = await updatePermission(id, input);
    return response.data;
  }

  async deletePermission(id: string): Promise<void> {
    await deletePermission(id);
  }

  async createPlace(input: CreatePlaceDto): Promise<PlaceResponseDto | void> {
    const response = await createPlace(input);
    return response.data;
  }

  async listPlaces(): Promise<PlaceResponseDto[]> {
    const response = await listPlaces();
    return response.data;
  }

  async getPlace(id: string): Promise<PlaceResponseDto | void> {
    const response = await getPlace(id);
    return response.data;
  }

  async updatePlace(id: string, input: UpdatePlaceDto): Promise<PlaceResponseDto | void> {
    const response = await updatePlace(id, input);
    return response.data;
  }

  async deletePlace(id: string): Promise<void> {
    await deletePlace(id);
  }

  async createProtocol(input: CreateProtocolDto): Promise<ProtocolResponseDto | void> {
    const response = await createProtocol(input);
    return response.data;
  }

  async listProtocols(): Promise<ProtocolResponseDto[]> {
    const response = await listProtocols();
    return response.data;
  }

  async getProtocol(id: string): Promise<ProtocolResponseDto | void> {
    const response = await getProtocol(id);
    return response.data;
  }

  async updateProtocol(id: string, input: UpdateProtocolDto): Promise<ProtocolResponseDto | void> {
    const response = await updateProtocol(id, input);
    return response.data;
  }

  async deleteProtocol(id: string): Promise<void> {
    await deleteProtocol(id);
  }

  async createRecurrence(input: CreateRecurrenceDto): Promise<RecurrenceResponseDto | void> {
    const response = await createRecurrence(input);
    return response.data;
  }

  async listRecurrences(): Promise<RecurrenceResponseDto[]> {
    const response = await listRecurrences();
    return response.data;
  }

  async getRecurrence(id: string): Promise<RecurrenceResponseDto | void> {
    const response = await getRecurrence(id);
    return response.data;
  }

  async updateRecurrence(id: string, input: UpdateRecurrenceDto): Promise<RecurrenceResponseDto | void> {
    const response = await updateRecurrence(id, input);
    return response.data;
  }

  async deleteRecurrence(id: string): Promise<void> {
    await deleteRecurrence(id);
  }

  async createRelationship(input: CreateRelationshipDto): Promise<RelationshipResponseDto | void> {
    const response = await createRelationship(input);
    return response.data;
  }

  async listRelationships(): Promise<RelationshipResponseDto[]> {
    const response = await listRelationships();
    return response.data;
  }

  async getRelationship(id: string): Promise<RelationshipResponseDto | void> {
    const response = await getRelationship(id);
    return response.data;
  }

  async updateRelationship(id: string, input: UpdateRelationshipDto): Promise<RelationshipResponseDto | void> {
    const response = await updateRelationship(id, input);
    return response.data;
  }

  async deleteRelationship(id: string): Promise<void> {
    await deleteRelationship(id);
  }

  async createRelationshipType(input: CreateRelationshipTypeDto): Promise<RelationshipTypeResponseDto | void> {
    const response = await createRelationshipType(input);
    return response.data;
  }

  async listRelationshipTypes(): Promise<RelationshipTypeResponseDto[]> {
    const response = await listRelationshipTypes();
    return response.data;
  }

  async getRelationshipType(id: string): Promise<RelationshipTypeResponseDto | void> {
    const response = await getRelationshipType(id);
    return response.data;
  }

  async updateRelationshipType(id: string, input: UpdateRelationshipTypeDto): Promise<RelationshipTypeResponseDto | void> {
    const response = await updateRelationshipType(id, input);
    return response.data;
  }

  async deleteRelationshipType(id: string): Promise<void> {
    await deleteRelationshipType(id);
  }

  async createReviewComment(input: CreateReviewCommentDto): Promise<ReviewCommentResponseDto | void> {
    const response = await createReviewComment(input);
    return response.data;
  }

  async listReviewComments(): Promise<ReviewCommentResponseDto[]> {
    const response = await listReviewComments();
    return response.data;
  }

  async getReviewComment(id: string): Promise<ReviewCommentResponseDto | void> {
    const response = await getReviewComment(id);
    return response.data;
  }

  async updateReviewComment(id: string, input: UpdateReviewCommentDto): Promise<ReviewCommentResponseDto | void> {
    const response = await updateReviewComment(id, input);
    return response.data;
  }

  async deleteReviewComment(id: string): Promise<void> {
    await deleteReviewComment(id);
  }

  async createRole(input: CreateRoleDto): Promise<RoleResponseDto | void> {
    const response = await createRole(input);
    return response.data;
  }

  async listRoles(): Promise<RoleResponseDto[]> {
    const response = await listRoles();
    return response.data;
  }

  async getRole(id: string): Promise<RoleResponseDto | void> {
    const response = await getRole(id);
    return response.data;
  }

  async updateRole(id: string, input: UpdateRoleDto): Promise<RoleResponseDto | void> {
    const response = await updateRole(id, input);
    return response.data;
  }

  async deleteRole(id: string): Promise<void> {
    await deleteRole(id);
  }

  async createRule(input: CreateRuleDto): Promise<RuleResponseDto | void> {
    const response = await createRule(input);
    return response.data;
  }

  async listRules(): Promise<RuleResponseDto[]> {
    const response = await listRules();
    return response.data;
  }

  async getRule(id: string): Promise<RuleResponseDto | void> {
    const response = await getRule(id);
    return response.data;
  }

  async updateRule(id: string, input: UpdateRuleDto): Promise<RuleResponseDto | void> {
    const response = await updateRule(id, input);
    return response.data;
  }

  async deleteRule(id: string): Promise<void> {
    await deleteRule(id);
  }

  async createScope(input: CreateScopeDto): Promise<ScopeResponseDto | void> {
    const response = await createScope(input);
    return response.data;
  }

  async listScopes(): Promise<ScopeResponseDto[]> {
    const response = await listScopes();
    return response.data;
  }

  async getScope(id: string): Promise<ScopeResponseDto | void> {
    const response = await getScope(id);
    return response.data;
  }

  async updateScope(id: string, input: UpdateScopeDto): Promise<ScopeResponseDto | void> {
    const response = await updateScope(id, input);
    return response.data;
  }

  async deleteScope(id: string): Promise<void> {
    await deleteScope(id);
  }

  async createTask(input: CreateTaskDto): Promise<TaskResponseDto | void> {
    const response = await createTask(input);
    return response.data;
  }

  async listTasks(): Promise<TaskResponseDto[]> {
    const response = await listTasks();
    return response.data;
  }

  async getTask(id: string): Promise<TaskResponseDto | void> {
    const response = await getTask(id);
    return response.data;
  }

  async updateTask(id: string, input: UpdateTaskDto): Promise<TaskResponseDto | void> {
    const response = await updateTask(id, input);
    return response.data;
  }

  async deleteTask(id: string): Promise<void> {
    await deleteTask(id);
  }

  async createTaskExecution(input: CreateTaskExecutionDto): Promise<TaskExecutionResponseDto | void> {
    const response = await createTaskExecution(input);
    return response.data;
  }

  async listTaskExecutions(): Promise<TaskExecutionResponseDto[]> {
    const response = await listTaskExecutions();
    return response.data;
  }

  async getTaskExecution(id: string): Promise<TaskExecutionResponseDto | void> {
    const response = await getTaskExecution(id);
    return response.data;
  }

  async updateTaskExecution(id: string, input: UpdateTaskExecutionDto): Promise<TaskExecutionResponseDto | void> {
    const response = await updateTaskExecution(id, input);
    return response.data;
  }

  async deleteTaskExecution(id: string): Promise<void> {
    await deleteTaskExecution(id);
  }

  async createVote(input: CreateVoteDto): Promise<VoteResponseDto | void> {
    const response = await createVote(input);
    return response.data;
  }

  async listVotes(): Promise<VoteResponseDto[]> {
    const response = await listVotes();
    return response.data;
  }

  async getVote(id: string): Promise<VoteResponseDto | void> {
    const response = await getVote(id);
    return response.data;
  }

  async updateVote(id: string, input: UpdateVoteDto): Promise<VoteResponseDto | void> {
    const response = await updateVote(id, input);
    return response.data;
  }

  async deleteVote(id: string): Promise<void> {
    await deleteVote(id);
  }

  async createWhen(input: CreateWhenDto): Promise<WhenResponseDto | void> {
    const response = await createWhen(input);
    return response.data;
  }

  async listWhens(): Promise<WhenResponseDto[]> {
    const response = await listWhens();
    return response.data;
  }

  async getWhen(id: string): Promise<WhenResponseDto | void> {
    const response = await getWhen(id);
    return response.data;
  }

  async updateWhen(id: string, input: UpdateWhenDto): Promise<WhenResponseDto | void> {
    const response = await updateWhen(id, input);
    return response.data;
  }

  async deleteWhen(id: string): Promise<void> {
    await deleteWhen(id);
  }

  async createWhere(input: CreateWhereDto): Promise<WhereResponseDto | void> {
    const response = await createWhere(input);
    return response.data;
  }

  async listWheres(): Promise<WhereResponseDto[]> {
    const response = await listWheres();
    return response.data;
  }

  async getWhere(id: string): Promise<WhereResponseDto | void> {
    const response = await getWhere(id);
    return response.data;
  }

  async updateWhere(id: string, input: UpdateWhereDto): Promise<WhereResponseDto | void> {
    const response = await updateWhere(id, input);
    return response.data;
  }

  async deleteWhere(id: string): Promise<void> {
    await deleteWhere(id);
  }
}
