import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openCaseFile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedInspectorId: {
      displayName: 'AssignedInspectorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    backlogPriority: {
      displayName: 'BacklogPriority';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    caseFileId: {
      displayName: 'CaseFileId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    caseTitle: {
      displayName: 'CaseTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: true;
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
   * Creates a new case file record with initial status set to open, assigns an inspector, and logs the opening event to the audit ledger. Does not make any arrest, search, or charge de
   */
  export interface Params {
    readonly assignedInspectorId: ActionParam.PrimitiveType<'string'>;

    readonly backlogPriority?: ActionParam.PrimitiveType<'integer'> | null;

    readonly caseFileId: ActionParam.PrimitiveType<'string'>;

    readonly caseTitle: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly openedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new case file record with initial status set to open, assigns an inspector, and logs the opening event to the audit ledger. Does not make any arrest, search, or charge de
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openCaseFile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openCaseFile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new case file record with initial status set to open, assigns an inspector, and logs the opening event to the audit ledger. Does not make any arrest, search, or charge de
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignedInspectorId
 * @param {ActionParam.PrimitiveType<"integer">} [backlogPriority]
 * @param {ActionParam.PrimitiveType<"string">} caseFileId
 * @param {ActionParam.PrimitiveType<"string">} caseTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [openedAt]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openCaseFile extends ActionDefinition<openCaseFile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openCaseFile';
    description: 'Creates a new case file record with initial status set to open, assigns an inspector, and logs the opening event to the audit ledger. Does not make any arrest, search, or charge de';
    displayName: 'Open Case File';
    modifiedEntities: {
      CaseFileRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: openCaseFile.ParamsDefinition;
    rid: 'ri.action.open-case-file';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-case-file';

    signatures: openCaseFile.Signatures;
  };
  apiName: 'openCaseFile';
  type: 'action';
  unsanitizedApiName: 'open-case-file';
  osdkMetadata: typeof $osdkMetadata;
}

export const openCaseFile: openCaseFile = {
  apiName: 'openCaseFile',
  type: 'action',
  unsanitizedApiName: 'open-case-file',
  osdkMetadata: $osdkMetadata,
};
