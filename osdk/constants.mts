export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3355" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-335-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.casefiledocumentationlogistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3355" as const;
export const ONTOLOGY_DISPLAY_NAME = "Police Case-File Documentation & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 3355 (Police Inspectors and Detectives) case-file documentation, evidence-log management, interview scheduling, and forensic/office-supply coordination under a governor-gated acto" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/case-file-documentation-logistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CaseFileRecord": "caseFileId",
  "EvidenceLogEntry": "evidenceEntryId",
  "InterviewAppointment": "appointmentId",
  "ForensicSupplyOrder": "supplyOrderId",
  "GovernorPolicy": "policyId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "open-case-file": {
    "objectType": "CaseFileRecord",
    "primaryKey": "caseFileId"
  },
  "log-evidence-entry": {
    "objectType": "EvidenceLogEntry",
    "primaryKey": "evidenceEntryId"
  },
  "schedule-interview": {
    "objectType": "InterviewAppointment",
    "primaryKey": "appointmentId"
  },
  "place-supply-order": {
    "objectType": "ForensicSupplyOrder",
    "primaryKey": "supplyOrderId"
  },
  "enforce-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "policyId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
