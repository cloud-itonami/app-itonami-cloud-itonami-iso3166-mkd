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

export namespace TaxIdentity {
  export type PropertyKeys =
    | 'createdAt'
    | 'edbNumber'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isTaxActive'
    | 'linkedEntityId'
    | 'registrationDate'
    | 'taxIdRecordId'
    | 'updatedAt'
    | 'validationDigest'
    | 'vatStatus';

  export interface Links {
    readonly linkedOperator: $SingleLinkAccessor<EconomicOperator>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EdbNumber'
     */
    readonly edbNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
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
     *   display name: 'IsTaxActive'
     */
    readonly isTaxActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinkedEntityId'
     */
    readonly linkedEntityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationDate'
     */
    readonly registrationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaxIdRecordId'
     */
    readonly taxIdRecordId: $PropType['string'];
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
     *   display name: 'VatStatus'
     */
    readonly vatStatus: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TaxIdentity, TaxIdentity.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaxIdentity.Props = keyof TaxIdentity.Props,
  > = $Osdk.Instance<TaxIdentity, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaxIdentity.Props = keyof TaxIdentity.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TaxIdentity extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TaxIdentity';
  primaryKeyApiName: 'taxIdRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TaxIdentity.ObjectSet;
    props: TaxIdentity.Props;
    linksType: TaxIdentity.Links;
    strictProps: TaxIdentity.StrictProps;
    requiredProps: 'taxIdRecordId';
    apiName: 'TaxIdentity';
    description: 'Tax registration record issued by the Public Revenue Office (Управа за јавни приходи) with a separate ЕДБ number.';
    displayName: 'Tax Identity Record';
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
    primaryKeyApiName: 'taxIdRecordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EdbNumber'
       */
      edbNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsTaxActive'
       */
      isTaxActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkedEntityId'
       */
      linkedEntityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationDate'
       */
      registrationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaxIdRecordId'
       */
      taxIdRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'VatStatus'
       */
      vatStatus: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TaxIdentity';
    status: 'ACTIVE';
    titleProperty: 'taxIdRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const TaxIdentity = {
  type: 'object',
  apiName: 'TaxIdentity',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'taxIdRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TaxIdentity',
  },
} satisfies TaxIdentity & { internalDoNotUseMetadata: { rid: string } } as TaxIdentity;
