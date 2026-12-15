import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ShiftSchedule } from './ShiftSchedule.js';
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

export namespace PunchRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isEphemeral'
    | 'punchId'
    | 'punchTimestamp'
    | 'punchType'
    | 'terminalId'
    | 'updatedAt'
    | 'validationDigest'
    | 'workerId';

  export interface Links {
    readonly shiftSchedules: ShiftSchedule.ObjectSet;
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
     *   display name: 'IsEphemeral'
     */
    readonly isEphemeral: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PunchId'
     */
    readonly punchId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PunchTimestamp'
     */
    readonly punchTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PunchType'
     */
    readonly punchType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TerminalId'
     */
    readonly terminalId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PunchRecord, PunchRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PunchRecord.Props = keyof PunchRecord.Props,
  > = $Osdk.Instance<PunchRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PunchRecord.Props = keyof PunchRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PunchRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PunchRecord';
  primaryKeyApiName: 'punchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PunchRecord.ObjectSet;
    props: PunchRecord.Props;
    linksType: PunchRecord.Links;
    strictProps: PunchRecord.StrictProps;
    requiredProps: 'punchId';
    apiName: 'PunchRecord';
    description: 'An immutable timestamped clock-in or clock-out event submitted by a worker, forming the raw input to the shift engine.';
    displayName: 'Punch Record';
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
      shiftSchedules: $ObjectMetadata.Link<ShiftSchedule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'punchId';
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
       *   display name: 'IsEphemeral'
       */
      isEphemeral: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PunchId'
       */
      punchId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PunchTimestamp'
       */
      punchTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PunchType'
       */
      punchType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TerminalId'
       */
      terminalId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PunchRecord';
    status: 'ACTIVE';
    titleProperty: 'punchId';
    type: 'object';
    visibility: undefined;
  };
}

export const PunchRecord = {
  type: 'object',
  apiName: 'PunchRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'punchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PunchRecord',
  },
} satisfies PunchRecord & { internalDoNotUseMetadata: { rid: string } } as PunchRecord;
