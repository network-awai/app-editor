import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAiueosSurfaceSpec = defineObject({
  apiName: "AiueosSurfaceSpec",
  displayName: "AIUEOS Surface Specification",
  pluralDisplayName: "AIUEOS Surface Specifications",
  description: "Declarative specification for an editor surface rendered via WASM, including layout constraints, interaction bindings, and Kotoba S-form references.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surfaceName: str(),
    layoutVersion: str(),
    interactionBindings: str(),
    lastRevisedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEditorSurface = defineObject({
  apiName: "EditorSurface",
  displayName: "Editor Surface",
  pluralDisplayName: "Editor Surfaces",
  description: "Runtime representation of an editor surface compiled from a surface specification into WASM, tracking build provenance and deployment state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    wasmArtifactPath: str(),
    buildDigest: str(),
    compilationTimestamp: ts(),
    isDeployed: bool(),
    surfaceName: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppViewArtifact = defineObject({
  apiName: "AppViewArtifact",
  displayName: "App View Artifact",
  pluralDisplayName: "App View Artifacts",
  description: "Deployable artifact bundle for an app-view containing editor surface WASM, TypeScript shims, and Wrangler configuration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactDigest: str(),
    deploymentTarget: str(),
    wranglerConfigHash: str(),
    deployedAt: ts(),
    isLive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaSform = defineObject({
  apiName: "KotobaSform",
  displayName: "Kotoba S-form",
  pluralDisplayName: "Kotoba S-forms",
  description: "Structured S-form definition used by the Kotoba registry for editor surface type declarations and validation schemas.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sformName: str(),
    schemaDigest: str(),
    registryVersion: str(),
    isPublished: bool(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRegistryEntry = defineObject({
  apiName: "KotobaRegistryEntry",
  displayName: "Kotoba Registry Entry",
  pluralDisplayName: "Kotoba Registry Entrys",
  description: "Entry in the Kotoba registry mapping S-form identifiers to their published schema digests and validation status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryKey: str(),
    schemaDigest: str(),
    validationStatus: str(),
    registeredAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "Record tracking a schema or artifact migration step, including execution mode, digest verification, and rollback state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationName: str(),
    sourceDigest: str(),
    targetDigest: str(),
    executedAt: ts(),
    isRolledBack: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSurfaceSpecifiesSurface = defineLink({
  apiName: "surfaceSpecifiesSurface",
  one: {
    object: objAiueosSurfaceSpec,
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
      apiName: "specification",
      displayName: "specification",
      pluralDisplayName: "specification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSurfaceDeployedToArtifact = defineLink({
  apiName: "surfaceDeployedToArtifact",
  one: {
    object: objEditorSurface,
    metadata: {
      apiName: "artifacts",
      displayName: "artifacts",
      pluralDisplayName: "artifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppViewArtifact,
    metadata: {
      apiName: "surface",
      displayName: "surface",
      pluralDisplayName: "surface",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSformRegisteredInEntry = defineLink({
  apiName: "sformRegisteredInEntry",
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
      apiName: "sform",
      displayName: "sform",
      pluralDisplayName: "sform",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationTargetsSurface = defineLink({
  apiName: "migrationTargetsSurface",
  one: {
    object: objMigrationRecord,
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
      apiName: "migration",
      displayName: "migration",
      pluralDisplayName: "migration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArtifactContainsSurface = defineLink({
  apiName: "artifactContainsSurface",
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
      apiName: "artifact",
      displayName: "artifact",
      pluralDisplayName: "artifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "aiueosEditorSurfaceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "aiueosEditorSurfaceGovernedRecords",
      displayName: "aiueosEditorSurfaceGovernedRecords",
      pluralDisplayName: "aiueosEditorSurfaceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosSurfaceSpec,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "aiueosEditorSurfaceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "aiueosEditorSurfaceDomainItems",
      displayName: "aiueosEditorSurfaceDomainItems",
      pluralDisplayName: "aiueosEditorSurfaceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosSurfaceSpec,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionReviseAiueosSurfaceSpec = defineCreateObjectAction({
  objectType: objAiueosSurfaceSpec,
  apiName: "revise-aiueos-surface-spec",
  displayName: "Revise AIUEOS Surface Specification",
  description: "Apply a new revision to an AIUEOS surface specification, updating layout version, interaction bindings, and recomputing the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surfaceName: reqStr(),
    layoutVersion: reqStr(),
    interactionBindings: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompileEditorSurfaceWasm = defineCreateObjectAction({
  objectType: objEditorSurface,
  apiName: "compile-editor-surface-wasm",
  displayName: "Compile Editor Surface WASM",
  description: "Trigger WASM compilation for an editor surface from its linked surface specification, producing a new build artifact with updated digest and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    wasmArtifactPath: reqStr(),
    buildDigest: reqStr(),
    compilationTimestamp: reqTs(),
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
  description: "Deploy a compiled app-view artifact bundle to the specified deployment target, updating deployment timestamp and live status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactDigest: reqStr(),
    deploymentTarget: reqStr(),
    wranglerConfigHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishKotobaSform = defineCreateObjectAction({
  objectType: objKotobaSform,
  apiName: "publish-kotoba-sform",
  displayName: "Publish Kotoba S-form",
  description: "Publish a Kotoba S-form definition to the registry, computing the schema digest and marking the S-form as published.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sformName: reqStr(),
    schemaDigest: reqStr(),
    registryVersion: reqStr(),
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
  description: "Register a new entry in the Kotoba registry linking an S-form to its schema digest and validation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryKey: reqStr(),
    schemaDigest: reqStr(),
    validationStatus: reqStr(),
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
  description: "Execute a migration step according to the governed execution mode, verifying source and target digests and recording the execution timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationName: reqStr(),
    sourceDigest: reqStr(),
    targetDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
