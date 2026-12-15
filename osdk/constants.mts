export const REPO_FULL_NAME = "cloud-itonami/app-itonami-dougaka-kodomo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-dougaka-kodomo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dougakakodomo" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDougakaKodomo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Preschool Edu-Song Pipeline" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the toddler educational song video generation pipeline covering song specs, safety gates, curriculum topics, characters, and rendered media artifacts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/dougaka-kodomo-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SongSpec": "entityId",
  "CurriculumTopic": "entityId",
  "CharacterProfile": "entityId",
  "SafetyGateResult": "entityId",
  "RenderedMediaArtifact": "entityId",
  "PublicationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "generate-song-spec": {
    "objectType": "SongSpec",
    "primaryKey": "entityId"
  },
  "run-safety-gate": {
    "objectType": "SafetyGateResult",
    "primaryKey": "entityId"
  },
  "render-media": {
    "objectType": "RenderedMediaArtifact",
    "primaryKey": "entityId"
  },
  "publish-to-platform": {
    "objectType": "PublicationRecord",
    "primaryKey": "entityId"
  },
  "register-character": {
    "objectType": "CharacterProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
