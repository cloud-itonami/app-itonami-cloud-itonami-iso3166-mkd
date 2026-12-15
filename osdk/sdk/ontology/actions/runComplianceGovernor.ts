import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runComplianceGovernor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blockingIssuesCount: {
      displayName: 'BlockingIssuesCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    checkTimestamp: {
      displayName: 'CheckTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorCheckId: {
      displayName: 'GovernorCheckId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isGovernorClean: {
      displayName: 'IsGovernorClean';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    linkedEntityId: {
      displayName: 'LinkedEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    overallStatus: {
      displayName: 'OverallStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Execute the Market-Entry Compliance Governor across all linked records for an operator.
   */
  export interface Params {
    readonly blockingIssuesCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly checkTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorCheckId: ActionParam.PrimitiveType<'string'>;

    readonly isGovernorClean?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly linkedEntityId: ActionParam.PrimitiveType<'string'>;

    readonly overallStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute the Market-Entry Compliance Governor across all linked records for an operator.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runComplianceGovernor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runComplianceGovernor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute the Market-Entry Compliance Governor across all linked records for an operator.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [blockingIssuesCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} checkTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorCheckId
 * @param {ActionParam.PrimitiveType<"boolean">} [isGovernorClean]
 * @param {ActionParam.PrimitiveType<"string">} linkedEntityId
 * @param {ActionParam.PrimitiveType<"string">} overallStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runComplianceGovernor extends ActionDefinition<runComplianceGovernor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runComplianceGovernor';
    description: 'Execute the Market-Entry Compliance Governor across all linked records for an operator.';
    displayName: 'Run Compliance Governor Check';
    modifiedEntities: {
      ComplianceGovernorCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: runComplianceGovernor.ParamsDefinition;
    rid: 'ri.action.run-compliance-governor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-compliance-governor';

    signatures: runComplianceGovernor.Signatures;
  };
  apiName: 'runComplianceGovernor';
  type: 'action';
  unsanitizedApiName: 'run-compliance-governor';
  osdkMetadata: typeof $osdkMetadata;
}

export const runComplianceGovernor: runComplianceGovernor = {
  apiName: 'runComplianceGovernor',
  type: 'action',
  unsanitizedApiName: 'run-compliance-governor',
  osdkMetadata: $osdkMetadata,
};
