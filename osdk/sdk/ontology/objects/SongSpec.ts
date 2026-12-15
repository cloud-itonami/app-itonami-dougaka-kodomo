import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CurriculumTopic } from './CurriculumTopic.js';
import type { RenderedMediaArtifact } from './RenderedMediaArtifact.js';
import type { CharacterProfile } from './CharacterProfile.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SongSpec {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lyricsEdn'
    | 'melodyEdn'
    | 'melodyRangeSemitones'
    | 'repetitionRatio'
    | 'songTitle'
    | 'storyboardEdn'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly castCharacter: $SingleLinkAccessor<CharacterProfile>;
    readonly renderedArtifacts: RenderedMediaArtifact.ObjectSet;
    readonly sourceTopic: $SingleLinkAccessor<CurriculumTopic>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LyricsEdn'
     */
    readonly lyricsEdn: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MelodyEdn'
     */
    readonly melodyEdn: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MelodyRangeSemitones'
     */
    readonly melodyRangeSemitones: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepetitionRatio'
     */
    readonly repetitionRatio: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SongTitle'
     */
    readonly songTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StoryboardEdn'
     */
    readonly storyboardEdn: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SongSpec, SongSpec.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SongSpec.Props = keyof SongSpec.Props,
  > = $Osdk.Instance<SongSpec, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SongSpec.Props = keyof SongSpec.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SongSpec extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SongSpec';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SongSpec.ObjectSet;
    props: SongSpec.Props;
    linksType: SongSpec.Links;
    strictProps: SongSpec.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SongSpec';
    description: 'EDN-encoded song specification containing lyrics, melody structure, storyboard, and repetition/call-and-response metadata for a single toddler edu-song.';
    displayName: 'Song Specification';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      castCharacter: $ObjectMetadata.Link<CharacterProfile, false>;
      renderedArtifacts: $ObjectMetadata.Link<RenderedMediaArtifact, true>;
      sourceTopic: $ObjectMetadata.Link<CurriculumTopic, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LyricsEdn'
       */
      lyricsEdn: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MelodyEdn'
       */
      melodyEdn: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MelodyRangeSemitones'
       */
      melodyRangeSemitones: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepetitionRatio'
       */
      repetitionRatio: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SongTitle'
       */
      songTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StoryboardEdn'
       */
      storyboardEdn: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SongSpec';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SongSpec = {
  type: 'object',
  apiName: 'SongSpec',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SongSpec',
  },
} satisfies SongSpec & { internalDoNotUseMetadata: { rid: string } } as SongSpec;
