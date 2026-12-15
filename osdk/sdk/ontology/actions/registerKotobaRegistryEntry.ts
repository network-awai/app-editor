import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerKotobaRegistryEntry {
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
    handlerModule: {
      displayName: 'HandlerModule';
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
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    registryKey: {
      displayName: 'RegistryKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    typeDefinitionPath: {
      displayName: 'TypeDefinitionPath';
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
    validationDepth: {
      displayName: 'ValidationDepth';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Register a new Kotoba registry entry mapping an S-form identifier to its runtime handler and type definitions.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handlerModule: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly registryKey: ActionParam.PrimitiveType<'string'>;

    readonly typeDefinitionPath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDepth?: ActionParam.PrimitiveType<'integer'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new Kotoba registry entry mapping an S-form identifier to its runtime handler and type definitions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerKotobaRegistryEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerKotobaRegistryEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new Kotoba registry entry mapping an S-form identifier to its runtime handler and type definitions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} handlerModule
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} registryKey
 * @param {ActionParam.PrimitiveType<"string">} typeDefinitionPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [validationDepth]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerKotobaRegistryEntry extends ActionDefinition<registerKotobaRegistryEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerKotobaRegistryEntry';
    description: 'Register a new Kotoba registry entry mapping an S-form identifier to its runtime handler and type definitions.';
    displayName: 'Register Kotoba Registry Entry';
    modifiedEntities: {
      KotobaRegistryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerKotobaRegistryEntry.ParamsDefinition;
    rid: 'ri.action.register-kotoba-registry-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-kotoba-registry-entry';

    signatures: registerKotobaRegistryEntry.Signatures;
  };
  apiName: 'registerKotobaRegistryEntry';
  type: 'action';
  unsanitizedApiName: 'register-kotoba-registry-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerKotobaRegistryEntry: registerKotobaRegistryEntry = {
  apiName: 'registerKotobaRegistryEntry',
  type: 'action',
  unsanitizedApiName: 'register-kotoba-registry-entry',
  osdkMetadata: $osdkMetadata,
};
