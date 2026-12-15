import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordPunch {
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
    isEphemeral: {
      displayName: 'IsEphemeral';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    punchId: {
      displayName: 'PunchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    punchTimestamp: {
      displayName: 'PunchTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    punchType: {
      displayName: 'PunchType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    terminalId: {
      displayName: 'TerminalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Accepts a new punch event from a terminal, validates the caller allowlist, and appends to the store.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEphemeral?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly punchId: ActionParam.PrimitiveType<'string'>;

    readonly punchTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly punchType: ActionParam.PrimitiveType<'string'>;

    readonly terminalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Accepts a new punch event from a terminal, validates the caller allowlist, and appends to the store.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordPunch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordPunch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Accepts a new punch event from a terminal, validates the caller allowlist, and appends to the store.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEphemeral]
 * @param {ActionParam.PrimitiveType<"string">} punchId
 * @param {ActionParam.PrimitiveType<"timestamp">} punchTimestamp
 * @param {ActionParam.PrimitiveType<"string">} punchType
 * @param {ActionParam.PrimitiveType<"string">} [terminalId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerId
 */
export interface recordPunch extends ActionDefinition<recordPunch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPunch';
    description: 'Accepts a new punch event from a terminal, validates the caller allowlist, and appends to the store.';
    displayName: 'Record Punch';
    modifiedEntities: {
      PunchRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordPunch.ParamsDefinition;
    rid: 'ri.action.record-punch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-punch';

    signatures: recordPunch.Signatures;
  };
  apiName: 'recordPunch';
  type: 'action';
  unsanitizedApiName: 'record-punch';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordPunch: recordPunch = {
  apiName: 'recordPunch',
  type: 'action',
  unsanitizedApiName: 'record-punch',
  osdkMetadata: $osdkMetadata,
};
