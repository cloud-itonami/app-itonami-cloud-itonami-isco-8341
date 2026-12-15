import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateFarmForestrySite {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    areaHectares: {
      displayName: 'AreaHectares';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    lastInspection: {
      displayName: 'LastInspection';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    siteName: {
      displayName: 'SiteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteType: {
      displayName: 'SiteType';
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
   * Marks a site as inactive, halting further scheduling and logistics assignments.
   */
  export interface Params {
    readonly areaHectares: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspection?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly siteName: ActionParam.PrimitiveType<'string'>;

    readonly siteType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a site as inactive, halting further scheduling and logistics assignments.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateFarmForestrySite.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateFarmForestrySite.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a site as inactive, halting further scheduling and logistics assignments.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} areaHectares
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspection]
 * @param {ActionParam.PrimitiveType<"string">} siteName
 * @param {ActionParam.PrimitiveType<"string">} siteType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateFarmForestrySite extends ActionDefinition<deactivateFarmForestrySite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateFarmForestrySite';
    description: 'Marks a site as inactive, halting further scheduling and logistics assignments.';
    displayName: 'Deactivate Farm & Forestry Site';
    modifiedEntities: {
      FarmForestrySite: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateFarmForestrySite.ParamsDefinition;
    rid: 'ri.action.deactivate-farm-forestry-site';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-farm-forestry-site';

    signatures: deactivateFarmForestrySite.Signatures;
  };
  apiName: 'deactivateFarmForestrySite';
  type: 'action';
  unsanitizedApiName: 'deactivate-farm-forestry-site';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateFarmForestrySite: deactivateFarmForestrySite = {
  apiName: 'deactivateFarmForestrySite',
  type: 'action',
  unsanitizedApiName: 'deactivate-farm-forestry-site',
  osdkMetadata: $osdkMetadata,
};
