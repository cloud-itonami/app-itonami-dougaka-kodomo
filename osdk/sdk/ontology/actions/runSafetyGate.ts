import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runSafetyGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coppaCompliant: {
      displayName: 'CoppaCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    flashFrequencyHz: {
      displayName: 'FlashFrequencyHz';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    loudnessDb: {
      displayName: 'LoudnessDb';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    passed: {
      displayName: 'Passed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    targetArtifactId: {
      displayName: 'TargetArtifactId';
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
    vocabularyAgeFit: {
      displayName: 'VocabularyAgeFit';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Execute the deterministic safety boundary checks (loudness, flash, vocabulary, COPPA, IP similarity) against a rendered artifact.
   */
  export interface Params {
    readonly coppaCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flashFrequencyHz?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly loudnessDb: ActionParam.PrimitiveType<'double'>;

    readonly passed: ActionParam.PrimitiveType<'boolean'>;

    readonly targetArtifactId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vocabularyAgeFit?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute the deterministic safety boundary checks (loudness, flash, vocabulary, COPPA, IP similarity) against a rendered artifact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runSafetyGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runSafetyGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute the deterministic safety boundary checks (loudness, flash, vocabulary, COPPA, IP similarity) against a rendered artifact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [coppaCompliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [flashFrequencyHz]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} loudnessDb
 * @param {ActionParam.PrimitiveType<"boolean">} passed
 * @param {ActionParam.PrimitiveType<"string">} targetArtifactId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [vocabularyAgeFit]
 */
export interface runSafetyGate extends ActionDefinition<runSafetyGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runSafetyGate';
    description: 'Execute the deterministic safety boundary checks (loudness, flash, vocabulary, COPPA, IP similarity) against a rendered artifact.';
    displayName: 'Run Kids Safety Gate';
    modifiedEntities: {
      SafetyGateResult: {
        created: true;
        modified: false;
      };
    };
    parameters: runSafetyGate.ParamsDefinition;
    rid: 'ri.action.run-safety-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-safety-gate';

    signatures: runSafetyGate.Signatures;
  };
  apiName: 'runSafetyGate';
  type: 'action';
  unsanitizedApiName: 'run-safety-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const runSafetyGate: runSafetyGate = {
  apiName: 'runSafetyGate',
  type: 'action',
  unsanitizedApiName: 'run-safety-gate',
  osdkMetadata: $osdkMetadata,
};
