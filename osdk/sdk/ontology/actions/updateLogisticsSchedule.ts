import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateLogisticsSchedule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arrivalTime: {
      displayName: 'ArrivalTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departureTime: {
      displayName: 'DepartureTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    distanceKm: {
      displayName: 'DistanceKm';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isOnTime: {
      displayName: 'IsOnTime';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    routeDescription: {
      displayName: 'RouteDescription';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Updates departure or arrival times on an active logistics schedule.
   */
  export interface Params {
    readonly arrivalTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departureTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly distanceKm?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnTime?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly routeDescription: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates departure or arrival times on an active logistics schedule.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateLogisticsSchedule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateLogisticsSchedule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates departure or arrival times on an active logistics schedule.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} arrivalTime
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} departureTime
 * @param {ActionParam.PrimitiveType<"double">} [distanceKm]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnTime]
 * @param {ActionParam.PrimitiveType<"string">} routeDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateLogisticsSchedule extends ActionDefinition<updateLogisticsSchedule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateLogisticsSchedule';
    description: 'Updates departure or arrival times on an active logistics schedule.';
    displayName: 'Update Logistics Schedule';
    modifiedEntities: {
      LogisticsSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: updateLogisticsSchedule.ParamsDefinition;
    rid: 'ri.action.update-logistics-schedule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-logistics-schedule';

    signatures: updateLogisticsSchedule.Signatures;
  };
  apiName: 'updateLogisticsSchedule';
  type: 'action';
  unsanitizedApiName: 'update-logistics-schedule';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateLogisticsSchedule: updateLogisticsSchedule = {
  apiName: 'updateLogisticsSchedule',
  type: 'action',
  unsanitizedApiName: 'update-logistics-schedule',
  osdkMetadata: $osdkMetadata,
};
