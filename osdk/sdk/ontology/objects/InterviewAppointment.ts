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

export namespace InterviewAppointment {
  export type PropertyKeys =
    | 'appointmentId'
    | 'caseFileId'
    | 'createdAt'
    | 'durationMinutes'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'interviewType'
    | 'roomAssignment'
    | 'scheduledTime'
    | 'status'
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
     *   display name: 'AppointmentId'
     */
    readonly appointmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CaseFileId'
     */
    readonly caseFileId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DurationMinutes'
     */
    readonly durationMinutes: $PropType['integer'] | undefined;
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
     *   display name: 'InterviewType'
     */
    readonly interviewType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoomAssignment'
     */
    readonly roomAssignment: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledTime'
     */
    readonly scheduledTime: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<InterviewAppointment, InterviewAppointment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InterviewAppointment.Props = keyof InterviewAppointment.Props,
  > = $Osdk.Instance<InterviewAppointment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InterviewAppointment.Props = keyof InterviewAppointment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface InterviewAppointment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'InterviewAppointment';
  primaryKeyApiName: 'appointmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: InterviewAppointment.ObjectSet;
    props: InterviewAppointment.Props;
    linksType: InterviewAppointment.Links;
    strictProps: InterviewAppointment.StrictProps;
    requiredProps: 'appointmentId';
    apiName: 'InterviewAppointment';
    description: 'A scheduled interview or questioning appointment linked to a case file, managing logistics and timing without conducting or authorizing the interview itself.';
    displayName: 'Interview Appointment';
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
    primaryKeyApiName: 'appointmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppointmentId'
       */
      appointmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CaseFileId'
       */
      caseFileId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DurationMinutes'
       */
      durationMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'InterviewType'
       */
      interviewType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoomAssignment'
       */
      roomAssignment: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledTime'
       */
      scheduledTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.InterviewAppointment';
    status: 'ACTIVE';
    titleProperty: 'appointmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const InterviewAppointment = {
  type: 'object',
  apiName: 'InterviewAppointment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'appointmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.InterviewAppointment',
  },
} satisfies InterviewAppointment & { internalDoNotUseMetadata: { rid: string } } as InterviewAppointment;
