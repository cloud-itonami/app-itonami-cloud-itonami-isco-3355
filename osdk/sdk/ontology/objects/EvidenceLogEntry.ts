import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CaseFileRecord } from './CaseFileRecord.js';
import type { ForensicSupplyOrder } from './ForensicSupplyOrder.js';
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

export namespace EvidenceLogEntry {
  export type PropertyKeys =
    | 'caseFileId'
    | 'chainOfCustodyStatus'
    | 'createdAt'
    | 'egressPermitted'
    | 'evidenceDescription'
    | 'evidenceEntryId'
    | 'executionMode'
    | 'governanceStatus'
    | 'loggedAt'
    | 'storageLocation'
    | 'transferCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentCaseFile: $SingleLinkAccessor<CaseFileRecord>;
    readonly supplyOrders: ForensicSupplyOrder.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CaseFileId'
     */
    readonly caseFileId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChainOfCustodyStatus'
     */
    readonly chainOfCustodyStatus: $PropType['string'] | undefined;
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
     *   display name: 'EvidenceDescription'
     */
    readonly evidenceDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvidenceEntryId'
     */
    readonly evidenceEntryId: $PropType['string'];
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
     *   display name: 'LoggedAt'
     */
    readonly loggedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StorageLocation'
     */
    readonly storageLocation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransferCount'
     */
    readonly transferCount: $PropType['integer'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EvidenceLogEntry, EvidenceLogEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EvidenceLogEntry.Props = keyof EvidenceLogEntry.Props,
  > = $Osdk.Instance<EvidenceLogEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EvidenceLogEntry.Props = keyof EvidenceLogEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EvidenceLogEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EvidenceLogEntry';
  primaryKeyApiName: 'evidenceEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EvidenceLogEntry.ObjectSet;
    props: EvidenceLogEntry.Props;
    linksType: EvidenceLogEntry.Links;
    strictProps: EvidenceLogEntry.StrictProps;
    requiredProps: 'evidenceEntryId';
    apiName: 'EvidenceLogEntry';
    description: 'A chain-of-custody entry documenting evidence handling, storage location, and transfer events. Maintains integrity of the evidence trail without making custody determinations.';
    displayName: 'Evidence Log Entry';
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
      parentCaseFile: $ObjectMetadata.Link<CaseFileRecord, false>;
      supplyOrders: $ObjectMetadata.Link<ForensicSupplyOrder, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'evidenceEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CaseFileId'
       */
      caseFileId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChainOfCustodyStatus'
       */
      chainOfCustodyStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EvidenceDescription'
       */
      evidenceDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidenceEntryId'
       */
      evidenceEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'LoggedAt'
       */
      loggedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StorageLocation'
       */
      storageLocation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransferCount'
       */
      transferCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    };
    rid: 'ri.EvidenceLogEntry';
    status: 'ACTIVE';
    titleProperty: 'evidenceEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const EvidenceLogEntry = {
  type: 'object',
  apiName: 'EvidenceLogEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'evidenceEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EvidenceLogEntry',
  },
} satisfies EvidenceLogEntry & { internalDoNotUseMetadata: { rid: string } } as EvidenceLogEntry;
