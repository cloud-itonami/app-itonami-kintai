import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPunchRecord = defineObject({
  apiName: "PunchRecord",
  displayName: "Punch Record",
  pluralDisplayName: "Punch Records",
  description: "An immutable timestamped clock-in or clock-out event captured from a terminal or edge endpoint.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerId: str(),
    punchType: str(),
    punchTimestamp: ts(),
    terminalId: str(),
    isEphemeral: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkedSpan = defineObject({
  apiName: "WorkedSpan",
  displayName: "Worked Span",
  pluralDisplayName: "Worked Spans",
  description: "A paired interval between a clock-in and clock-out, computed by the shift capability library.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    startTimestamp: ts(),
    endTimestamp: ts(),
    durationMinutes: int(),
    isOvertime: bool(),
    workerId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttendancePeriod = defineObject({
  apiName: "AttendancePeriod",
  displayName: "Attendance Period",
  pluralDisplayName: "Attendance Periods",
  description: "A weekly or bi-weekly attendance aggregation subject to governor certification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    periodStart: ts(),
    periodEnd: ts(),
    workerId: str(),
    totalHours: dbl(),
    status: str(),
    governorDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShiftSchedule = defineObject({
  apiName: "ShiftSchedule",
  displayName: "Shift Schedule",
  pluralDisplayName: "Shift Schedules",
  description: "A roster entry assigning expected working hours to a worker for a given day.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerId: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    isPublished: bool(),
    shiftType: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryRule = defineObject({
  apiName: "StatutoryRule",
  displayName: "Statutory Rule",
  pluralDisplayName: "Statutory Rules",
  description: "A jurisdiction-specific labor law rule evaluated by the governor during period certification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdiction: str(),
    ruleCode: str(),
    maxDailyHours: dbl(),
    maxWeeklyHours: dbl(),
    overtimeThreshold: dbl(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record of a governance decision or state transition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    decision: str(),
    ledgerTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPunchBelongsToPeriod = defineLink({
  apiName: "punchBelongsToPeriod",
  one: {
    object: objPunchRecord,
    metadata: {
      apiName: "punchRecords",
      displayName: "punchRecords",
      pluralDisplayName: "punchRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttendancePeriod,
    metadata: {
      apiName: "attendancePeriod",
      displayName: "attendancePeriod",
      pluralDisplayName: "attendancePeriod",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkedSpanDerivedFromPunch = defineLink({
  apiName: "workedSpanDerivedFromPunch",
  one: {
    object: objWorkedSpan,
    metadata: {
      apiName: "workedSpans",
      displayName: "workedSpans",
      pluralDisplayName: "workedSpans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPunchRecord,
    metadata: {
      apiName: "punchRecord",
      displayName: "punchRecord",
      pluralDisplayName: "punchRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShiftAssignedToWorker = defineLink({
  apiName: "shiftAssignedToWorker",
  one: {
    object: objShiftSchedule,
    metadata: {
      apiName: "shiftSchedules",
      displayName: "shiftSchedules",
      pluralDisplayName: "shiftSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttendancePeriod,
    metadata: {
      apiName: "attendancePeriodRef3",
      displayName: "attendancePeriodRef3",
      pluralDisplayName: "attendancePeriodRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatutoryRuleGovernsPeriod = defineLink({
  apiName: "statutoryRuleGovernsPeriod",
  one: {
    object: objStatutoryRule,
    metadata: {
      apiName: "statutoryRules",
      displayName: "statutoryRules",
      pluralDisplayName: "statutoryRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttendancePeriod,
    metadata: {
      apiName: "attendancePeriodRef4",
      displayName: "attendancePeriodRef4",
      pluralDisplayName: "attendancePeriodRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryRecordsAction = defineLink({
  apiName: "auditEntryRecordsAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttendancePeriod,
    metadata: {
      apiName: "attendancePeriodRef5",
      displayName: "attendancePeriodRef5",
      pluralDisplayName: "attendancePeriodRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kintaiAttendanceGovernanceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kintaiAttendanceGovernanceGovernedRecords",
      displayName: "kintaiAttendanceGovernanceGovernedRecords",
      pluralDisplayName: "kintaiAttendanceGovernanceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPunchRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kintaiAttendanceGovernanceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kintaiAttendanceGovernanceDomainItems",
      displayName: "kintaiAttendanceGovernanceDomainItems",
      pluralDisplayName: "kintaiAttendanceGovernanceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPunchRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRecordPunch = defineCreateObjectAction({
  objectType: objPunchRecord,
  apiName: "record-punch",
  displayName: "Record Punch",
  description: "Records a new clock-in or clock-out event from a terminal or edge endpoint.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerId: reqStr(),
    punchType: reqStr(),
    punchTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishShift = defineCreateObjectAction({
  objectType: objShiftSchedule,
  apiName: "publish-shift",
  displayName: "Publish Shift",
  description: "Publishes a roster shift schedule to make it visible to workers and the governor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerId: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyAttendancePeriod = defineCreateObjectAction({
  objectType: objAttendancePeriod,
  apiName: "certify-attendance-period",
  displayName: "Certify Attendance Period",
  description: "Submits an attendance period for governor certification against applicable statutory rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    periodStart: reqTs(),
    periodEnd: reqTs(),
    workerId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldAttendancePeriod = defineCreateObjectAction({
  objectType: objAttendancePeriod,
  apiName: "hold-attendance-period",
  displayName: "Hold Attendance Period",
  description: "Places an attendance period on hold when the governor detects a compliance violation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    periodStart: reqTs(),
    periodEnd: reqTs(),
    workerId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable entry to the audit ledger recording a governance decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    decision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
