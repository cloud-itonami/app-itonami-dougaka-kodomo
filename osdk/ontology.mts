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

export const objCurriculumTopic = defineObject({
  apiName: "CurriculumTopic",
  displayName: "Curriculum Topic",
  pluralDisplayName: "Curriculum Topics",
  description: "A single preschool learning theme (e.g. animals, colors, numbers) that drives song generation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    topicName: str(),
    ageRangeMin: int(),
    ageRangeMax: int(),
    vocabularyLevel: str(),
    isicCode: str(),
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

export const objSongSpec = defineObject({
  apiName: "SongSpec",
  displayName: "Song Specification",
  pluralDisplayName: "Song Specifications",
  description: "EDN-encoded song specification containing lyrics, melody structure, and storyboard for a single video.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    sectionCount: int(),
    repetitionRatio: dbl(),
    melodyKey: str(),
    tempoBpm: int(),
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

export const objCharacterProfile = defineObject({
  apiName: "CharacterProfile",
  displayName: "Character Profile",
  pluralDisplayName: "Character Profiles",
  description: "Animated character definition used in cutout 2D loop animation for preschool videos.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    characterName: str(),
    characterType: str(),
    loopPlan: str(),
    voiceId: str(),
    isActive: bool(),
    registeredAt: ts(),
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

export const objSafetyGateResult = defineObject({
  apiName: "SafetyGateResult",
  displayName: "Safety Gate Result",
  pluralDisplayName: "Safety Gate Results",
  description: "Deterministic kids-safety gate outcome covering COPPA, vocabulary age, flash frequency, loudness, and IP similarity checks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateVerdict: str(),
    loudnessDb: dbl(),
    flashFrequencyHz: dbl(),
    vocabularyAgeScore: int(),
    ipSimilarityScore: dbl(),
    durationSeconds: int(),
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

export const objRenderedMediaArtifact = defineObject({
  apiName: "RenderedMediaArtifact",
  displayName: "Rendered Media Artifact",
  pluralDisplayName: "Rendered Media Artifacts",
  description: "Final rendered video or audio artifact produced by the ffmpeg composition pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    mediaType: str(),
    resolutionWidth: int(),
    resolutionHeight: int(),
    durationSeconds: int(),
    renderedAt: ts(),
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

export const objPublicationRecord = defineObject({
  apiName: "PublicationRecord",
  displayName: "Publication Record",
  pluralDisplayName: "Publication Records",
  description: "Record of a published video to an external platform with madeForKids metadata and cadence scheduling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platformName: str(),
    madeForKids: bool(),
    publishedUrl: str(),
    cadenceSlot: str(),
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

export const linkTopicSongSpecs = defineLink({
  apiName: "topicSongSpecs",
  one: {
    object: objCurriculumTopic,
    metadata: {
      apiName: "songSpecs",
      displayName: "songSpecs",
      pluralDisplayName: "songSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSongSpec,
    metadata: {
      apiName: "curriculumTopic",
      displayName: "curriculumTopic",
      pluralDisplayName: "curriculumTopic",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSongSpecCharacters = defineLink({
  apiName: "songSpecCharacters",
  one: {
    object: objSongSpec,
    metadata: {
      apiName: "characters",
      displayName: "characters",
      pluralDisplayName: "characters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCharacterProfile,
    metadata: {
      apiName: "songSpec",
      displayName: "songSpec",
      pluralDisplayName: "songSpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSongSpecSafetyResults = defineLink({
  apiName: "songSpecSafetyResults",
  one: {
    object: objSongSpec,
    metadata: {
      apiName: "safetyResults",
      displayName: "safetyResults",
      pluralDisplayName: "safetyResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyGateResult,
    metadata: {
      apiName: "songSpec",
      displayName: "songSpec",
      pluralDisplayName: "songSpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyResultMediaArtifacts = defineLink({
  apiName: "safetyResultMediaArtifacts",
  one: {
    object: objSafetyGateResult,
    metadata: {
      apiName: "mediaArtifacts",
      displayName: "mediaArtifacts",
      pluralDisplayName: "mediaArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderedMediaArtifact,
    metadata: {
      apiName: "safetyResult",
      displayName: "safetyResult",
      pluralDisplayName: "safetyResult",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMediaArtifactPublications = defineLink({
  apiName: "mediaArtifactPublications",
  one: {
    object: objRenderedMediaArtifact,
    metadata: {
      apiName: "publications",
      displayName: "publications",
      pluralDisplayName: "publications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationRecord,
    metadata: {
      apiName: "mediaArtifact",
      displayName: "mediaArtifact",
      pluralDisplayName: "mediaArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "dougakaKodomoToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "dougakaKodomoGovernedRecords",
      displayName: "dougakaKodomoGovernedRecords",
      pluralDisplayName: "dougakaKodomoGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCurriculumTopic,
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
  apiName: "dougakaKodomoToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "dougakaKodomoDomainItems",
      displayName: "dougakaKodomoDomainItems",
      pluralDisplayName: "dougakaKodomoDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCurriculumTopic,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterCharacter = defineCreateObjectAction({
  objectType: objCharacterProfile,
  apiName: "register-character",
  displayName: "Register Character",
  description: "Register a new animated character profile with voice assignment and loop plan for use in song video generation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    characterName: reqStr(),
    characterType: reqStr(),
    loopPlan: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateSongSpec = defineCreateObjectAction({
  objectType: objSongSpec,
  apiName: "generate-song-spec",
  displayName: "Generate Song Spec",
  description: "Generate a song specification (lyrics, melody EDN, storyboard) from a curriculum topic using the pure-planner architecture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    sectionCount: reqInt(),
    repetitionRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunSafetyGate = defineCreateObjectAction({
  objectType: objSafetyGateResult,
  apiName: "run-safety-gate",
  displayName: "Run Safety Gate",
  description: "Execute the deterministic kids-safety gate (COPPA, vocabulary age, flash frequency, loudness, IP similarity) on a song spec.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateVerdict: reqStr(),
    loudnessDb: reqDbl(),
    flashFrequencyHz: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderMedia = defineCreateObjectAction({
  objectType: objRenderedMediaArtifact,
  apiName: "render-media",
  displayName: "Render Media",
  description: "Invoke the ffmpeg composition pipeline to produce a beat-synced loop animation video or audio artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    mediaType: reqStr(),
    resolutionWidth: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishToPlatform = defineCreateObjectAction({
  objectType: objPublicationRecord,
  apiName: "publish-to-platform",
  displayName: "Publish to Platform",
  description: "Publish a rendered media artifact to an external platform with madeForKids=true metadata and cadence scheduling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platformName: reqStr(),
    madeForKids: reqBool(),
    publishedUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
