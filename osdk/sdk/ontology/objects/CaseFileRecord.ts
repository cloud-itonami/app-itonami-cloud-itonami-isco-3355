import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EvidenceLogEntry } from './EvidenceLogEntry.js';
import type { InterviewAppointment } from './InterviewAppointment.js';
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

export namespace CaseFileRecord {
  export type PropertyKeys =
    | 'assignedInspectorId'
    | 'backlogPriority'
    | 'caseFileId'
    | 'caseTitle'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastUpdated'
    | 'openedAt'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly evidenceLogEntries: EvidenceLogEntry.ObjectSet;
    readonly interviewAppointments: InterviewAppointment.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssignedInspectorId'
     */
    readonly assignedInspectorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BacklogPriority'
     */
    readonly backlogPriority: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CaseFileId'
     */
    readonly caseFileId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CaseTitle'
     */
    readonly caseTitle: $PropType['string'] | undefined;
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
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OpenedAt'
     */
    readonly openedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CaseFileRecord, CaseFileRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CaseFileRecord.Props = keyof CaseFileRecord.Props,
  > = $Osdk.Instance<CaseFileRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CaseFileRecord.Props = keyof CaseFileRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CaseFileRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CaseFileRecord';
  primaryKeyApiName: 'caseFileId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CaseFileRecord.ObjectSet;
    props: CaseFileRecord.Props;
    linksType: CaseFileRecord.Links;
    strictProps: CaseFileRecord.StrictProps;
    requiredProps: 'caseFileId';
    apiName: 'CaseFileRecord';
    description: 'A documentation record for an active criminal investigation case, tracking status, assigned inspector, and administrative metadata. This record never encodes guilt determination or';
    displayName: 'Case File Record';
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
      evidenceLogEntries: $ObjectMetadata.Link<EvidenceLogEntry, true>;
      interviewAppointments: $ObjectMetadata.Link<InterviewAppointment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'caseFileId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssignedInspectorId'
       */
      assignedInspectorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BacklogPriority'
       */
      backlogPriority: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CaseFileId'
       */
      caseFileId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CaseTitle'
       */
      caseTitle: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OpenedAt'
       */
      openedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CaseFileRecord';
    status: 'ACTIVE';
    titleProperty: 'caseFileId';
    type: 'object';
    visibility: undefined;
  };
}

export const CaseFileRecord = {
  type: 'object',
  apiName: 'CaseFileRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'caseFileId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CaseFileRecord',
  },
} satisfies CaseFileRecord & { internalDoNotUseMetadata: { rid: string } } as CaseFileRecord;
