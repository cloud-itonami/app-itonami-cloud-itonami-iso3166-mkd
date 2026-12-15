export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-mkd" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mkdmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Mkd" as const;
export const ONTOLOGY_DISPLAY_NAME = "Macedonian Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISO 3166 MKD public-sector market-entry compliance covering entity registration, tax identity, procurement eligibility, and filing lifecycle." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mkd-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EconomicOperator": "entityId",
  "TaxIdentity": "taxIdRecordId",
  "ProcurementEligibility": "eligibilityId",
  "FilingRecord": "filingId",
  "ComplianceGovernorCheck": "governorCheckId",
  "StatutoryObligation": "obligationId"
} as const;
export const ACTION_BINDINGS = {
  "register-economic-operator": {
    "objectType": "EconomicOperator",
    "primaryKey": "entityId"
  },
  "submit-escj-filing": {
    "objectType": "FilingRecord",
    "primaryKey": "filingId"
  },
  "run-compliance-governor": {
    "objectType": "ComplianceGovernorCheck",
    "primaryKey": "governorCheckId"
  },
  "assess-procurement-eligibility": {
    "objectType": "ProcurementEligibility",
    "primaryKey": "eligibilityId"
  },
  "fulfill-statutory-obligation": {
    "objectType": "StatutoryObligation",
    "primaryKey": "obligationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
