import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitEscjFiling {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    filingId: {
      displayName: 'FilingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filingType: {
      displayName: 'FilingType';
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
    linkedEntityId: {
      displayName: 'LinkedEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresApproval: {
      displayName: 'RequiresApproval';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submissionDate: {
      displayName: 'SubmissionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Submit a prepared filing to the e-nabavki.gov.mk portal; always routes to human approval.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingId: ActionParam.PrimitiveType<'string'>;

    readonly filingType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly linkedEntityId: ActionParam.PrimitiveType<'string'>;

    readonly requiresApproval?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly submissionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a prepared filing to the e-nabavki.gov.mk portal; always routes to human approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitEscjFiling.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitEscjFiling.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a prepared filing to the e-nabavki.gov.mk portal; always routes to human approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} filingId
 * @param {ActionParam.PrimitiveType<"string">} filingType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} linkedEntityId
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresApproval]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [submissionDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitEscjFiling extends ActionDefinition<submitEscjFiling.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitEscjFiling';
    description: 'Submit a prepared filing to the e-nabavki.gov.mk portal; always routes to human approval.';
    displayName: 'Submit ЕСЈН Filing';
    modifiedEntities: {
      FilingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: submitEscjFiling.ParamsDefinition;
    rid: 'ri.action.submit-escj-filing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-escj-filing';

    signatures: submitEscjFiling.Signatures;
  };
  apiName: 'submitEscjFiling';
  type: 'action';
  unsanitizedApiName: 'submit-escj-filing';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitEscjFiling: submitEscjFiling = {
  apiName: 'submitEscjFiling',
  type: 'action',
  unsanitizedApiName: 'submit-escj-filing',
  osdkMetadata: $osdkMetadata,
};
