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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationSeconds: {
      displayName: 'DurationSeconds';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
      nullable: false;
      type: 'double';
    };
    gateVerdict: {
      displayName: 'GateVerdict';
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
    ipSimilarityScore: {
      displayName: 'IpSimilarityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    loudnessDb: {
      displayName: 'LoudnessDb';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
    vocabularyAgeScore: {
      displayName: 'VocabularyAgeScore';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Execute the deterministic kids-safety gate (COPPA, vocabulary age, flash frequency, loudness, IP similarity) on a song spec.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flashFrequencyHz: ActionParam.PrimitiveType<'double'>;

    readonly gateVerdict: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ipSimilarityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly loudnessDb: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vocabularyAgeScore?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute the deterministic kids-safety gate (COPPA, vocabulary age, flash frequency, loudness, IP similarity) on a song spec.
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
 * Execute the deterministic kids-safety gate (COPPA, vocabulary age, flash frequency, loudness, IP similarity) on a song spec.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [durationSeconds]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} flashFrequencyHz
 * @param {ActionParam.PrimitiveType<"string">} gateVerdict
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [ipSimilarityScore]
 * @param {ActionParam.PrimitiveType<"double">} loudnessDb
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [vocabularyAgeScore]
 */
export interface runSafetyGate extends ActionDefinition<runSafetyGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runSafetyGate';
    description: 'Execute the deterministic kids-safety gate (COPPA, vocabulary age, flash frequency, loudness, IP similarity) on a song spec.';
    displayName: 'Run Safety Gate';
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
