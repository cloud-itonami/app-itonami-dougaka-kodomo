<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-dougaka-kodomo — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-dougaka-kodomo-v1`
- **Display Name**: Dougaka Kodomo Preschool Song Pipeline
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `dougakaKodomoToRepositoryAnchor` -> `gov.RepositoryAnchor`, `dougakaKodomoToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CurriculumTopic` (PK: `entityId`) — A single preschool learning theme (e.g. animals, colors, numbers) that drives song generation.
- `SongSpec` (PK: `entityId`) — EDN-encoded song specification containing lyrics, melody structure, and storyboard for a single video.
- `CharacterProfile` (PK: `entityId`) — Animated character definition used in cutout 2D loop animation for preschool videos.
- `SafetyGateResult` (PK: `entityId`) — Deterministic kids-safety gate outcome covering COPPA, vocabulary age, flash frequency, loudness, and IP similarity checks.
- `RenderedMediaArtifact` (PK: `entityId`) — Final rendered video or audio artifact produced by the ffmpeg composition pipeline.
- `PublicationRecord` (PK: `entityId`) — Record of a published video to an external platform with madeForKids metadata and cadence scheduling.
