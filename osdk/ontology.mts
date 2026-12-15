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
  description: "Common governed interface for cloud-itonami/app-itonami-kintai under ADR-2608130100 and ADR-0093.",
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

export const objPunchRecord = defineObject({
  apiName: "PunchRecord",
  displayName: "Punch Record",
  pluralDisplayName: "Punch Records",
  description: "An immutable timestamped clock-in or clock-out event submitted by a worker, forming the raw input to the shift engine.",
  primaryKeyPropertyApiName: "punchId",
  titlePropertyApiName: "punchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    punchId: str(),
    workerId: str(),
    punchTimestamp: ts(),
    punchType: str(),
    terminalId: str(),
    isEphemeral: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShiftSchedule = defineObject({
  apiName: "ShiftSchedule",
  displayName: "Shift Schedule",
  pluralDisplayName: "Shift Schedules",
  description: "A published roster entry assigning a worker to a specific shift window, used by the shift library to pair punches into worked spans.",
  primaryKeyPropertyApiName: "shiftId",
  titlePropertyApiName: "shiftId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shiftId: str(),
    workerId: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    shiftType: str(),
    isPublished: bool(),
    punchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkedSpan = defineObject({
  apiName: "WorkedSpan",
  displayName: "Worked Span",
  pluralDisplayName: "Worked Spans",
  description: "A computed span of actual worked time derived by the kotoba-lang/shift library from paired punch records against a shift schedule.",
  primaryKeyPropertyApiName: "spanId",
  titlePropertyApiName: "spanId",
  implementsInterfaces: interfaceMapping,
  properties: {
    spanId: str(),
    workerId: str(),
    spanStart: ts(),
    spanEnd: ts(),
    totalHours: dbl(),
    isPaired: bool(),
    shiftId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryRule = defineObject({
  apiName: "StatutoryRule",
  displayName: "Statutory Rule",
  pluralDisplayName: "Statutory Rules",
  description: "A jurisdiction-specific working-time regulation encoded via kotoba-lang/worklaw, evaluated by the governor during period certification.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    jurisdiction: str(),
    maxDailyHours: dbl(),
    maxWeeklyHours: dbl(),
    minRestHours: dbl(),
    isActive: bool(),
    periodId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttendancePeriod = defineObject({
  apiName: "AttendancePeriod",
  displayName: "Attendance Period",
  pluralDisplayName: "Attendance Periods",
  description: "A time-bounded aggregation of worked spans for a worker, subject to governor certification or hold.",
  primaryKeyPropertyApiName: "periodId",
  titlePropertyApiName: "periodId",
  implementsInterfaces: interfaceMapping,
  properties: {
    periodId: str(),
    workerId: str(),
    periodStart: ts(),
    periodEnd: ts(),
    totalHours: dbl(),
    governorVerdict: str(),
    isCertified: bool(),
    spanId: str(),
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
  description: "An append-only immutable record in the audit ledger capturing governor decisions, punch submissions, and statutory evaluations.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    actorId: str(),
    payloadHash: str(),
    isImmutable: bool(),
    periodId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkerPunchRecords = defineLink({
  apiName: "workerPunchRecords",
  one: {
    object: objPunchRecord,
    metadata: {
      apiName: "shiftSchedules",
      displayName: "shiftSchedules",
      pluralDisplayName: "shiftSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShiftSchedule,
    metadata: {
      apiName: "punchRecords",
      displayName: "punchRecords",
      pluralDisplayName: "punchRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "punchId",
});

export const linkShiftWorkedSpans = defineLink({
  apiName: "shiftWorkedSpans",
  one: {
    object: objShiftSchedule,
    metadata: {
      apiName: "workedSpans",
      displayName: "workedSpans",
      pluralDisplayName: "workedSpans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkedSpan,
    metadata: {
      apiName: "shiftSchedules",
      displayName: "shiftSchedules",
      pluralDisplayName: "shiftSchedules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "shiftId",
});

export const linkWorkedSpanPeriods = defineLink({
  apiName: "workedSpanPeriods",
  one: {
    object: objWorkedSpan,
    metadata: {
      apiName: "attendancePeriods",
      displayName: "attendancePeriods",
      pluralDisplayName: "attendancePeriods",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttendancePeriod,
    metadata: {
      apiName: "workedSpans",
      displayName: "workedSpans",
      pluralDisplayName: "workedSpans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "spanId",
});

export const linkPeriodStatutoryRules = defineLink({
  apiName: "periodStatutoryRules",
  one: {
    object: objAttendancePeriod,
    metadata: {
      apiName: "statutoryRules",
      displayName: "statutoryRules",
      pluralDisplayName: "statutoryRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryRule,
    metadata: {
      apiName: "attendancePeriods",
      displayName: "attendancePeriods",
      pluralDisplayName: "attendancePeriods",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "periodId",
});

export const linkLedgerAuditEntries = defineLink({
  apiName: "ledgerAuditEntries",
  one: {
    object: objAttendancePeriod,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "attendancePeriods",
      displayName: "attendancePeriods",
      pluralDisplayName: "attendancePeriods",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "periodId",
});

export const actionRecordPunch = defineCreateObjectAction({
  objectType: objPunchRecord,
  apiName: "record-punch",
  displayName: "Record Punch",
  description: "Accepts a new punch event from a terminal, validates the caller allowlist, and appends to the store.",
  status: "active",
  parameterConfiguration: {
    punchId: reqStr(),
    workerId: reqStr(),
    punchTimestamp: reqTs(),
    punchType: reqStr(),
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
  description: "Publishes a shift schedule entry to the roster, making it available for punch pairing.",
  status: "active",
  parameterConfiguration: {
    shiftId: reqStr(),
    workerId: reqStr(),
    shiftStart: reqTs(),
    shiftEnd: reqTs(),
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
  description: "Triggers the governor to re-pair punches, re-run statutory rules, and issue a commit, approve, or HOLD verdict.",
  status: "active",
  parameterConfiguration: {
    periodId: reqStr(),
    workerId: reqStr(),
    periodStart: reqTs(),
    periodEnd: reqTs(),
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
  description: "Places an attendance period under governor hold, preventing certification until resolved.",
  status: "active",
  parameterConfiguration: {
    periodId: reqStr(),
    workerId: reqStr(),
    periodStart: reqTs(),
    periodEnd: reqTs(),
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
  description: "Appends an immutable entry to the append-only audit ledger for traceability.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
