import { SONGS_PART_1 } from './songsPart1';
import { SONGS_PART_2 } from './songsPart2';
import { SONGS_PART_3 } from './songsPart3';
import { SongArrangement } from '../types/songbook';

export const SONGS: SongArrangement[] = [...SONGS_PART_1, ...SONGS_PART_2, ...SONGS_PART_3];
