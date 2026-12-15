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
  description: "Common governed interface for cloud-itonami/app-itonami-dougaka-kodomo under ADR-2608130100 and ADR-0093.",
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

export const objSongSpec = defineObject({
  apiName: "SongSpec",
  displayName: "Song Specification",
  pluralDisplayName: "Song Specifications",
  description: "EDN-encoded song specification containing lyrics, melody structure, storyboard, and repetition/call-and-response metadata for a single toddler edu-song.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    songTitle: str(),
    lyricsEdn: str(),
    melodyEdn: str(),
    storyboardEdn: str(),
    repetitionRatio: dbl(),
    melodyRangeSemitones: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCurriculumTopic = defineObject({
  apiName: "CurriculumTopic",
  displayName: "Curriculum Topic",
  pluralDisplayName: "Curriculum Topics",
  description: "A single educational topic from the preschool curriculum that drives song generation, such as animals, colors, or numbers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    topicName: str(),
    topicDescription: str(),
    vocabularyLevel: str(),
    relatedCharacters: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharacterProfile = defineObject({
  apiName: "CharacterProfile",
  displayName: "Character Profile",
  pluralDisplayName: "Character Profiles",
  description: "Visual and behavioral profile for a 2D cutout character used in loop animation, including sprite references and motion primitives.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    characterName: str(),
    spriteSheetPath: str(),
    loopPlanEdn: str(),
    voiceId: str(),
    isProtagonist: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyGateResult = defineObject({
  apiName: "SafetyGateResult",
  displayName: "Kids Safety Gate Result",
  pluralDisplayName: "Kids Safety Gate Results",
  description: "Deterministic safety check result for a rendered song artifact, covering COPPA compliance, vocabulary age-fit, flash frequency, loudness, and IP similarity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetArtifactId: str(),
    passed: bool(),
    loudnessDb: dbl(),
    flashFrequencyHz: dbl(),
    vocabularyAgeFit: bool(),
    coppaCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderedMediaArtifact = defineObject({
  apiName: "RenderedMediaArtifact",
  displayName: "Rendered Media Artifact",
  pluralDisplayName: "Rendered Media Artifacts",
  description: "Final rendered output of the pipeline — a video file or audio track produced from a song spec through the compose and render stages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactType: str(),
    outputPath: str(),
    durationSeconds: int(),
    resolutionWidth: int(),
    resolutionHeight: int(),
    renderStage: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationRecord = defineObject({
  apiName: "PublicationRecord",
  displayName: "Publication Record",
  pluralDisplayName: "Publication Records",
  description: "Record of a published song video to an external platform, including madeForKids flag, cadence scheduling, and Aozora distribution metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platform: str(),
    madeForKids: bool(),
    cadenceSchedule: str(),
    publishedAt: ts(),
    externalUrl: str(),
    creditAcknowledged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTopicDrivesSongSpec = defineLink({
  apiName: "topicDrivesSongSpec",
  one: {
    object: objCurriculumTopic,
    metadata: {
      apiName: "generatedSongSpecs",
      displayName: "generatedSongSpecs",
      pluralDisplayName: "generatedSongSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSongSpec,
    metadata: {
      apiName: "sourceTopic",
      displayName: "sourceTopic",
      pluralDisplayName: "sourceTopic",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSongSpecProducesArtifact = defineLink({
  apiName: "songSpecProducesArtifact",
  one: {
    object: objSongSpec,
    metadata: {
      apiName: "renderedArtifacts",
      displayName: "renderedArtifacts",
      pluralDisplayName: "renderedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderedMediaArtifact,
    metadata: {
      apiName: "sourceSongSpec",
      displayName: "sourceSongSpec",
      pluralDisplayName: "sourceSongSpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCharacterAppearsInSong = defineLink({
  apiName: "characterAppearsInSong",
  one: {
    object: objCharacterProfile,
    metadata: {
      apiName: "featuredSongs",
      displayName: "featuredSongs",
      pluralDisplayName: "featuredSongs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSongSpec,
    metadata: {
      apiName: "castCharacter",
      displayName: "castCharacter",
      pluralDisplayName: "castCharacter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArtifactEvaluatedByGate = defineLink({
  apiName: "artifactEvaluatedByGate",
  one: {
    object: objRenderedMediaArtifact,
    metadata: {
      apiName: "gateResults",
      displayName: "gateResults",
      pluralDisplayName: "gateResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyGateResult,
    metadata: {
      apiName: "evaluatedArtifact",
      displayName: "evaluatedArtifact",
      pluralDisplayName: "evaluatedArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArtifactPublishedAs = defineLink({
  apiName: "artifactPublishedAs",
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
      apiName: "publishedArtifact",
      displayName: "publishedArtifact",
      pluralDisplayName: "publishedArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionGenerateSongSpec = defineCreateObjectAction({
  objectType: objSongSpec,
  apiName: "generate-song-spec",
  displayName: "Generate Song Spec",
  description: "Invoke the song planner to produce a new song spec EDN from a curriculum topic, including lyrics, melody, and storyboard.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    songTitle: reqStr(),
    lyricsEdn: reqStr(),
    melodyEdn: reqStr(),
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
  displayName: "Run Kids Safety Gate",
  description: "Execute the deterministic safety boundary checks (loudness, flash, vocabulary, COPPA, IP similarity) against a rendered artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetArtifactId: reqStr(),
    passed: reqBool(),
    loudnessDb: reqDbl(),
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
  displayName: "Render Media Artifact",
  description: "Trigger the compose and render pipeline to produce a video or audio artifact from an approved song spec.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactType: reqStr(),
    outputPath: reqStr(),
    durationSeconds: reqInt(),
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
  description: "Publish a safety-gated rendered artifact to an external platform with madeForKids flag and cadence scheduling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platform: reqStr(),
    madeForKids: reqBool(),
    cadenceSchedule: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCharacter = defineCreateObjectAction({
  objectType: objCharacterProfile,
  apiName: "register-character",
  displayName: "Register Character",
  description: "Create or update a character profile with sprite sheet, loop animation plan, and voice synthesis binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    characterName: reqStr(),
    spriteSheetPath: reqStr(),
    loopPlanEdn: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
