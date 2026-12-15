import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignOperatorToRoster {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crewName: {
      displayName: 'CrewName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatorCount: {
      displayName: 'OperatorCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    workPeriodEnd: {
      displayName: 'WorkPeriodEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    workPeriodStart: {
      displayName: 'WorkPeriodStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Assigns an operator to an active roster for a specified work period.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatorCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workPeriodEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly workPeriodStart: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns an operator to an active roster for a specified work period.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignOperatorToRoster.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignOperatorToRoster.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns an operator to an active roster for a specified work period.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} crewName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} [operatorCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} workPeriodEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} workPeriodStart
 */
export interface assignOperatorToRoster extends ActionDefinition<assignOperatorToRoster.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignOperatorToRoster';
    description: 'Assigns an operator to an active roster for a specified work period.';
    displayName: 'Assign Operator to Roster';
    modifiedEntities: {
      OperatorRoster: {
        created: true;
        modified: false;
      };
    };
    parameters: assignOperatorToRoster.ParamsDefinition;
    rid: 'ri.action.assign-operator-to-roster';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-operator-to-roster';

    signatures: assignOperatorToRoster.Signatures;
  };
  apiName: 'assignOperatorToRoster';
  type: 'action';
  unsanitizedApiName: 'assign-operator-to-roster';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignOperatorToRoster: assignOperatorToRoster = {
  apiName: 'assignOperatorToRoster',
  type: 'action',
  unsanitizedApiName: 'assign-operator-to-roster',
  osdkMetadata: $osdkMetadata,
};
