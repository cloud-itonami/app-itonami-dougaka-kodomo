import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCharacter {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    characterName: {
      displayName: 'CharacterName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    isProtagonist: {
      displayName: 'IsProtagonist';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    loopPlanEdn: {
      displayName: 'LoopPlanEdn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    spriteSheetPath: {
      displayName: 'SpriteSheetPath';
      multiplicity: false;
      nullable: false;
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
    voiceId: {
      displayName: 'VoiceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Create or update a character profile with sprite sheet, loop animation plan, and voice synthesis binding.
   */
  export interface Params {
    readonly characterName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProtagonist?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly loopPlanEdn: ActionParam.PrimitiveType<'string'>;

    readonly spriteSheetPath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voiceId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a character profile with sprite sheet, loop animation plan, and voice synthesis binding.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCharacter.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCharacter.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a character profile with sprite sheet, loop animation plan, and voice synthesis binding.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} characterName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isProtagonist]
 * @param {ActionParam.PrimitiveType<"string">} loopPlanEdn
 * @param {ActionParam.PrimitiveType<"string">} spriteSheetPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [voiceId]
 */
export interface registerCharacter extends ActionDefinition<registerCharacter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCharacter';
    description: 'Create or update a character profile with sprite sheet, loop animation plan, and voice synthesis binding.';
    displayName: 'Register Character';
    modifiedEntities: {
      CharacterProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCharacter.ParamsDefinition;
    rid: 'ri.action.register-character';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-character';

    signatures: registerCharacter.Signatures;
  };
  apiName: 'registerCharacter';
  type: 'action';
  unsanitizedApiName: 'register-character';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCharacter: registerCharacter = {
  apiName: 'registerCharacter',
  type: 'action',
  unsanitizedApiName: 'register-character',
  osdkMetadata: $osdkMetadata,
};
