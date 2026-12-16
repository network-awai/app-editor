export const REPO_FULL_NAME = "network-awai/app-editor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-editor-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.aiueoseditorsurface" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppEditor" as const;
export const ONTOLOGY_DISPLAY_NAME = "AIUEOS Editor Surface Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the AIUEOS editor surface pipeline covering surface specifications, WASM compilation artifacts, Kotoba S-form registry entries, migration records, and app-view deployments." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "aiueosEditorSurfaceToRepositoryAnchor",
    "fromObject": "AiueosSurfaceSpec",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "aiueosEditorSurfaceToCanonicalParent",
    "fromObject": "AiueosSurfaceSpec",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/aiueos-editor-surface-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AiueosSurfaceSpec": "entityId",
  "EditorSurface": "entityId",
  "AppViewArtifact": "entityId",
  "KotobaSform": "entityId",
  "KotobaRegistryEntry": "entityId",
  "MigrationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "revise-aiueos-surface-spec": {
    "objectType": "AiueosSurfaceSpec",
    "primaryKey": "entityId"
  },
  "compile-editor-surface-wasm": {
    "objectType": "EditorSurface",
    "primaryKey": "entityId"
  },
  "deploy-app-view-artifact": {
    "objectType": "AppViewArtifact",
    "primaryKey": "entityId"
  },
  "publish-kotoba-sform": {
    "objectType": "KotobaSform",
    "primaryKey": "entityId"
  },
  "register-kotoba-registry-entry": {
    "objectType": "KotobaRegistryEntry",
    "primaryKey": "entityId"
  },
  "execute-migration-record": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
