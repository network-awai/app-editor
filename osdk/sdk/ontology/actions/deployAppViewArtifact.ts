import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployAppViewArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildTimestamp: {
      displayName: 'BuildTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    buildTool: {
      displayName: 'BuildTool';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cljsEntryPath: {
      displayName: 'CljsEntryPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deploymentTarget: {
      displayName: 'DeploymentTarget';
      multiplicity: false;
      nullable: true;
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
    tsEntryPath: {
      displayName: 'TsEntryPath';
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
    viewId: {
      displayName: 'ViewId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Deploy the app view artifact to its configured deployment target, updating the isDeployed flag and build timestamp.
   */
  export interface Params {
    readonly buildTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly buildTool?: ActionParam.PrimitiveType<'string'> | null;

    readonly cljsEntryPath: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deploymentTarget?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly tsEntryPath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly viewId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deploy the app view artifact to its configured deployment target, updating the isDeployed flag and build timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployAppViewArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployAppViewArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deploy the app view artifact to its configured deployment target, updating the isDeployed flag and build timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [buildTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [buildTool]
 * @param {ActionParam.PrimitiveType<"string">} cljsEntryPath
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [deploymentTarget]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} tsEntryPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} viewId
 */
export interface deployAppViewArtifact extends ActionDefinition<deployAppViewArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployAppViewArtifact';
    description: 'Deploy the app view artifact to its configured deployment target, updating the isDeployed flag and build timestamp.';
    displayName: 'Deploy App View Artifact';
    modifiedEntities: {
      AppViewArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: deployAppViewArtifact.ParamsDefinition;
    rid: 'ri.action.deploy-app-view-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-app-view-artifact';

    signatures: deployAppViewArtifact.Signatures;
  };
  apiName: 'deployAppViewArtifact';
  type: 'action';
  unsanitizedApiName: 'deploy-app-view-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployAppViewArtifact: deployAppViewArtifact = {
  apiName: 'deployAppViewArtifact',
  type: 'action',
  unsanitizedApiName: 'deploy-app-view-artifact',
  osdkMetadata: $osdkMetadata,
};
