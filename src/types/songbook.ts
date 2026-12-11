export type MusicStyle =
  | 'Ethiopian Gospel Worship'
  | 'Ethiopian Makossa'
  | 'Nigerian Praise'
  | 'Nigerian Afro Gospel'
  | 'African Highlife Gospel'
  | 'Contemporary Gospel';

export type SongLibraryCategory =
  | 'Hausa Gospel Songs'
  | 'English Gospel Songs'
  | 'Nigerian Gospel Songs'
  | 'Ethiopian Gospel Songs'
  | 'Yoruba Gospel Songs'
  | 'Traditional Hymns'
  | 'Contemporary Worship'
  | 'African Praise Songs';

export const SONG_LIBRARY_CATEGORIES: SongLibraryCategory[] = [
  'Hausa Gospel Songs',
  'English Gospel Songs',
  'Nigerian Gospel Songs',
  'Ethiopian Gospel Songs',
  'Yoruba Gospel Songs',
  'Traditional Hymns',
  'Contemporary Worship',
  'African Praise Songs',
];

export interface ChordSection {
  label: string;
  bars: string[];
  playbackChords: string[];
  harmonicNote: string;
}

export interface SolfaLine {
  phraseLabel: string;
  barSolfa: string;
  lyrics: string;
}

export interface SongArrangement {
  id: number;
  slug: string;
  title: string;
  artistOrTradition: string;
  attributionNote: string;
  originalKeyStatus: string;
  practiceKey: string;
  style: MusicStyle;
  libraryCategory?: SongLibraryCategory;
  bpm: number;
  timeSignature: string;
  feelNote: string;
  originalLyrics: {
    language: string;
    translationNote: string;
    verse: string[];
    preChorus: string[];
    chorus: string[];
    bridge: string[];
  };
  sections: {
    intro: ChordSection;
    verse: ChordSection;
    preChorus: ChordSection;
    chorus: ChordSection;
    bridge: ChordSection;
    instrumental: ChordSection;
    ending: ChordSection;
  };
  solfa: {
    meterGuide: string;
    leadMelody: SolfaLine[];
    satb: {
      sectionTitle: string;
      rhythmAndBars: string;
      soprano: string;
      alto: string;
      tenor: string;
      bass: string;
    };
  };
  keyboard: {
    leftHand: {
      bassNotes: string;
      octaves: string;
      walkingBass: string;
      chordInversions: string;
    };
    rightHand: {
      pianoChords: string;
      gospelVoicings: string;
      organFills: string;
      stringsAndPads: string;
      passingChords: string;
    };
  };
  band: {
    bass: {
      movement: string;
      rhythmicPattern: string;
      nnsLine: string;
    };
    guitar: {
      styleTechnique: string;
      rhythmChords: string;
      leadFills: string;
    };
    drums: {
      grooveSummary: string;
      kick: string;
      snare: string;
      hiHat: string;
      shakerAndConga: string;
      tomsAndCymbals: string;
      stepsPerBar: number;
      patternSteps: {
        kick: number[];
        snare: number[];
        hiHat: number[];
        conga: number[];
      };
    };
    choir: {
      satbBalance: string;
      chordToneAssignments: string;
      callAndResponse: string;
      choirEnding: string;
    };
  };
}

export type ProgressionCategory =
  | 'Ethiopian Worship'
  | 'Ethiopian Makossa'
  | 'Nigerian Praise'
  | 'Afro Gospel'
  | 'Highlife Gospel'
  | 'Traditional Gospel'
  | 'Contemporary Worship'
  | 'Slow Worship'
  | 'Choir Gospel'
  | 'Gospel Turnarounds'
  | 'Advanced Jazz Gospel Chords';

export interface GospelProgression {
  id: number;
  category: ProgressionCategory;
  title: string;
  nnsChart: string;
  playbackChords: string[];
  suggestedBpm: number;
  timeSignature: string;
  usageGuide: string;
}

export type LearningCategory =
  | 'Complete Music Theory Course'
  | 'Beginner Keyboard Lessons'
  | 'Intermediate Keyboard Lessons'
  | 'Advanced Gospel Keyboard'
  | 'Solfa Training'
  | 'Nashville Number System'
  | 'Gospel Chord Progressions'
  | 'Choir SATB Training'
  | 'Bass Guitar Lessons'
  | 'Gospel Guitar Lessons'
  | 'Drums and African Percussion';

export const LEARNING_CATEGORIES: LearningCategory[] = [
  'Complete Music Theory Course',
  'Beginner Keyboard Lessons',
  'Intermediate Keyboard Lessons',
  'Advanced Gospel Keyboard',
  'Solfa Training',
  'Nashville Number System',
  'Gospel Chord Progressions',
  'Choir SATB Training',
  'Bass Guitar Lessons',
  'Gospel Guitar Lessons',
  'Drums and African Percussion',
];

export type BookType =
  | 'New Gospel Songbooks'
  | 'Music Theory Books'
  | 'Chord Progression Books'
  | 'Keyboard Practice Books'
  | 'Choir Training Materials'
  | 'Hausa-English Gospel Learning Materials';

export const BOOK_TYPES: BookType[] = [
  'New Gospel Songbooks',
  'Music Theory Books',
  'Chord Progression Books',
  'Keyboard Practice Books',
  'Choir Training Materials',
  'Hausa-English Gospel Learning Materials',
];

export type ThemeId =
  | 'classic-light'
  | 'dark-studio'
  | 'gospel-green'
  | 'ethiopian-gold'
  | 'royal-purple'
  | 'ocean-blue'
  | 'amoled-black';

export type FontSizeOption = 'sm' | 'md' | 'lg' | 'xl';
export type FontFamilyOption = 'editorial' | 'modern' | 'classic';

export interface ThemePreferences {
  themeId: ThemeId;
  mode: 'light' | 'dark';
  accentColor: string;
  fontSize: FontSizeOption;
  fontFamily: FontFamilyOption;
}

export interface UserSettings extends ThemePreferences {
  ownerId: string;
  practiceKey: string;
  recentThemes: string[];
  favoriteSongIds: string[];
  recentSongIds: string[];
  recentChords: string[];
  completedLessonIds: string[];
  bookmarkedChapters: string[];
}

export interface UserPlaylist {
  id: string;
  ownerId: string;
  name: string;
  description?: string;
  songKeys: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PracticeSession {
  id: string;
  ownerId: string;
  songTitle: string;
  practiceKey: string;
  bpm: number;
  durationMinutes: number;
  notes?: string;
  createdAt?: unknown;
}

export interface CmsSongRecord {
  id: string;
  title: string;
  artistOrTradition: string;
  libraryCategory: string;
  style: string;
  practiceKey: string;
  originalKeyStatus?: string;
  bpm: number;
  timeSignature: string;
  feelNote?: string;
  attributionNote?: string;
  audioReferenceUrl?: string;
  published: boolean;
  authorUid: string;
  lyricsText?: string;
  chordSheetText?: string;
  solfaText?: string;
  bandNotesText?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CmsProgressionRecord {
  id: string;
  category: string;
  title: string;
  nnsChart: string;
  playbackChords: string[];
  suggestedBpm: number;
  timeSignature: string;
  usageGuide: string;
  published: boolean;
  authorUid: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface LearningMaterialRecord {
  id: string;
  category: LearningCategory | string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  summary: string;
  lessonContent: string;
  practiceChords: string[];
  solfaExample?: string;
  durationMinutes: number;
  published: boolean;
  authorUid?: string;
  isBuiltIn?: boolean;
}

export interface BookChapter {
  chapterNumber: number;
  title: string;
  content: string;
  chordProgression?: string;
  solfaNotes?: string;
}

export interface CustomBookRecord {
  id: string;
  bookType: BookType | string;
  title: string;
  subtitle?: string;
  authorName: string;
  chapters: BookChapter[];
  published: boolean;
  authorUid?: string;
  isBuiltIn?: boolean;
}

export interface CategoryRecord {
  id: string;
  section: 'song' | 'progression' | 'learning' | 'book';
  name: string;
  description?: string;
  published: boolean;
}

export interface UserAdminRow {
  uid: string;
  displayName: string;
  photoUrl?: string;
  role: 'member' | 'editor' | 'admin';
  email?: string;
}
