export const REPO_FULL_NAME = "cloud-itonami/app-itonami-dougaka-kodomo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-dougaka-kodomo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dougakakodomo" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDougakaKodomo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Dougaka Kodomo Preschool Song Pipeline" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the toddler educational song-video generation pipeline covering curriculum topics, song specifications, character profiles, safety gate results, rendered media artifacts, and publication" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "dougakaKodomoToRepositoryAnchor",
    "fromObject": "CurriculumTopic",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "dougakaKodomoToCanonicalParent",
    "fromObject": "CurriculumTopic",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/dougaka-kodomo-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CurriculumTopic": "entityId",
  "SongSpec": "entityId",
  "CharacterProfile": "entityId",
  "SafetyGateResult": "entityId",
  "RenderedMediaArtifact": "entityId",
  "PublicationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-character": {
    "objectType": "CharacterProfile",
    "primaryKey": "entityId"
  },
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
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
