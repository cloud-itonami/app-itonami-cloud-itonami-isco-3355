import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3355 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCaseFileRecord = defineObject({
  apiName: "CaseFileRecord",
  displayName: "Case File Record",
  pluralDisplayName: "Case File Records",
  description: "A documentation record for an active criminal investigation case, tracking status, assigned inspector, and administrative metadata. This record never encodes guilt determination or",
  primaryKeyPropertyApiName: "caseFileId",
  titlePropertyApiName: "caseFileId",
  implementsInterfaces: interfaceMapping,
  properties: {
    caseFileId: str(),
    caseTitle: str(),
    status: str(),
    assignedInspectorId: str(),
    openedAt: ts(),
    lastUpdated: ts(),
    backlogPriority: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceLogEntry = defineObject({
  apiName: "EvidenceLogEntry",
  displayName: "Evidence Log Entry",
  pluralDisplayName: "Evidence Log Entrys",
  description: "A chain-of-custody entry documenting evidence handling, storage location, and transfer events. Maintains integrity of the evidence trail without making custody determinations.",
  primaryKeyPropertyApiName: "evidenceEntryId",
  titlePropertyApiName: "evidenceEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    evidenceEntryId: str(),
    evidenceDescription: str(),
    storageLocation: str(),
    chainOfCustodyStatus: str(),
    loggedAt: ts(),
    transferCount: int(),
    caseFileId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInterviewAppointment = defineObject({
  apiName: "InterviewAppointment",
  displayName: "Interview Appointment",
  pluralDisplayName: "Interview Appointments",
  description: "A scheduled interview or questioning appointment linked to a case file, managing logistics and timing without conducting or authorizing the interview itself.",
  primaryKeyPropertyApiName: "appointmentId",
  titlePropertyApiName: "appointmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    appointmentId: str(),
    scheduledTime: ts(),
    interviewType: str(),
    status: str(),
    durationMinutes: int(),
    roomAssignment: str(),
    caseFileId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objForensicSupplyOrder = defineObject({
  apiName: "ForensicSupplyOrder",
  displayName: "Forensic Supply Order",
  pluralDisplayName: "Forensic Supply Orders",
  description: "An order for forensic materials, lab supplies, or office equipment needed to support case-file documentation and evidence processing workflows.",
  primaryKeyPropertyApiName: "supplyOrderId",
  titlePropertyApiName: "supplyOrderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    supplyOrderId: str(),
    itemDescription: str(),
    quantity: int(),
    vendorId: str(),
    orderedAt: ts(),
    estimatedDelivery: ts(),
    fulfilled: bool(),
    evidenceEntryId: str(),
    appointmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governance policy rule enforced by the caseadmin-governor to gate actor actions, ensuring no arrest, search, charge, or guilt-determination authority is exercised.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    restrictionType: str(),
    isActive: bool(),
    enforcedAt: ts(),
    violationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing every actor action, governor decision, and system event for due-process integrity and accountability tracking.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actionType: str(),
    actorId: str(),
    governorDecision: str(),
    recordedAt: ts(),
    immutable: bool(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCaseFileHasEvidenceLog = defineLink({
  apiName: "caseFileHasEvidenceLog",
  one: {
    object: objCaseFileRecord,
    metadata: {
      apiName: "evidenceLogEntries",
      displayName: "evidenceLogEntries",
      pluralDisplayName: "evidenceLogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceLogEntry,
    metadata: {
      apiName: "parentCaseFile",
      displayName: "parentCaseFile",
      pluralDisplayName: "parentCaseFile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caseFileId",
});

export const linkCaseFileHasInterviewAppointment = defineLink({
  apiName: "caseFileHasInterviewAppointment",
  one: {
    object: objCaseFileRecord,
    metadata: {
      apiName: "interviewAppointments",
      displayName: "interviewAppointments",
      pluralDisplayName: "interviewAppointments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInterviewAppointment,
    metadata: {
      apiName: "parentCaseFile",
      displayName: "parentCaseFile",
      pluralDisplayName: "parentCaseFile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caseFileId",
});

export const linkEvidenceLogRequiresSupply = defineLink({
  apiName: "evidenceLogRequiresSupply",
  one: {
    object: objEvidenceLogEntry,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForensicSupplyOrder,
    metadata: {
      apiName: "evidenceLogEntry",
      displayName: "evidenceLogEntry",
      pluralDisplayName: "evidenceLogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "evidenceEntryId",
});

export const linkGovernorPolicyGovernsAudit = defineLink({
  apiName: "governorPolicyGovernsAudit",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkInterviewAppointmentRequiresSupply = defineLink({
  apiName: "interviewAppointmentRequiresSupply",
  one: {
    object: objInterviewAppointment,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForensicSupplyOrder,
    metadata: {
      apiName: "interviewAppointment",
      displayName: "interviewAppointment",
      pluralDisplayName: "interviewAppointment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "appointmentId",
});

export const actionOpenCaseFile = defineCreateObjectAction({
  objectType: objCaseFileRecord,
  apiName: "open-case-file",
  displayName: "Open Case File",
  description: "Creates a new case file record with initial status set to open, assigns an inspector, and logs the opening event to the audit ledger. Does not make any arrest, search, or charge de",
  status: "active",
  parameterConfiguration: {
    caseFileId: reqStr(),
    caseTitle: reqStr(),
    status: reqStr(),
    assignedInspectorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogEvidenceEntry = defineCreateObjectAction({
  objectType: objEvidenceLogEntry,
  apiName: "log-evidence-entry",
  displayName: "Log Evidence Entry",
  description: "Adds a new chain-of-custody entry to an existing case file's evidence log, recording storage location and transfer details. Validates chain-of-custody integrity before acceptance.",
  status: "active",
  parameterConfiguration: {
    evidenceEntryId: reqStr(),
    evidenceDescription: reqStr(),
    storageLocation: reqStr(),
    chainOfCustodyStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleInterview = defineCreateObjectAction({
  objectType: objInterviewAppointment,
  apiName: "schedule-interview",
  displayName: "Schedule Interview Appointment",
  description: "Creates a new interview appointment linked to a case file, assigning time slot, room, and duration. Does not conduct or authorize the interview itself.",
  status: "active",
  parameterConfiguration: {
    appointmentId: reqStr(),
    scheduledTime: reqTs(),
    interviewType: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objForensicSupplyOrder,
  apiName: "place-supply-order",
  displayName: "Place Forensic Supply Order",
  description: "Submits a new order for forensic materials or office supplies needed for case-file documentation workflows. Routes through governor policy check before fulfillment.",
  status: "active",
  parameterConfiguration: {
    supplyOrderId: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    vendorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "enforce-governor-policy",
  displayName: "Enforce Governor Policy",
  description: "Runs a policy enforcement check against the current actor action queue, blocking any operation that would constitute arrest, search, charge, or guilt-determination authority.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyName: reqStr(),
    restrictionType: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Ledger Entry",
  description: "Appends an immutable audit record capturing the actor, action type, governor decision, and timestamp for due-process integrity and accountability.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
