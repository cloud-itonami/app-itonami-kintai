import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace holdAttendancePeriod {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governorVerdict: {
      displayName: 'GovernorVerdict';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isCertified: {
      displayName: 'IsCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    periodEnd: {
      displayName: 'PeriodEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    periodId: {
      displayName: 'PeriodId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    periodStart: {
      displayName: 'PeriodStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    spanId: {
      displayName: 'SpanId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalHours: {
      displayName: 'TotalHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    workerId: {
      displayName: 'WorkerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Places an attendance period under governor hold, preventing certification until resolved.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorVerdict?: ActionParam.PrimitiveType<'string'> | null;

    readonly isCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly periodEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly periodId: ActionParam.PrimitiveType<'string'>;

    readonly periodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly spanId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Places an attendance period under governor hold, preventing certification until resolved.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: holdAttendancePeriod.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<holdAttendancePeriod.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Places an attendance period under governor hold, preventing certification until resolved.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorVerdict]
 * @param {ActionParam.PrimitiveType<"boolean">} [isCertified]
 * @param {ActionParam.PrimitiveType<"timestamp">} periodEnd
 * @param {ActionParam.PrimitiveType<"string">} periodId
 * @param {ActionParam.PrimitiveType<"timestamp">} periodStart
 * @param {ActionParam.PrimitiveType<"string">} [spanId]
 * @param {ActionParam.PrimitiveType<"double">} [totalHours]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerId
 */
export interface holdAttendancePeriod extends ActionDefinition<holdAttendancePeriod.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'holdAttendancePeriod';
    description: 'Places an attendance period under governor hold, preventing certification until resolved.';
    displayName: 'Hold Attendance Period';
    modifiedEntities: {
      AttendancePeriod: {
        created: true;
        modified: false;
      };
    };
    parameters: holdAttendancePeriod.ParamsDefinition;
    rid: 'ri.action.hold-attendance-period';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'hold-attendance-period';

    signatures: holdAttendancePeriod.Signatures;
  };
  apiName: 'holdAttendancePeriod';
  type: 'action';
  unsanitizedApiName: 'hold-attendance-period';
  osdkMetadata: typeof $osdkMetadata;
}

export const holdAttendancePeriod: holdAttendancePeriod = {
  apiName: 'holdAttendancePeriod',
  type: 'action',
  unsanitizedApiName: 'hold-attendance-period',
  osdkMetadata: $osdkMetadata,
};
