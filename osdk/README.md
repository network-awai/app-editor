<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-editor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-editor-v1`
- **Display Name**: AIUEOS Editor Surface Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `aiueosEditorSurfaceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `aiueosEditorSurfaceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AiueosSurfaceSpec` (PK: `entityId`) — Declarative specification for an editor surface rendered via WASM, including layout constraints, interaction bindings, and Kotoba S-form references.
- `EditorSurface` (PK: `entityId`) — Runtime representation of an editor surface compiled from a surface specification into WASM, tracking build provenance and deployment state.
- `AppViewArtifact` (PK: `entityId`) — Deployable artifact bundle for an app-view containing editor surface WASM, TypeScript shims, and Wrangler configuration.
- `KotobaSform` (PK: `entityId`) — Structured S-form definition used by the Kotoba registry for editor surface type declarations and validation schemas.
- `KotobaRegistryEntry` (PK: `entityId`) — Entry in the Kotoba registry mapping S-form identifiers to their published schema digests and validation status.
- `MigrationRecord` (PK: `entityId`) — Record tracking a schema or artifact migration step, including execution mode, digest verification, and rollback state.
