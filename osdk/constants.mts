export const REPO_FULL_NAME = "network-awai/app-editor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-editor-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.networkawaiappeditor" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppEditor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Network AwaI App Editor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing WASM-based editor surfaces, Kotoba S-form specifications, and AI-UI editor artifacts within the Network AwaI platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/network-awai-app-editor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EditorSurface": "entityId",
  "KotobaSform": "entityId",
  "AppViewArtifact": "entityId",
  "AiueosSurfaceSpec": "entityId",
  "MigrationRecord": "entityId",
  "KotobaRegistryEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "compile-editor-surface-wasm": {
    "objectType": "EditorSurface",
    "primaryKey": "entityId"
  },
  "publish-kotoba-s-form": {
    "objectType": "KotobaSform",
    "primaryKey": "entityId"
  },
  "deploy-app-view-artifact": {
    "objectType": "AppViewArtifact",
    "primaryKey": "entityId"
  },
  "register-kotoba-registry-entry": {
    "objectType": "KotobaRegistryEntry",
    "primaryKey": "entityId"
  },
  "execute-migration-record": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  },
  "revise-aiueos-surface-spec": {
    "objectType": "AiueosSurfaceSpec",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
