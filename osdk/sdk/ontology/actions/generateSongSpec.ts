import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateSongSpec {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lyricsEdn: {
      displayName: 'LyricsEdn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    melodyEdn: {
      displayName: 'MelodyEdn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    melodyRangeSemitones: {
      displayName: 'MelodyRangeSemitones';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    repetitionRatio: {
      displayName: 'RepetitionRatio';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    songTitle: {
      displayName: 'SongTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    storyboardEdn: {
      displayName: 'StoryboardEdn';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Invoke the song planner to produce a new song spec EDN from a curriculum topic, including lyrics, melody, and storyboard.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lyricsEdn: ActionParam.PrimitiveType<'string'>;

    readonly melodyEdn: ActionParam.PrimitiveType<'string'>;

    readonly melodyRangeSemitones?: ActionParam.PrimitiveType<'integer'> | null;

    readonly repetitionRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly songTitle: ActionParam.PrimitiveType<'string'>;

    readonly storyboardEdn?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invoke the song planner to produce a new song spec EDN from a curriculum topic, including lyrics, melody, and storyboard.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateSongSpec.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateSongSpec.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invoke the song planner to produce a new song spec EDN from a curriculum topic, including lyrics, melody, and storyboard.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} lyricsEdn
 * @param {ActionParam.PrimitiveType<"string">} melodyEdn
 * @param {ActionParam.PrimitiveType<"integer">} [melodyRangeSemitones]
 * @param {ActionParam.PrimitiveType<"double">} [repetitionRatio]
 * @param {ActionParam.PrimitiveType<"string">} songTitle
 * @param {ActionParam.PrimitiveType<"string">} [storyboardEdn]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateSongSpec extends ActionDefinition<generateSongSpec.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateSongSpec';
    description: 'Invoke the song planner to produce a new song spec EDN from a curriculum topic, including lyrics, melody, and storyboard.';
    displayName: 'Generate Song Spec';
    modifiedEntities: {
      SongSpec: {
        created: true;
        modified: false;
      };
    };
    parameters: generateSongSpec.ParamsDefinition;
    rid: 'ri.action.generate-song-spec';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-song-spec';

    signatures: generateSongSpec.Signatures;
  };
  apiName: 'generateSongSpec';
  type: 'action';
  unsanitizedApiName: 'generate-song-spec';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateSongSpec: generateSongSpec = {
  apiName: 'generateSongSpec',
  type: 'action',
  unsanitizedApiName: 'generate-song-spec',
  osdkMetadata: $osdkMetadata,
};
