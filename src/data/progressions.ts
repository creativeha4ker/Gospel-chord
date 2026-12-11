import { PROGRESSIONS_PART_1 } from './progressionsPart1';
import { PROGRESSIONS_PART_2 } from './progressionsPart2';
import { ADVANCED_JAZZ_GOSPEL_PROGRESSIONS } from './learningAndBooks';
import { GospelProgression, ProgressionCategory } from '../types/songbook';

export const PROGRESSION_CATEGORIES: ProgressionCategory[] = [
  'Ethiopian Worship',
  'Ethiopian Makossa',
  'Nigerian Praise',
  'Afro Gospel',
  'Highlife Gospel',
  'Traditional Gospel',
  'Contemporary Worship',
  'Slow Worship',
  'Choir Gospel',
  'Gospel Turnarounds',
  'Advanced Jazz Gospel Chords',
];

export const ALL_PROGRESSIONS: GospelProgression[] = [
  ...PROGRESSIONS_PART_1,
  ...PROGRESSIONS_PART_2,
  ...ADVANCED_JAZZ_GOSPEL_PROGRESSIONS,
];
