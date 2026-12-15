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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-mkd under ADR-2608130100 and ADR-0093.",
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

export const objEconomicOperator = defineObject({
  apiName: "EconomicOperator",
  displayName: "Economic Operator",
  pluralDisplayName: "Economic Operators",
  description: "A legal entity registered in the Central Registry (ЕМБС) that participates in public procurement or market-entry processes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    embcNumber: str(),
    legalName: str(),
    registrationDate: ts(),
    entityForm: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxIdentity = defineObject({
  apiName: "TaxIdentity",
  displayName: "Tax Identity Record",
  pluralDisplayName: "Tax Identity Records",
  description: "Tax registration record issued by the Public Revenue Office (Управа за јавни приходи) with a separate ЕДБ number.",
  primaryKeyPropertyApiName: "taxIdRecordId",
  titlePropertyApiName: "taxIdRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taxIdRecordId: str(),
    edbNumber: str(),
    linkedEntityId: str(),
    vatStatus: str(),
    registrationDate: ts(),
    isTaxActive: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementEligibility = defineObject({
  apiName: "ProcurementEligibility",
  displayName: "Procurement Eligibility Assessment",
  pluralDisplayName: "Procurement Eligibility Assessments",
  description: "Eligibility determination under ЗЈН (Law on Public Procurement) Article 88(2)(a) exclusion criteria.",
  primaryKeyPropertyApiName: "eligibilityId",
  titlePropertyApiName: "eligibilityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    eligibilityId: str(),
    linkedEntityId: str(),
    zjnArticle88Status: str(),
    exclusionReason: str(),
    assessmentDate: ts(),
    isEligible: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilingRecord = defineObject({
  apiName: "FilingRecord",
  displayName: "ЕСЈН Filing Record",
  pluralDisplayName: "ЕСЈН Filing Records",
  description: "A filing prepared or submitted through the e-nabavki.gov.mk portal (ЕСЈН) by the market-entry operator.",
  primaryKeyPropertyApiName: "filingId",
  titlePropertyApiName: "filingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    filingId: str(),
    linkedEntityId: str(),
    filingType: str(),
    status: str(),
    submissionDate: ts(),
    requiresApproval: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernorCheck = defineObject({
  apiName: "ComplianceGovernorCheck",
  displayName: "Market-Entry Compliance Governor Check",
  pluralDisplayName: "Market-Entry Compliance Governor Checks",
  description: "Automated governor check evaluating compliance state across registration, tax, and procurement dimensions.",
  primaryKeyPropertyApiName: "governorCheckId",
  titlePropertyApiName: "governorCheckId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorCheckId: str(),
    linkedEntityId: str(),
    overallStatus: str(),
    checkTimestamp: ts(),
    blockingIssuesCount: int(),
    isGovernorClean: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryObligation = defineObject({
  apiName: "StatutoryObligation",
  displayName: "Statutory Obligation",
  pluralDisplayName: "Statutory Obligations",
  description: "A legal obligation derived from Macedonian statutes (Закон за работните односи, Закон за данокот на добивка, etc.).",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    statuteReference: str(),
    obligationType: str(),
    deadline: ts(),
    linkedEntityId: str(),
    isFulfilled: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasTaxIdentity = defineLink({
  apiName: "hasTaxIdentity",
  one: {
    object: objEconomicOperator,
    metadata: {
      apiName: "taxIdentities",
      displayName: "taxIdentities",
      pluralDisplayName: "taxIdentities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxIdentity,
    metadata: {
      apiName: "linkedOperator",
      displayName: "linkedOperator",
      pluralDisplayName: "linkedOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasProcurementEligibility = defineLink({
  apiName: "hasProcurementEligibility",
  one: {
    object: objEconomicOperator,
    metadata: {
      apiName: "eligibilityAssessments",
      displayName: "eligibilityAssessments",
      pluralDisplayName: "eligibilityAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementEligibility,
    metadata: {
      apiName: "linkedOperator",
      displayName: "linkedOperator",
      pluralDisplayName: "linkedOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasFilingRecord = defineLink({
  apiName: "hasFilingRecord",
  one: {
    object: objEconomicOperator,
    metadata: {
      apiName: "filings",
      displayName: "filings",
      pluralDisplayName: "filings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingRecord,
    metadata: {
      apiName: "linkedOperator",
      displayName: "linkedOperator",
      pluralDisplayName: "linkedOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasGovernorCheck = defineLink({
  apiName: "hasGovernorCheck",
  one: {
    object: objEconomicOperator,
    metadata: {
      apiName: "governorChecks",
      displayName: "governorChecks",
      pluralDisplayName: "governorChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernorCheck,
    metadata: {
      apiName: "linkedOperator",
      displayName: "linkedOperator",
      pluralDisplayName: "linkedOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasStatutoryObligation = defineLink({
  apiName: "hasStatutoryObligation",
  one: {
    object: objEconomicOperator,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryObligation,
    metadata: {
      apiName: "linkedOperator",
      displayName: "linkedOperator",
      pluralDisplayName: "linkedOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterEconomicOperator = defineCreateObjectAction({
  objectType: objEconomicOperator,
  apiName: "register-economic-operator",
  displayName: "Register Economic Operator",
  description: "Create a new economic operator record from Central Registry (ЕМБС) data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    embcNumber: reqStr(),
    legalName: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitEscjFiling = defineCreateObjectAction({
  objectType: objFilingRecord,
  apiName: "submit-escj-filing",
  displayName: "Submit ЕСЈН Filing",
  description: "Submit a prepared filing to the e-nabavki.gov.mk portal; always routes to human approval.",
  status: "active",
  parameterConfiguration: {
    filingId: reqStr(),
    linkedEntityId: reqStr(),
    filingType: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunComplianceGovernor = defineCreateObjectAction({
  objectType: objComplianceGovernorCheck,
  apiName: "run-compliance-governor",
  displayName: "Run Compliance Governor Check",
  description: "Execute the Market-Entry Compliance Governor across all linked records for an operator.",
  status: "active",
  parameterConfiguration: {
    governorCheckId: reqStr(),
    linkedEntityId: reqStr(),
    overallStatus: reqStr(),
    checkTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessProcurementEligibility = defineCreateObjectAction({
  objectType: objProcurementEligibility,
  apiName: "assess-procurement-eligibility",
  displayName: "Assess Procurement Eligibility",
  description: "Evaluate an operator against ЗЈН Article 88(2)(a) exclusion criteria.",
  status: "active",
  parameterConfiguration: {
    eligibilityId: reqStr(),
    linkedEntityId: reqStr(),
    zjnArticle88Status: reqStr(),
    exclusionReason: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillStatutoryObligation = defineCreateObjectAction({
  objectType: objStatutoryObligation,
  apiName: "fulfill-statutory-obligation",
  displayName: "Fulfill Statutory Obligation",
  description: "Mark a statutory obligation as fulfilled and record the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    obligationId: reqStr(),
    statuteReference: reqStr(),
    obligationType: reqStr(),
    deadline: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
