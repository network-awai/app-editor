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
    lastRevisionTimestamp: {
      displayName: 'LastRevisionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    layoutConfig: {
      displayName: 'LayoutConfig';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    llmModelBinding: {
      displayName: 'LlmModelBinding';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revisionCount: {
      displayName: 'RevisionCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    specName: {
      displayName: 'SpecName';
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
    xrpcEndpoint: {
      displayName: 'XrpcEndpoint';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Create a new revision of the Aiueos surface specification, updating layout config, LLM model binding, and revision count.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRevisionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly layoutConfig: ActionParam.PrimitiveType<'string'>;

    readonly llmModelBinding: ActionParam.PrimitiveType<'string'>;

    readonly revisionCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly specName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly xrpcEndpoint?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new revision of the Aiueos surface specification, updating layout config, LLM model binding, and revision count.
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
 * Create a new revision of the Aiueos surface specification, updating layout config, LLM model binding, and revision count.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRevisionTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} layoutConfig
 * @param {ActionParam.PrimitiveType<"string">} llmModelBinding
 * @param {ActionParam.PrimitiveType<"integer">} [revisionCount]
 * @param {ActionParam.PrimitiveType<"string">} specName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [xrpcEndpoint]
 */
export interface reviseAiueosSurfaceSpec extends ActionDefinition<reviseAiueosSurfaceSpec.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviseAiueosSurfaceSpec';
    description: 'Create a new revision of the Aiueos surface specification, updating layout config, LLM model binding, and revision count.';
    displayName: 'Revise Aiueos Surface Spec';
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
