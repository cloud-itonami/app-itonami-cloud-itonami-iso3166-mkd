import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EconomicOperator } from './EconomicOperator.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProcurementEligibility {
  export type PropertyKeys =
    | 'assessmentDate'
    | 'createdAt'
    | 'egressPermitted'
    | 'eligibilityId'
    | 'entityId'
    | 'exclusionReason'
    | 'executionMode'
    | 'governanceStatus'
    | 'isEligible'
    | 'linkedEntityId'
    | 'updatedAt'
    | 'validationDigest'
    | 'zjnArticle88Status';

  export interface Links {
    readonly linkedOperator: $SingleLinkAccessor<EconomicOperator>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssessmentDate'
     */
    readonly assessmentDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EligibilityId'
     */
    readonly eligibilityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExclusionReason'
     */
    readonly exclusionReason: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsEligible'
     */
    readonly isEligible: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinkedEntityId'
     */
    readonly linkedEntityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ZjnArticle88Status'
     */
    readonly zjnArticle88Status: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProcurementEligibility, ProcurementEligibility.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementEligibility.Props = keyof ProcurementEligibility.Props,
  > = $Osdk.Instance<ProcurementEligibility, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementEligibility.Props = keyof ProcurementEligibility.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcurementEligibility extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcurementEligibility';
  primaryKeyApiName: 'eligibilityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcurementEligibility.ObjectSet;
    props: ProcurementEligibility.Props;
    linksType: ProcurementEligibility.Links;
    strictProps: ProcurementEligibility.StrictProps;
    requiredProps: 'eligibilityId';
    apiName: 'ProcurementEligibility';
    description: 'Eligibility determination under ЗЈН (Law on Public Procurement) Article 88(2)(a) exclusion criteria.';
    displayName: 'Procurement Eligibility Assessment';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      linkedOperator: $ObjectMetadata.Link<EconomicOperator, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'eligibilityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssessmentDate'
       */
      assessmentDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EligibilityId'
       */
      eligibilityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExclusionReason'
       */
      exclusionReason: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsEligible'
       */
      isEligible: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkedEntityId'
       */
      linkedEntityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ZjnArticle88Status'
       */
      zjnArticle88Status: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProcurementEligibility';
    status: 'ACTIVE';
    titleProperty: 'eligibilityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcurementEligibility = {
  type: 'object',
  apiName: 'ProcurementEligibility',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'eligibilityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcurementEligibility',
  },
} satisfies ProcurementEligibility & { internalDoNotUseMetadata: { rid: string } } as ProcurementEligibility;
