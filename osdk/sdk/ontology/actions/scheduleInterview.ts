import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleInterview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appointmentId: {
      displayName: 'AppointmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    caseFileId: {
      displayName: 'CaseFileId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationMinutes: {
      displayName: 'DurationMinutes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    interviewType: {
      displayName: 'InterviewType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roomAssignment: {
      displayName: 'RoomAssignment';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scheduledTime: {
      displayName: 'ScheduledTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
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
   * Creates a new interview appointment linked to a case file, assigning time slot, room, and duration. Does not conduct or authorize the interview itself.
   */
  export interface Params {
    readonly appointmentId: ActionParam.PrimitiveType<'string'>;

    readonly caseFileId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMinutes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly interviewType: ActionParam.PrimitiveType<'string'>;

    readonly roomAssignment?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduledTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new interview appointment linked to a case file, assigning time slot, room, and duration. Does not conduct or authorize the interview itself.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleInterview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleInterview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new interview appointment linked to a case file, assigning time slot, room, and duration. Does not conduct or authorize the interview itself.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} appointmentId
 * @param {ActionParam.PrimitiveType<"string">} [caseFileId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [durationMinutes]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} interviewType
 * @param {ActionParam.PrimitiveType<"string">} [roomAssignment]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledTime
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleInterview extends ActionDefinition<scheduleInterview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleInterview';
    description: 'Creates a new interview appointment linked to a case file, assigning time slot, room, and duration. Does not conduct or authorize the interview itself.';
    displayName: 'Schedule Interview Appointment';
    modifiedEntities: {
      InterviewAppointment: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleInterview.ParamsDefinition;
    rid: 'ri.action.schedule-interview';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-interview';

    signatures: scheduleInterview.Signatures;
  };
  apiName: 'scheduleInterview';
  type: 'action';
  unsanitizedApiName: 'schedule-interview';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleInterview: scheduleInterview = {
  apiName: 'scheduleInterview',
  type: 'action',
  unsanitizedApiName: 'schedule-interview',
  osdkMetadata: $osdkMetadata,
};
