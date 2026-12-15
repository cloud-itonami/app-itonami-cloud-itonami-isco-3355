import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logEvidenceEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    caseFileId: {
      displayName: 'CaseFileId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    chainOfCustodyStatus: {
      displayName: 'ChainOfCustodyStatus';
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
    evidenceDescription: {
      displayName: 'EvidenceDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evidenceEntryId: {
      displayName: 'EvidenceEntryId';
      multiplicity: false;
      nullable: false;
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
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    storageLocation: {
      displayName: 'StorageLocation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transferCount: {
      displayName: 'TransferCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Adds a new chain-of-custody entry to an existing case file's evidence log, recording storage location and transfer details. Validates chain-of-custody integrity before acceptance.
   */
  export interface Params {
    readonly caseFileId?: ActionParam.PrimitiveType<'string'> | null;

    readonly chainOfCustodyStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceDescription: ActionParam.PrimitiveType<'string'>;

    readonly evidenceEntryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly loggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly storageLocation: ActionParam.PrimitiveType<'string'>;

    readonly transferCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new chain-of-custody entry to an existing case file's evidence log, recording storage location and transfer details. Validates chain-of-custody integrity before acceptance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logEvidenceEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logEvidenceEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new chain-of-custody entry to an existing case file's evidence log, recording storage location and transfer details. Validates chain-of-custody integrity before acceptance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [caseFileId]
 * @param {ActionParam.PrimitiveType<"string">} chainOfCustodyStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} evidenceDescription
 * @param {ActionParam.PrimitiveType<"string">} evidenceEntryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [loggedAt]
 * @param {ActionParam.PrimitiveType<"string">} storageLocation
 * @param {ActionParam.PrimitiveType<"integer">} [transferCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logEvidenceEntry extends ActionDefinition<logEvidenceEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logEvidenceEntry';
    description: "Adds a new chain-of-custody entry to an existing case file's evidence log, recording storage location and transfer details. Validates chain-of-custody integrity before acceptance.";
    displayName: 'Log Evidence Entry';
    modifiedEntities: {
      EvidenceLogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: logEvidenceEntry.ParamsDefinition;
    rid: 'ri.action.log-evidence-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-evidence-entry';

    signatures: logEvidenceEntry.Signatures;
  };
  apiName: 'logEvidenceEntry';
  type: 'action';
  unsanitizedApiName: 'log-evidence-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const logEvidenceEntry: logEvidenceEntry = {
  apiName: 'logEvidenceEntry',
  type: 'action',
  unsanitizedApiName: 'log-evidence-entry',
  osdkMetadata: $osdkMetadata,
};
