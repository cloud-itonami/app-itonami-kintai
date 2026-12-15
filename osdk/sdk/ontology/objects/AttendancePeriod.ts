import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WorkedSpan } from './WorkedSpan.js';
import type { StatutoryRule } from './StatutoryRule.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace AttendancePeriod {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorVerdict'
    | 'isCertified'
    | 'periodEnd'
    | 'periodId'
    | 'periodStart'
    | 'spanId'
    | 'totalHours'
    | 'updatedAt'
    | 'validationDigest'
    | 'workerId';

  export interface Links {
    readonly auditLedgerEntries: AuditLedgerEntry.ObjectSet;
    readonly statutoryRules: StatutoryRule.ObjectSet;
    readonly workedSpans: $SingleLinkAccessor<WorkedSpan>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernorVerdict'
     */
    readonly governorVerdict: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCertified'
     */
    readonly isCertified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PeriodEnd'
     */
    readonly periodEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PeriodId'
     */
    readonly periodId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PeriodStart'
     */
    readonly periodStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpanId'
     */
    readonly spanId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalHours'
     */
    readonly totalHours: $PropType['double'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WorkerId'
     */
    readonly workerId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AttendancePeriod, AttendancePeriod.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AttendancePeriod.Props = keyof AttendancePeriod.Props,
  > = $Osdk.Instance<AttendancePeriod, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AttendancePeriod.Props = keyof AttendancePeriod.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AttendancePeriod extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AttendancePeriod';
  primaryKeyApiName: 'periodId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AttendancePeriod.ObjectSet;
    props: AttendancePeriod.Props;
    linksType: AttendancePeriod.Links;
    strictProps: AttendancePeriod.StrictProps;
    requiredProps: 'periodId';
    apiName: 'AttendancePeriod';
    description: 'A time-bounded aggregation of worked spans for a worker, subject to governor certification or hold.';
    displayName: 'Attendance Period';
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
      auditLedgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      statutoryRules: $ObjectMetadata.Link<StatutoryRule, true>;
      workedSpans: $ObjectMetadata.Link<WorkedSpan, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'periodId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernorVerdict'
       */
      governorVerdict: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCertified'
       */
      isCertified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PeriodEnd'
       */
      periodEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PeriodId'
       */
      periodId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PeriodStart'
       */
      periodStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpanId'
       */
      spanId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalHours'
       */
      totalHours: $PropertyDef<'double', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WorkerId'
       */
      workerId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AttendancePeriod';
    status: 'ACTIVE';
    titleProperty: 'periodId';
    type: 'object';
    visibility: undefined;
  };
}

export const AttendancePeriod = {
  type: 'object',
  apiName: 'AttendancePeriod',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'periodId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AttendancePeriod',
  },
} satisfies AttendancePeriod & { internalDoNotUseMetadata: { rid: string } } as AttendancePeriod;
