import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace compileEditorSurfaceWasm {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildDigest: {
      displayName: 'BuildDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    compilationTimestamp: {
      displayName: 'CompilationTimestamp';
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
    isDeployed: {
      displayName: 'IsDeployed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    wasmArtifactPath: {
      displayName: 'WasmArtifactPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Trigger WASM compilation for an editor surface from its linked surface specification, producing a new build artifact with updated digest and timestamp.
   */
  export interface Params {
    readonly buildDigest: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly compilationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeployed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly surfaceName?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wasmArtifactPath: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger WASM compilation for an editor surface from its linked surface specification, producing a new build artifact with updated digest and timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: compileEditorSurfaceWasm.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<compileEditorSurfaceWasm.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger WASM compilation for an editor surface from its linked surface specification, producing a new build artifact with updated digest and timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildDigest
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} compilationTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeployed]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [surfaceName]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wasmArtifactPath
 */
export interface compileEditorSurfaceWasm extends ActionDefinition<compileEditorSurfaceWasm.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compileEditorSurfaceWasm';
    description: 'Trigger WASM compilation for an editor surface from its linked surface specification, producing a new build artifact with updated digest and timestamp.';
    displayName: 'Compile Editor Surface WASM';
    modifiedEntities: {
      EditorSurface: {
        created: true;
        modified: false;
      };
    };
    parameters: compileEditorSurfaceWasm.ParamsDefinition;
    rid: 'ri.action.compile-editor-surface-wasm';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compile-editor-surface-wasm';

    signatures: compileEditorSurfaceWasm.Signatures;
  };
  apiName: 'compileEditorSurfaceWasm';
  type: 'action';
  unsanitizedApiName: 'compile-editor-surface-wasm';
  osdkMetadata: typeof $osdkMetadata;
}

export const compileEditorSurfaceWasm: compileEditorSurfaceWasm = {
  apiName: 'compileEditorSurfaceWasm',
  type: 'action',
  unsanitizedApiName: 'compile-editor-surface-wasm',
  osdkMetadata: $osdkMetadata,
};
