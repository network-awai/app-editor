import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-editor under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEditorSurface = defineObject({
  apiName: "EditorSurface",
  displayName: "Editor Surface",
  pluralDisplayName: "Editor Surfaces",
  description: "A WASM-compiled editor surface artifact that renders the interactive editing environment for a given application view.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surfaceName: str(),
    wasmBinaryPath: str(),
    provenanceHash: str(),
    publicationStatus: str(),
    buildTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaSform = defineObject({
  apiName: "KotobaSform",
  displayName: "Kotoba S-Form",
  pluralDisplayName: "Kotoba S-Forms",
  description: "A Kotoba S-form specification that defines the structured data schema and validation rules for editor content.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formName: str(),
    schemaVersion: str(),
    kotodamaJsonldPath: str(),
    fieldCount: int(),
    lastModified: ts(),
    isLocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppViewArtifact = defineObject({
  apiName: "AppViewArtifact",
  displayName: "App View Artifact",
  pluralDisplayName: "App View Artifacts",
  description: "A deployable application view artifact containing the ClojureScript source, TypeScript shim, and build configuration for a specific editor view.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    viewId: str(),
    cljsEntryPath: str(),
    tsEntryPath: str(),
    buildTool: str(),
    deploymentTarget: str(),
    buildTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAiueosSurfaceSpec = defineObject({
  apiName: "AiueosSurfaceSpec",
  displayName: "Aiueos Surface Specification",
  pluralDisplayName: "Aiueos Surface Specifications",
  description: "An AI-UI editor surface specification defined in EDN format that governs the layout, behavior, and LLM integration of an editor surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specName: str(),
    layoutConfig: str(),
    llmModelBinding: str(),
    xrpcEndpoint: str(),
    revisionCount: int(),
    lastRevisionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record tracking schema or artifact migration events between ontology versions, ensuring data consistency across editor surface upgrades.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationName: str(),
    sourceVersion: str(),
    targetVersion: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRegistryEntry = defineObject({
  apiName: "KotobaRegistryEntry",
  displayName: "Kotoba Registry Entry",
  pluralDisplayName: "Kotoba Registry Entrys",
  description: "An entry in the Kotoba registry that maps S-form identifiers to their runtime validation handlers and TypeScript type definitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registryKey: str(),
    handlerModule: str(),
    typeDefinitionPath: str(),
    validationDepth: int(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSurfaceHasSform = defineLink({
  apiName: "surfaceHasSform",
  one: {
    object: objEditorSurface,
    metadata: {
      apiName: "sForms",
      displayName: "sForms",
      pluralDisplayName: "sForms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaSform,
    metadata: {
      apiName: "surface",
      displayName: "surface",
      pluralDisplayName: "surface",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppViewUsesSurface = defineLink({
  apiName: "appViewUsesSurface",
  one: {
    object: objAppViewArtifact,
    metadata: {
      apiName: "surfaces",
      displayName: "surfaces",
      pluralDisplayName: "surfaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEditorSurface,
    metadata: {
      apiName: "appViews",
      displayName: "appViews",
      pluralDisplayName: "appViews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSurfaceSpecGovernsSurface = defineLink({
  apiName: "surfaceSpecGovernsSurface",
  one: {
    object: objAiueosSurfaceSpec,
    metadata: {
      apiName: "governedSurfaces",
      displayName: "governedSurfaces",
      pluralDisplayName: "governedSurfaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEditorSurface,
    metadata: {
      apiName: "governingSpec",
      displayName: "governingSpec",
      pluralDisplayName: "governingSpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSFormHasRegistryEntry = defineLink({
  apiName: "sFormHasRegistryEntry",
  one: {
    object: objKotobaSform,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaRegistryEntry,
    metadata: {
      apiName: "sForm",
      displayName: "sForm",
      pluralDisplayName: "sForm",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationAffectsSurface = defineLink({
  apiName: "migrationAffectsSurface",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "affectedSurfaces",
      displayName: "affectedSurfaces",
      pluralDisplayName: "affectedSurfaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEditorSurface,
    metadata: {
      apiName: "migrations",
      displayName: "migrations",
      pluralDisplayName: "migrations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCompileEditorSurfaceWasm = defineCreateObjectAction({
  objectType: objEditorSurface,
  apiName: "compile-editor-surface-wasm",
  displayName: "Compile Editor Surface WASM",
  description: "Trigger a WASM compilation of the editor surface source, updating the binary path, provenance hash, and build timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surfaceName: reqStr(),
    wasmBinaryPath: reqStr(),
    provenanceHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishKotobaSForm = defineCreateObjectAction({
  objectType: objKotobaSform,
  apiName: "publish-kotoba-s-form",
  displayName: "Publish Kotoba S-Form",
  description: "Publish a Kotoba S-form specification, incrementing its schema version and locking the form against further edits.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    formName: reqStr(),
    schemaVersion: reqStr(),
    kotodamaJsonldPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployAppViewArtifact = defineCreateObjectAction({
  objectType: objAppViewArtifact,
  apiName: "deploy-app-view-artifact",
  displayName: "Deploy App View Artifact",
  description: "Deploy the app view artifact to its configured deployment target, updating the isDeployed flag and build timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    viewId: reqStr(),
    cljsEntryPath: reqStr(),
    tsEntryPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterKotobaRegistryEntry = defineCreateObjectAction({
  objectType: objKotobaRegistryEntry,
  apiName: "register-kotoba-registry-entry",
  displayName: "Register Kotoba Registry Entry",
  description: "Register a new Kotoba registry entry mapping an S-form identifier to its runtime handler and type definitions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registryKey: reqStr(),
    handlerModule: reqStr(),
    typeDefinitionPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteMigrationRecord = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "execute-migration-record",
  displayName: "Execute Migration Record",
  description: "Execute a pending migration record, applying schema changes across affected editor surfaces and updating migration status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationName: reqStr(),
    sourceVersion: reqStr(),
    targetVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviseAiueosSurfaceSpec = defineCreateObjectAction({
  objectType: objAiueosSurfaceSpec,
  apiName: "revise-aiueos-surface-spec",
  displayName: "Revise Aiueos Surface Spec",
  description: "Create a new revision of the Aiueos surface specification, updating layout config, LLM model binding, and revision count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specName: reqStr(),
    layoutConfig: reqStr(),
    llmModelBinding: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
