import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reviseAiueosSurfaceSpec {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    interactionBindings: {
      displayName: 'InteractionBindings';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastRevisedAt: {
      displayName: 'LastRevisedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    layoutVersion: {
      displayName: 'LayoutVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    surfaceName: {
      displayName: 'SurfaceName';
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
   * Apply a new revision to an AIUEOS surface specification, updating layout version, interaction bindings, and recomputing the validation digest.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly interactionBindings: ActionParam.PrimitiveType<'string'>;

    readonly lastRevisedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly layoutVersion: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly surfaceName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Apply a new revision to an AIUEOS surface specification, updating layout version, interaction bindings, and recomputing the validation digest.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reviseAiueosSurfaceSpec.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reviseAiueosSurfaceSpec.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Apply a new revision to an AIUEOS surface specification, updating layout version, interaction bindings, and recomputing the validation digest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} interactionBindings
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRevisedAt]
 * @param {ActionParam.PrimitiveType<"string">} layoutVersion
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} surfaceName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reviseAiueosSurfaceSpec extends ActionDefinition<reviseAiueosSurfaceSpec.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviseAiueosSurfaceSpec';
    description: 'Apply a new revision to an AIUEOS surface specification, updating layout version, interaction bindings, and recomputing the validation digest.';
    displayName: 'Revise AIUEOS Surface Specification';
    modifiedEntities: {
      AiueosSurfaceSpec: {
        created: true;
        modified: false;
      };
    };
    parameters: reviseAiueosSurfaceSpec.ParamsDefinition;
    rid: 'ri.action.revise-aiueos-surface-spec';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revise-aiueos-surface-spec';

    signatures: reviseAiueosSurfaceSpec.Signatures;
  };
  apiName: 'reviseAiueosSurfaceSpec';
  type: 'action';
  unsanitizedApiName: 'revise-aiueos-surface-spec';
  osdkMetadata: typeof $osdkMetadata;
}

export const reviseAiueosSurfaceSpec: reviseAiueosSurfaceSpec = {
  apiName: 'reviseAiueosSurfaceSpec',
  type: 'action',
  unsanitizedApiName: 'revise-aiueos-surface-spec',
  osdkMetadata: $osdkMetadata,
};
