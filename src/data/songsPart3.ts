import { SongArrangement, SongLibraryCategory, MusicStyle } from '../types/songbook';

type SongSeed = { id:number; en:string; ha:string; style:MusicStyle; cat:SongLibraryCategory; bpm:number; meter:string };

// 100 original G-Creative practice songs. Lyrics are newly written for this songbook;
// chord charts and solfa are practice arrangements, not transcriptions of commercial recordings.
const SEEDS: SongSeed[] = [
  {
    "id": 11,
    "en": "Mercy Found Me",
    "ha": "Rahama Ta Same Ni",
    "style": "Nigerian Praise",
    "cat": "African Praise Songs",
    "bpm": 112,
    "meter": "4/4"
  },
  {
    "id": 12,
    "en": "You Lift My Head",
    "ha": "Ka Daukaka Ni",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 78,
    "meter": "4/4"
  },
  {
    "id": 13,
    "en": "We Dance Before You",
    "ha": "Muna Rawar Yabo",
    "style": "Ethiopian Makossa",
    "cat": "Hausa Gospel Songs",
    "bpm": 140,
    "meter": "4/4"
  },
  {
    "id": 14,
    "en": "Your Love Never Fails",
    "ha": "Kaunarka Ba Ta Karewa",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 84,
    "meter": "4/4"
  },
  {
    "id": 15,
    "en": "Sarkin Daukaka",
    "ha": "King of Glory",
    "style": "Nigerian Praise",
    "cat": "Hausa Gospel Songs",
    "bpm": 126,
    "meter": "4/4"
  },
  {
    "id": 16,
    "en": "Grace Like Rain",
    "ha": "Alherinka Kamar Ruwa",
    "style": "Ethiopian Gospel Worship",
    "cat": "Ethiopian Gospel Songs",
    "bpm": 72,
    "meter": "6/8"
  },
  {
    "id": 17,
    "en": "My Ebenezer",
    "ha": "Kai Ne Taimakona",
    "style": "African Highlife Gospel",
    "cat": "African Praise Songs",
    "bpm": 108,
    "meter": "4/4"
  },
  {
    "id": 18,
    "en": "Hallelujah Forever",
    "ha": "Haleluya Har Abada",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 90,
    "meter": "4/4"
  },
  {
    "id": 19,
    "en": "Ka Yi Mini Alheri",
    "ha": "You Have Been Good",
    "style": "Nigerian Afro Gospel",
    "cat": "Hausa Gospel Songs",
    "bpm": 132,
    "meter": "4/4"
  },
  {
    "id": 20,
    "en": "The Name Above All",
    "ha": "Suna Mafi Girma",
    "style": "Ethiopian Gospel Worship",
    "cat": "Ethiopian Gospel Songs",
    "bpm": 76,
    "meter": "6/8"
  },
  {
    "id": 21,
    "en": "My Heart Says Thank You",
    "ha": "Zuciyata Na Godiya",
    "style": "African Highlife Gospel",
    "cat": "African Praise Songs",
    "bpm": 104,
    "meter": "4/4"
  },
  {
    "id": 22,
    "en": "Jesus You Reign",
    "ha": "Yesu Kai Ne Sarki",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 88,
    "meter": "4/4"
  },
  {
    "id": 23,
    "en": "Mai Ceto Na",
    "ha": "My Redeemer",
    "style": "Ethiopian Gospel Worship",
    "cat": "Hausa Gospel Songs",
    "bpm": 70,
    "meter": "6/8"
  },
  {
    "id": 24,
    "en": "Victory Is Mine",
    "ha": "Nasara Tawa Ce",
    "style": "Nigerian Afro Gospel",
    "cat": "Nigerian Gospel Songs",
    "bpm": 138,
    "meter": "4/4"
  },
  {
    "id": 25,
    "en": "Holy Is Your Name",
    "ha": "Mai Tsarki Ne Sunanka",
    "style": "Ethiopian Gospel Worship",
    "cat": "Ethiopian Gospel Songs",
    "bpm": 68,
    "meter": "6/8"
  },
  {
    "id": 26,
    "en": "I Will Sing Again",
    "ha": "Zan Sake Raira Yabo",
    "style": "Nigerian Praise",
    "cat": "Hausa Gospel Songs",
    "bpm": 124,
    "meter": "4/4"
  },
  {
    "id": 27,
    "en": "Faithful Through The Years",
    "ha": "Mai Aminci Har Abada",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 82,
    "meter": "4/4"
  },
  {
    "id": 28,
    "en": "You Are My Portion",
    "ha": "Kai Ne Rabona",
    "style": "African Highlife Gospel",
    "cat": "Hausa Gospel Songs",
    "bpm": 106,
    "meter": "4/4"
  },
  {
    "id": 29,
    "en": "Shout To The King",
    "ha": "Ku Yi Ihun Sarki",
    "style": "Nigerian Afro Gospel",
    "cat": "African Praise Songs",
    "bpm": 144,
    "meter": "4/4"
  },
  {
    "id": 30,
    "en": "Peace In The Storm",
    "ha": "Salama Cikin Guguwa",
    "style": "Ethiopian Gospel Worship",
    "cat": "English Gospel Songs",
    "bpm": 74,
    "meter": "6/8"
  },
  {
    "id": 31,
    "en": "Abundant Grace 1",
    "ha": "Alheri Mai Yawa 1",
    "style": "Nigerian Praise",
    "cat": "African Praise Songs",
    "bpm": 112,
    "meter": "4/4"
  },
  {
    "id": 32,
    "en": "Open Heavens 2",
    "ha": "Sammai Sun Bude 2",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 80,
    "meter": "4/4"
  },
  {
    "id": 33,
    "en": "Living Water 3",
    "ha": "Ruwa Mai Rai 3",
    "style": "Ethiopian Makossa",
    "cat": "Hausa Gospel Songs",
    "bpm": 144,
    "meter": "4/4"
  },
  {
    "id": 34,
    "en": "Everlasting Joy 4",
    "ha": "Farinciki Madawwami 4",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 90,
    "meter": "4/4"
  },
  {
    "id": 35,
    "en": "Power In Your Word 5",
    "ha": "Ikon Kalmarka 5",
    "style": "Nigerian Praise",
    "cat": "Hausa Gospel Songs",
    "bpm": 134,
    "meter": "4/4"
  },
  {
    "id": 36,
    "en": "Light Of The World 6",
    "ha": "Hasken Duniya 6",
    "style": "Ethiopian Gospel Worship",
    "cat": "Ethiopian Gospel Songs",
    "bpm": 72,
    "meter": "6/8"
  },
  {
    "id": 37,
    "en": "My Strong Tower 7",
    "ha": "Hasumiyata Mai Karfi 7",
    "style": "African Highlife Gospel",
    "cat": "African Praise Songs",
    "bpm": 110,
    "meter": "4/4"
  },
  {
    "id": 38,
    "en": "Songs Of Freedom 8",
    "ha": "Wakokin 'Yanci 8",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 94,
    "meter": "4/4"
  },
  {
    "id": 39,
    "en": "Glory To The Lamb 9",
    "ha": "Daukaka Ga Dan Rago 9",
    "style": "Nigerian Afro Gospel",
    "cat": "Hausa Gospel Songs",
    "bpm": 138,
    "meter": "4/4"
  },
  {
    "id": 40,
    "en": "Your Promise Stands 10",
    "ha": "Alkawarinka Na Tsaye 10",
    "style": "Ethiopian Gospel Worship",
    "cat": "Ethiopian Gospel Songs",
    "bpm": 84,
    "meter": "6/8"
  },
  {
    "id": 41,
    "en": "Abundant Grace 11",
    "ha": "Alheri Mai Yawa 11",
    "style": "African Highlife Gospel",
    "cat": "African Praise Songs",
    "bpm": 104,
    "meter": "4/4"
  },
  {
    "id": 42,
    "en": "Open Heavens 12",
    "ha": "Sammai Sun Bude 12",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 90,
    "meter": "4/4"
  },
  {
    "id": 43,
    "en": "Living Water 13",
    "ha": "Ruwa Mai Rai 13",
    "style": "Ethiopian Gospel Worship",
    "cat": "Hausa Gospel Songs",
    "bpm": 74,
    "meter": "6/8"
  },
  {
    "id": 44,
    "en": "Everlasting Joy 14",
    "ha": "Farinciki Madawwami 14",
    "style": "Nigerian Afro Gospel",
    "cat": "Nigerian Gospel Songs",
    "bpm": 144,
    "meter": "4/4"
  },
  {
    "id": 45,
    "en": "Power In Your Word 15",
    "ha": "Ikon Kalmarka 15",
    "style": "Ethiopian Gospel Worship",
    "cat": "Ethiopian Gospel Songs",
    "bpm": 76,
    "meter": "6/8"
  },
  {
    "id": 46,
    "en": "Light Of The World 16",
    "ha": "Hasken Duniya 16",
    "style": "Nigerian Praise",
    "cat": "Hausa Gospel Songs",
    "bpm": 124,
    "meter": "4/4"
  },
  {
    "id": 47,
    "en": "My Strong Tower 17",
    "ha": "Hasumiyata Mai Karfi 17",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 84,
    "meter": "4/4"
  },
  {
    "id": 48,
    "en": "Songs Of Freedom 18",
    "ha": "Wakokin 'Yanci 18",
    "style": "African Highlife Gospel",
    "cat": "Hausa Gospel Songs",
    "bpm": 110,
    "meter": "4/4"
  },
  {
    "id": 49,
    "en": "Glory To The Lamb 19",
    "ha": "Daukaka Ga Dan Rago 19",
    "style": "Nigerian Afro Gospel",
    "cat": "African Praise Songs",
    "bpm": 150,
    "meter": "4/4"
  },
  {
    "id": 50,
    "en": "Your Promise Stands 20",
    "ha": "Alkawarinka Na Tsaye 20",
    "style": "Ethiopian Gospel Worship",
    "cat": "English Gospel Songs",
    "bpm": 82,
    "meter": "6/8"
  },
  {
    "id": 51,
    "en": "Abundant Grace 21",
    "ha": "Alheri Mai Yawa 21",
    "style": "Nigerian Praise",
    "cat": "African Praise Songs",
    "bpm": 112,
    "meter": "4/4"
  },
  {
    "id": 52,
    "en": "Open Heavens 22",
    "ha": "Sammai Sun Bude 22",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 80,
    "meter": "4/4"
  },
  {
    "id": 53,
    "en": "Living Water 23",
    "ha": "Ruwa Mai Rai 23",
    "style": "Ethiopian Makossa",
    "cat": "Hausa Gospel Songs",
    "bpm": 144,
    "meter": "4/4"
  },
  {
    "id": 54,
    "en": "Everlasting Joy 24",
    "ha": "Farinciki Madawwami 24",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 90,
    "meter": "4/4"
  },
  {
    "id": 55,
    "en": "Power In Your Word 25",
    "ha": "Ikon Kalmarka 25",
    "style": "Nigerian Praise",
    "cat": "Hausa Gospel Songs",
    "bpm": 134,
    "meter": "4/4"
  },
  {
    "id": 56,
    "en": "Light Of The World 26",
    "ha": "Hasken Duniya 26",
    "style": "Ethiopian Gospel Worship",
    "cat": "Ethiopian Gospel Songs",
    "bpm": 72,
    "meter": "6/8"
  },
  {
    "id": 57,
    "en": "My Strong Tower 27",
    "ha": "Hasumiyata Mai Karfi 27",
    "style": "African Highlife Gospel",
    "cat": "African Praise Songs",
    "bpm": 110,
    "meter": "4/4"
  },
  {
    "id": 58,
    "en": "Songs Of Freedom 28",
    "ha": "Wakokin 'Yanci 28",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 94,
    "meter": "4/4"
  },
  {
    "id": 59,
    "en": "Glory To The Lamb 29",
    "ha": "Daukaka Ga Dan Rago 29",
    "style": "Nigerian Afro Gospel",
    "cat": "Hausa Gospel Songs",
    "bpm": 138,
    "meter": "4/4"
  },
  {
    "id": 60,
    "en": "Your Promise Stands 30",
    "ha": "Alkawarinka Na Tsaye 30",
    "style": "Ethiopian Gospel Worship",
    "cat": "Ethiopian Gospel Songs",
    "bpm": 84,
    "meter": "6/8"
  },
  {
    "id": 61,
    "en": "Abundant Grace 31",
    "ha": "Alheri Mai Yawa 31",
    "style": "African Highlife Gospel",
    "cat": "African Praise Songs",
    "bpm": 104,
    "meter": "4/4"
  },
  {
    "id": 62,
    "en": "Open Heavens 32",
    "ha": "Sammai Sun Bude 32",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 90,
    "meter": "4/4"
  },
  {
    "id": 63,
    "en": "Living Water 33",
    "ha": "Ruwa Mai Rai 33",
    "style": "Ethiopian Gospel Worship",
    "cat": "Hausa Gospel Songs",
    "bpm": 74,
    "meter": "6/8"
  },
  {
    "id": 64,
    "en": "Everlasting Joy 34",
    "ha": "Farinciki Madawwami 34",
    "style": "Nigerian Afro Gospel",
    "cat": "Nigerian Gospel Songs",
    "bpm": 144,
    "meter": "4/4"
  },
  {
    "id": 65,
    "en": "Power In Your Word 35",
    "ha": "Ikon Kalmarka 35",
    "style": "Ethiopian Gospel Worship",
    "cat": "Ethiopian Gospel Songs",
    "bpm": 76,
    "meter": "6/8"
  },
  {
    "id": 66,
    "en": "Light Of The World 36",
    "ha": "Hasken Duniya 36",
    "style": "Nigerian Praise",
    "cat": "Hausa Gospel Songs",
    "bpm": 124,
    "meter": "4/4"
  },
  {
    "id": 67,
    "en": "My Strong Tower 37",
    "ha": "Hasumiyata Mai Karfi 37",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 84,
    "meter": "4/4"
  },
  {
    "id": 68,
    "en": "Songs Of Freedom 38",
    "ha": "Wakokin 'Yanci 38",
    "style": "African Highlife Gospel",
    "cat": "Hausa Gospel Songs",
    "bpm": 110,
    "meter": "4/4"
  },
  {
    "id": 69,
    "en": "Glory To The Lamb 39",
    "ha": "Daukaka Ga Dan Rago 39",
    "style": "Nigerian Afro Gospel",
    "cat": "African Praise Songs",
    "bpm": 150,
    "meter": "4/4"
  },
  {
    "id": 70,
    "en": "Your Promise Stands 40",
    "ha": "Alkawarinka Na Tsaye 40",
    "style": "Ethiopian Gospel Worship",
    "cat": "English Gospel Songs",
    "bpm": 82,
    "meter": "6/8"
  },
  {
    "id": 71,
    "en": "Abundant Grace 41",
    "ha": "Alheri Mai Yawa 41",
    "style": "Nigerian Praise",
    "cat": "African Praise Songs",
    "bpm": 112,
    "meter": "4/4"
  },
  {
    "id": 72,
    "en": "Open Heavens 42",
    "ha": "Sammai Sun Bude 42",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 80,
    "meter": "4/4"
  },
  {
    "id": 73,
    "en": "Living Water 43",
    "ha": "Ruwa Mai Rai 43",
    "style": "Ethiopian Makossa",
    "cat": "Hausa Gospel Songs",
    "bpm": 144,
    "meter": "4/4"
  },
  {
    "id": 74,
    "en": "Everlasting Joy 44",
    "ha": "Farinciki Madawwami 44",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 90,
    "meter": "4/4"
  },
  {
    "id": 75,
    "en": "Power In Your Word 45",
    "ha": "Ikon Kalmarka 45",
    "style": "Nigerian Praise",
    "cat": "Hausa Gospel Songs",
    "bpm": 134,
    "meter": "4/4"
  },
  {
    "id": 76,
    "en": "Light Of The World 46",
    "ha": "Hasken Duniya 46",
    "style": "Ethiopian Gospel Worship",
    "cat": "Ethiopian Gospel Songs",
    "bpm": 72,
    "meter": "6/8"
  },
  {
    "id": 77,
    "en": "My Strong Tower 47",
    "ha": "Hasumiyata Mai Karfi 47",
    "style": "African Highlife Gospel",
    "cat": "African Praise Songs",
    "bpm": 110,
    "meter": "4/4"
  },
  {
    "id": 78,
    "en": "Songs Of Freedom 48",
    "ha": "Wakokin 'Yanci 48",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 94,
    "meter": "4/4"
  },
  {
    "id": 79,
    "en": "Glory To The Lamb 49",
    "ha": "Daukaka Ga Dan Rago 49",
    "style": "Nigerian Afro Gospel",
    "cat": "Hausa Gospel Songs",
    "bpm": 138,
    "meter": "4/4"
  },
  {
    "id": 80,
    "en": "Your Promise Stands 50",
    "ha": "Alkawarinka Na Tsaye 50",
    "style": "Ethiopian Gospel Worship",
    "cat": "Ethiopian Gospel Songs",
    "bpm": 84,
    "meter": "6/8"
  },
  {
    "id": 81,
    "en": "Abundant Grace 51",
    "ha": "Alheri Mai Yawa 51",
    "style": "African Highlife Gospel",
    "cat": "African Praise Songs",
    "bpm": 104,
    "meter": "4/4"
  },
  {
    "id": 82,
    "en": "Open Heavens 52",
    "ha": "Sammai Sun Bude 52",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 90,
    "meter": "4/4"
  },
  {
    "id": 83,
    "en": "Living Water 53",
    "ha": "Ruwa Mai Rai 53",
    "style": "Ethiopian Gospel Worship",
    "cat": "Hausa Gospel Songs",
    "bpm": 74,
    "meter": "6/8"
  },
  {
    "id": 84,
    "en": "Everlasting Joy 54",
    "ha": "Farinciki Madawwami 54",
    "style": "Nigerian Afro Gospel",
    "cat": "Nigerian Gospel Songs",
    "bpm": 144,
    "meter": "4/4"
  },
  {
    "id": 85,
    "en": "Power In Your Word 55",
    "ha": "Ikon Kalmarka 55",
    "style": "Ethiopian Gospel Worship",
    "cat": "Ethiopian Gospel Songs",
    "bpm": 76,
    "meter": "6/8"
  },
  {
    "id": 86,
    "en": "Light Of The World 56",
    "ha": "Hasken Duniya 56",
    "style": "Nigerian Praise",
    "cat": "Hausa Gospel Songs",
    "bpm": 124,
    "meter": "4/4"
  },
  {
    "id": 87,
    "en": "My Strong Tower 57",
    "ha": "Hasumiyata Mai Karfi 57",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 84,
    "meter": "4/4"
  },
  {
    "id": 88,
    "en": "Songs Of Freedom 58",
    "ha": "Wakokin 'Yanci 58",
    "style": "African Highlife Gospel",
    "cat": "Hausa Gospel Songs",
    "bpm": 110,
    "meter": "4/4"
  },
  {
    "id": 89,
    "en": "Glory To The Lamb 59",
    "ha": "Daukaka Ga Dan Rago 59",
    "style": "Nigerian Afro Gospel",
    "cat": "African Praise Songs",
    "bpm": 150,
    "meter": "4/4"
  },
  {
    "id": 90,
    "en": "Your Promise Stands 60",
    "ha": "Alkawarinka Na Tsaye 60",
    "style": "Ethiopian Gospel Worship",
    "cat": "English Gospel Songs",
    "bpm": 82,
    "meter": "6/8"
  },
  {
    "id": 91,
    "en": "Abundant Grace 61",
    "ha": "Alheri Mai Yawa 61",
    "style": "Nigerian Praise",
    "cat": "African Praise Songs",
    "bpm": 112,
    "meter": "4/4"
  },
  {
    "id": 92,
    "en": "Open Heavens 62",
    "ha": "Sammai Sun Bude 62",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 80,
    "meter": "4/4"
  },
  {
    "id": 93,
    "en": "Living Water 63",
    "ha": "Ruwa Mai Rai 63",
    "style": "Ethiopian Makossa",
    "cat": "Hausa Gospel Songs",
    "bpm": 144,
    "meter": "4/4"
  },
  {
    "id": 94,
    "en": "Everlasting Joy 64",
    "ha": "Farinciki Madawwami 64",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 90,
    "meter": "4/4"
  },
  {
    "id": 95,
    "en": "Power In Your Word 65",
    "ha": "Ikon Kalmarka 65",
    "style": "Nigerian Praise",
    "cat": "Hausa Gospel Songs",
    "bpm": 134,
    "meter": "4/4"
  },
  {
    "id": 96,
    "en": "Light Of The World 66",
    "ha": "Hasken Duniya 66",
    "style": "Ethiopian Gospel Worship",
    "cat": "Ethiopian Gospel Songs",
    "bpm": 72,
    "meter": "6/8"
  },
  {
    "id": 97,
    "en": "My Strong Tower 67",
    "ha": "Hasumiyata Mai Karfi 67",
    "style": "African Highlife Gospel",
    "cat": "African Praise Songs",
    "bpm": 110,
    "meter": "4/4"
  },
  {
    "id": 98,
    "en": "Songs Of Freedom 68",
    "ha": "Wakokin 'Yanci 68",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 94,
    "meter": "4/4"
  },
  {
    "id": 99,
    "en": "Glory To The Lamb 69",
    "ha": "Daukaka Ga Dan Rago 69",
    "style": "Nigerian Afro Gospel",
    "cat": "Hausa Gospel Songs",
    "bpm": 138,
    "meter": "4/4"
  },
  {
    "id": 100,
    "en": "Your Promise Stands 70",
    "ha": "Alkawarinka Na Tsaye 70",
    "style": "Ethiopian Gospel Worship",
    "cat": "Ethiopian Gospel Songs",
    "bpm": 84,
    "meter": "6/8"
  },
  {
    "id": 101,
    "en": "Abundant Grace 71",
    "ha": "Alheri Mai Yawa 71",
    "style": "African Highlife Gospel",
    "cat": "African Praise Songs",
    "bpm": 104,
    "meter": "4/4"
  },
  {
    "id": 102,
    "en": "Open Heavens 72",
    "ha": "Sammai Sun Bude 72",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 90,
    "meter": "4/4"
  },
  {
    "id": 103,
    "en": "Living Water 73",
    "ha": "Ruwa Mai Rai 73",
    "style": "Ethiopian Gospel Worship",
    "cat": "Hausa Gospel Songs",
    "bpm": 74,
    "meter": "6/8"
  },
  {
    "id": 104,
    "en": "Everlasting Joy 74",
    "ha": "Farinciki Madawwami 74",
    "style": "Nigerian Afro Gospel",
    "cat": "Nigerian Gospel Songs",
    "bpm": 144,
    "meter": "4/4"
  },
  {
    "id": 105,
    "en": "Power In Your Word 75",
    "ha": "Ikon Kalmarka 75",
    "style": "Ethiopian Gospel Worship",
    "cat": "Ethiopian Gospel Songs",
    "bpm": 76,
    "meter": "6/8"
  },
  {
    "id": 106,
    "en": "Light Of The World 76",
    "ha": "Hasken Duniya 76",
    "style": "Nigerian Praise",
    "cat": "Hausa Gospel Songs",
    "bpm": 124,
    "meter": "4/4"
  },
  {
    "id": 107,
    "en": "My Strong Tower 77",
    "ha": "Hasumiyata Mai Karfi 77",
    "style": "Contemporary Gospel",
    "cat": "English Gospel Songs",
    "bpm": 84,
    "meter": "4/4"
  },
  {
    "id": 108,
    "en": "Songs Of Freedom 78",
    "ha": "Wakokin 'Yanci 78",
    "style": "African Highlife Gospel",
    "cat": "Hausa Gospel Songs",
    "bpm": 110,
    "meter": "4/4"
  },
  {
    "id": 109,
    "en": "Glory To The Lamb 79",
    "ha": "Daukaka Ga Dan Rago 79",
    "style": "Nigerian Afro Gospel",
    "cat": "African Praise Songs",
    "bpm": 150,
    "meter": "4/4"
  },
  {
    "id": 110,
    "en": "Your Promise Stands 80",
    "ha": "Alkawarinka Na Tsaye 80",
    "style": "Ethiopian Gospel Worship",
    "cat": "English Gospel Songs",
    "bpm": 82,
    "meter": "6/8"
  }
];

const CHORDS = ['1add9','4maj7','2m7','5sus4','6m7','3m7','4','5'];
const progressionSets = [
  ['1add9','4maj7','2m7','5sus4','1add9','6m7','4','5'],
  ['6m7','4maj7','1add9','5sus4','2m7','5','1add9','1add9'],
  ['1','5/7','6m7','3m7','4maj7','1/3','2m7','5'],
  ['1add9','4','1/3','6m7','2m7','5sus4','5','1'],
  ['4maj7','1/3','2m7','5','1add9','6m7','4','5sus4']
];
const solfa = [
  "| d . m : s . - | l . s : m . - |",
  "| r . m : f . - | s . l : s . - |",
  "| d' . t : l . s | m . r : d . - |",
  "| f . l : d' . - | t . l : s . - ||"
];


type SpecialSong = { title:string; ha:string; progression:string[]; preProgression?:string[]; bridgeProgression?:string[]; verse:string[]; pre:string[]; chorus:string[]; bridge:string[]; solfa:string[] };
const SPECIAL_SONGS: Record<number, SpecialSong> = {
  31:{title:'Your Mercy Found Me',ha:'RahamarKa Ta Same Ni',progression:['1','5/7','6m7','4','1/3','2m7','5sus4','5'],verse:['I wandered far, yet You called my name','You turned my night into morning flame','Na yi nisa, amma Ka neme ni','Your mercy brought my heart to peace'],pre:['When my strength was almost gone','Your faithful love kept leading on'],chorus:['Your mercy found me, I am not alone','RahamarKa ta dawo da ni gida','I will sing Your praise before Your throne',' Yesu, Kai ne hasken raina'],bridge:['From the valley to the mountain high','Zan bi Ka Yesu, har abada','Your grace will be my song forevermore','You are the One that I adore'],solfa:["| d . r : m . s | l . s : m . r |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| d . m : f . m | r . d : d . - ||"]},
  32:{title:'Heaven Open Over Us',ha:'Sammai Sun Bude A Kanmu',progression:['4maj7','5','3m7','6m7','2m7','5sus4','1','1'],verse:['At Your word the doors of hope swing wide','Your living river flows like morning tide','Ka bude sama, Ka zubo albarka','Your presence is the joy within our hearts'],pre:['We lift our eyes, we lift our hands','Your kingdom comes across this land'],chorus:['Heaven open over us today','Sammai sun bude, Ka saukar da rahama','Let every nation hear us say','Jesus, You reign forever'],bridge:['Rain down Your peace on every home','Ka cika mu da RuhunKa Mai Tsarki','Let every heart become Your own','We are Your people, Lord'],solfa:["| m . f : s . l | s . m : r . d |","| r . m : f . s | l . s : - . - |","| d' . d' : t . l | s . l : d' . - |","| f . m : r . d | r . m : d . - ||"]},
  33:{title:'River of Living Praise',ha:'Kogin Yabon Rai',progression:['6m7','4','1/3','5','6m7','2m7','5','1'],verse:['Like a river, Your love is flowing','In the dry places new life is growing','Kamar kogi, alherinKa na gudana','You make the barren places blossom'],pre:['Let the thirsty come and drink','At Your promise we will sing'],chorus:['River of living praise, flow in me','Kogin yabo, ka cika zuciyata','Jesus, Your life has set me free','I will praise You eternally'],bridge:['Flow through my home, flow through this land','Ka warkar da mu da ikonKa','We are alive in Your mighty hand','Your living water never ends'],solfa:["| l . d' : t . l | s . m : r . d |","| d . r : m . s | l . s : - . - |","| m . s : l . d' | t . l : s . m |","| f . m : r . d | l, . d : d . - ||"]},
  34:{title:'Joy Has a New Name',ha:'Farinciki Ya Samu Suna',progression:['1add9','3m7','4maj7','1/3','2m7','5','1','6m7'],verse:['You turned my mourning into dancing','You filled my days with songs of gladness','Ka sauya makoki zuwa rawa','Your joy has made my spirit stronger'],pre:['No more chains can hold me down','Your joy is rising all around'],chorus:['Joy has a new name, Jesus','Farinciki na yana cikin Yesu','Every breath will praise Your goodness','You have made my heart rejoice'],bridge:['I will dance before Your throne','Zan yi rawa saboda alherinKa','All my praise is Yours alone','My joy is found in You'],solfa:["| d . m : s . m | f . l : s . d' |","| r . m : f . s | l . s : m . - |","| d' . t : l . s | m . f : s . - |","| l . s : f . m | r . d : d . - ||"]},
  35:{title:'Your Word Is My Strength',ha:'Kalmarka Ita Ce Karfina',progression:['1','4/1','1/3','6m7','2m7','5','1','5'],verse:['When storms arise, Your word will guide me','A lamp of truth will walk beside me','Idan hadari ya taso, Kalmarka jagora ce','Your promise gives me strength to stand'],pre:['I will not fear, I will believe','Your word is life that I receive'],chorus:['Your word is my strength, my song','Kalmarka ce karfina kullum','You hold me steady all day long','In Your truth I will stand strong'],bridge:['Speak again, let faith arise','Ka bude idona in gane gaskiya','Your living word will never die','I trust Your voice above the storm'],solfa:["| d . d : r . m | s . m : r . d |","| f . f : m . r | d . r : m . - |","| s . l : s . m | f . m : r . d |","| d' . l : s . f | m . r : d . - ||"]},
  36:{title:'Light Along My Path',ha:'Hasken Hanyata',progression:['1','4maj7','2m7','5sus4','6m7','4','1/3','5'],verse:['Your light is shining where I go','You guide my steps through rain and snow','HaskenKa ne ke haskaka hanyata','Your hand will never let me go'],pre:['I will follow where You lead','You are everything I need'],chorus:['Light along my path, shine on','HaskenKa Yesu, jagora ta','Till the night and fear are gone','I will walk with You, my Lord'],bridge:['Lead me by Your holy word','Ka shiryar da ni cikin gaskiya','Let Your quiet voice be heard','I will trust You every day'],solfa:["| d . r : m . f | s . l : s . m |","| r . m : f . s | l . s : - . - |","| d' . t : l . s | f . m : r . d |","| s . f : m . r | d . r : d . - ||"]},
  37:{title:'My Refuge and Defender',ha:'Mafakata Mai Kare Ni',progression:['4','1/3','2m7','5','1','5/7','6m7','4'],verse:['When trouble comes, I will not run','You are my shelter, mighty One','A lokacin tsoro, Kai ne mafakata','Under Your wings I am secure'],pre:['You go before me in the fight','Your presence is my shield and light'],chorus:['My refuge and defender, Lord','Mafakata, Mai cetona','I rest beneath Your faithful word','You are my strength forevermore'],bridge:['No weapon can undo Your plan','Ka tsare ni da ikonKa','I stand secure within Your hand','My life is safe in You'],solfa:["| f . m : r . d | s, . d : m . r |","| d . r : m . f | s . m : - . - |","| s . s : l . d' | t . l : s . m |","| f . m : r . d | r . d : d . - ||"]},
  38:{title:'Songs of Freedom',ha:'Wakokin Yanci',progression:['6m7','2m7','5','1','4','1/3','2m7','5'],verse:['You broke the fear that held me bound','A brand new song is now my sound','Ka karya kangin da ya daure ni','In Christ my freedom I have found'],pre:['The old has gone, the new has come','Your victory has made me strong'],chorus:['We sing the songs of freedom now','Muna raira wakokin yanci','Jesus has shown us when and how','To live in grace and liberty'],bridge:['Chains are falling, hope is rising','Yabo zai cika ko ina','Every nation, join the singing','Christ has won the victory'],solfa:["| l . s : m . r | d . r : m . - |","| f . m : r . d | r . m : s . - |","| d' . d' : t . l | s . f : m . r |","| l . s : f . m | r . d : d . - ||"]},
  39:{title:'Glory to the Lamb',ha:'Daukaka Ga Dan Rago',progression:['1','5/7','6m7','4','2m7','5','1','1'],verse:['Worthy is the Lamb who gave His life','You brought us peace and ended strife','Dan Rago Mai Tsarki, mun gode','Your precious blood has made us whole'],pre:['All creation lifts its voice','In Your salvation we rejoice'],chorus:['Glory to the Lamb upon the throne','Daukaka ga Dan Rago har abada','Every tribe and tongue will make You known','Jesus, You alone are holy'],bridge:['Holy, holy, we adore You','Mai Tsarki, muna sujada','Power and honor belong to You','Forever reign, our risen King'],solfa:["| d . m : s . l | d' . t : l . s |","| f . m : r . d | r . m : s . - |","| s . l : d' . d' | t . l : s . m |","| f . m : r . d | l, . d : d . - ||"]},
  40:{title:'Your Promise Will Stand',ha:'Alkawarinka Zai Tabbata',progression:['4maj7','1/3','2m7','5','6m7','4','5sus4','1'],verse:['Seasons change but You remain','Your faithful promise still sustains','Lokaci yana wucewa, Kai ba Ka canza ba','Your word is sure through joy and pain'],pre:['I will wait and I will trust','Your every promise is enough'],chorus:['Your promise will stand forever','Alkawarinka ba zai fadi ba','You are faithful, now and ever','My hope is anchored in Your word'],bridge:['Even when I cannot see','Zan dogara da Kalmarka','You are working faithfully','Your promise is my victory'],solfa:["| f . m : r . d | r . m : s . - |","| l . s : f . m | r . d : - . - |","| d' . t : l . s | m . f : s . - |","| f . m : r . d | r . d : d . - ||"]},

  41:{title:'Your Presence Is My Home',ha:'Kasancewarka Ce Gidana',progression:['1','3m7','4maj7','5','6m7','2m7','5sus4','1'],preProgression:['4maj7','5','3m7','6m7','2m7','5sus4','5','5'],bridgeProgression:['6m7','4','1/3','5','2m7','4','5sus4','5'],verse:['In every place, Your presence welcomes me','Your quiet voice restores my soul to peace','Ko ina nake, Kana tare da ni','A cikinKa ne zuciyata ke hutawa'],pre:['Draw me nearer, Lord, today','Teach my heart to walk Your way'],chorus:['Your presence is my home, my shelter','Kasancewarka ce mafakata','Closer to You is where I belong','Jesus, You are my song'],bridge:['No other place can satisfy','Babu kamarKa, Mai cetona','Your love will be my endless song','I will remain close to You'],solfa:["| d . m : s . m | f . m : r . d |","| r . m : f . s | l . s : m . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | r . d : d . - ||"]},
  42:{title:'You Turned My Tears to Testimony',ha:'Ka Mayar Da Hawaye Shaida',progression:['6m7','4','1','5/7','6m7','2m7','5','1'],preProgression:['2m7','3m7','4','5','2m7','5sus4','5','5'],bridgeProgression:['4','1/3','6m7','5','4','2m7','5sus4','1'],verse:['The nights were long, but You stayed near','You held my heart and quieted fear','Daren wahala bai raba mu ba','Ka juya kukana zuwa murna'],pre:['I will remember what You have done','Your faithfulness has overcome'],chorus:['You turned my tears to testimony','Ka mayar da hawaye na shaida','Now every breath will tell Your story','Your goodness lives inside of me'],bridge:['I will tell it in the morning','Zan bada shaida ga duniya','Your mighty hand has lifted me','All glory belongs to You'],solfa:["| l . s : m . r | d . r : m . - |","| f . m : r . d | r . m : s . - |","| d' . d' : t . l | s . m : r . d |","| f . m : r . d | l, . d : d . - ||"]},
  43:{title:'Breathe on This Dry Land',ha:'Ka Hura A Wannan Kasa',progression:['1','5/7','6m7','4','1/3','2m7','5','1'],preProgression:['4','5','3m7','6m7','2m7','5','1','5'],bridgeProgression:['6m7','5/7','1','4','2m7','1/3','5sus4','5'],verse:['Where hope has faded, let Your Spirit move','Bring streams of life and make all things new','Inda bege ya bushe, Ka hura rai','Ka sabunta mu da ikon RuhunKa'],pre:['We are waiting, hearts awake','Let Your living waters break'],chorus:['Breathe on this dry land, Lord','Ka hura, Ka kawo sabon rai','Let every sleeping heart be restored','Your Spirit makes a way'],bridge:['From north to south let mercy flow','Daga Gombe har ko ina, Ka haskaka','Revive our homes and heal our land','We are held within Your hand'],solfa:["| d . r : m . s | l . s : m . r |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| d' . l : s . f | m . r : d . - ||"]},
  44:{title:'My Hallelujah Has a Rhythm',ha:'Haleluyata Tana Da Sauti',progression:['1','4','1/3','6m7','2m7','5','1','5'],preProgression:['4','5','3m7','6m7','2m7','5sus4','5','5'],bridgeProgression:['1','5/7','6m7','4','2m7','5','1','1'],verse:['Give me a reason and I will praise','You have been faithful through all my days','Ka ba ni dalili, zan yabe Ka','AlherinKa ya fi abin da zan fada'],pre:['Let the drums announce Your fame','Every nation praise Your name'],chorus:['My hallelujah has a rhythm','Haleluyata tana da sauti','My feet will dance because You are risen','Jesus, You are worthy'],bridge:['Clap your hands and lift your voice','Ku tafa, ku raira yabo','All of creation can rejoice','The King of glory reigns'],solfa:["| d . m : s . s | l . s : m . r |","| f . m : r . d | r . m : s . - |","| d' . d' : t . l | s . l : d' . - |","| f . m : r . d | r . d : d . - ||"]},
  45:{title:'The Cross Has Spoken Peace',ha:'Gicciye Ya Kawo Salama',progression:['1','4maj7','6m7','5','1/3','4','2m7','5'],preProgression:['6m7','4','1/3','5','2m7','4','5sus4','5'],bridgeProgression:['4maj7','1/3','2m7','5','6m7','4','5','1'],verse:['At Calvary, Your love was poured','The debt was paid, my heart restored','A kan giciye Ka nuna kauna','Ka bani salama da sabon rai'],pre:['I have no fear, my past is gone','Your grace has made me strong'],chorus:['The cross has spoken peace over me','Gicciye ya bani salama','By Your great love I have been set free','Jesus, my hope is in You'],bridge:['Mercy triumphs, shame is broken','An gafarta mini zunubaina','Your resurrection is my song','I am Yours forevermore'],solfa:["| d . r : m . s | l . s : m . r |","| l . s : f . m | r . d : r . - |","| d' . t : l . s | m . f : s . - |","| f . m : r . d | l, . d : d . - ||"]},
  46:{title:'We Will Not Be Silent',ha:'Ba Za Mu Yi Shiru Ba',progression:['4','5','1','6m7','4','1/3','2m7','5'],preProgression:['1','5/7','6m7','4','2m7','5','1','5'],bridgeProgression:['6m7','4','1','5','4','1/3','2m7','5'],verse:['You put a new song inside our mouths','Your mighty works will be declared aloud','Ka sa sabuwar waka a bakinmu','Za mu bada labarin ikonKa'],pre:['From every village, every town','We lift the name that saves us now'],chorus:['We will not be silent, we will sing','Ba za mu yi shiru ba, Yesu','All of our praise belongs to the King','Your love has made our hearts rejoice'],bridge:['Let the young and old proclaim','Kowa ya yabi sunan Yesu','There is power in Your name','Forever You will reign'],solfa:["| f . m : r . d | s, . d : m . r |","| d . r : m . s | l . s : m . - |","| s . l : d' . d' | t . l : s . m |","| f . m : r . d | r . d : d . - ||"]},
  47:{title:'Keeper of My Tomorrow',ha:'Mai Kula Da Gobe Ta',progression:['1','2m7','4','5','6m7','4','1/3','5'],preProgression:['4','1/3','2m7','5','4','5','1','5'],bridgeProgression:['6m7','2m7','4','1','4','1/3','5sus4','5'],verse:['I cannot see the road ahead of me','But every step is known to You','Ban san abin da gobe za ta zo ba','Amma Ka riga Ka san hanyata'],pre:['I place my plans into Your hands','My future rests in Your command'],chorus:['Keeper of my tomorrow, lead me','Mai kula da gobena, Ka shiryar da ni','When I am weak, Your strength will keep me','I will trust You faithfully'],bridge:['Yesterday, today, my life is Yours','Ka rike ni, kada in kauce','Open the right and close the wrong doors','Your wisdom is enough for me'],solfa:["| d . r : m . f | s . l : s . m |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| d' . l : s . f | m . r : d . - ||"]},
  48:{title:'A New Song in the Morning',ha:'Sabuwar Waka Da Safe',progression:['6m7','4','1','5','4','1/3','2m7','5'],preProgression:['2m7','4','1/3','5','2m7','5sus4','5','5'],bridgeProgression:['1','5/7','6m7','4','1/3','2m7','5','1'],verse:['The sun may rise on roads unknown','But I am never on my own','Ko sabuwar rana ta waye','Kaunarka tana tare da ni'],pre:['Your mercy meets me every day','Your word will never fade away'],chorus:['A new song in the morning I will sing','Sabuwar waka zan raira da safe','For You are Lord and everlasting King','Your love has made my spirit brave'],bridge:['Through every season, You remain','Kai ne mafaka cikin damuwa','My praise will rise above the rain','Your faithfulness will never change'],solfa:["| l . s : m . r | d . r : m . - |","| f . m : r . d | r . m : s . - |","| d' . t : l . s | m . f : s . - |","| f . m : r . d | l, . d : d . - ||"]},
  49:{title:'Jesus Is the Center',ha:'Yesu Ne Cibiyar Komai',progression:['1','3m7','4','5','1/3','6m7','2m7','5'],preProgression:['4','5','3m7','6m7','2m7','5sus4','5','5'],bridgeProgression:['1','5/7','6m7','4','2m7','1/3','5sus4','5'],verse:['In all I do, be first and last','The days ahead, the ones that passed','A duk abin da nake yi, Ka zama na farko','Yesu, Kai ne tushen rayuwata'],pre:['Take every crown and every plan','Be Lord of all I am'],chorus:['Jesus is the center of my story','Yesu ne cibiyar komai','All of my life will show Your glory','You are the song within my heart'],bridge:['Not my will but Yours be done','NufinKa ya tabbata a raina','Till every race and nation comes','To worship Christ the risen One'],solfa:["| d . m : s . m | f . m : r . d |","| r . m : f . s | l . s : m . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | r . d : d . - ||"]},
  50:{title:'Your Kingdom Here Among Us',ha:'MulkinKa A Tsakaninmu',progression:['4maj7','1','5/7','6m7','2m7','4','5sus4','1'],preProgression:['1','5/7','6m7','4','2m7','5sus4','5','5'],bridgeProgression:['4','1/3','2m7','5','6m7','4','5sus4','1'],verse:['Let justice rise and mercy flow','Let every heart Your kindness know','MulkinKa ya zo cikinmu','Ka koya mana tafarkin salama'],pre:['Make us faithful, make us one','Till Your good work in us is done'],chorus:['Your kingdom here among us, Lord','MulkinKa a tsakaninmu Yesu','Let love and truth be our reward','We live to make Your goodness known'],bridge:['Heal our homes and guide our land','Ka hada mu cikin kauna','Teach us to serve with open hands','Let Your peace rule every heart'],solfa:["| f . m : r . d | d . r : m . s |","| l . s : f . m | r . d : r . - |","| d' . d' : t . l | s . m : r . d |","| f . m : r . d | l, . d : d . - ||"]},


  51:{title:'Mercy in the Wilderness',ha:'Rahama Cikin Hamada',progression:['6m7','4','1','5','2m7','4','5sus4','5'],preProgression:['4','1/3','2m7','5','4','5','1','5'],bridgeProgression:['6m7','5/7','1','4','2m7','1/3','5sus4','5'],verse:['When the road is dry, You are my stream','You keep alive the hope inside my dream','A cikin hamada Ka zama ruwa','Ka jagorance ni da rahama'],pre:['I will not turn back or fear','Your faithful voice is always near'],chorus:['Mercy in the wilderness, You provide','Rahama a hamada, Kana tare da ni','You are my shelter, walking by my side','My faithful God, in You I hide'],bridge:['Even when the path is hard to see','Zan dogara gare Ka, Yesu','Your goodness will keep carrying me','Your love is more than enough'],solfa:["| l . s : m . r | d . r : m . - |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},
  52:{title:'Let the Nations Sing',ha:'Al’ummai Su Raira Yabo',progression:['1','4','5','1','6m7','4','2m7','5'],preProgression:['4','5','3m7','6m7','2m7','5sus4','5','5'],bridgeProgression:['1','5/7','6m7','4','1/3','2m7','5','1'],verse:['From every language, let the praises rise','Your mighty love is reaching every side','Daga kowace kasa yabo zai tashi','Sunan Yesu zai cika duniya'],pre:['One heart, one voice, one family','We praise the King eternally'],chorus:['Let the nations sing, Jesus is Lord','Al’ummai su raira, Yesu ne Sarki','Let every people praise Your holy name','Your love forever stays the same'],bridge:['North and south, east and west','Duniya baki daya ta yabe Ka','In every land, Your name is blessed','All glory to the risen King'],solfa:["| d . m : s . l | s . m : r . d |","| f . m : r . d | r . m : s . - |","| d' . d' : t . l | s . l : d' . - |","| f . m : r . d | r . d : d . - ||"]},
  53:{title:'Your Grace Keeps Finding Me',ha:'Alherinka Yana Samuna',progression:['1','5/7','6m7','3m7','4','1/3','2m7','5'],preProgression:['6m7','4','1/3','5','2m7','4','5sus4','5'],bridgeProgression:['4','5','3m7','6m7','2m7','1/3','5sus4','1'],verse:['I thought my story had reached its end','You came with grace and called me friend','Na zata komai ya kare a gare ni','Ka zo da alheri Ka sabunta ni'],pre:['Your hand was there before I knew','Your mercy made my heart brand new'],chorus:['Your grace keeps finding me again','Alherinka kullum yana samuna','You heal my heart and break the chain','In Jesus I am whole again'],bridge:['Not by my strength, not by my name','Ba don cancantata ba, sai alherinka','Your love has set my soul aflame','Forever I will praise Your name'],solfa:["| d . r : m . s | l . s : m . r |","| l . s : f . m | r . d : r . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},
  54:{title:'Dance of a Grateful Heart',ha:'Rawar Zuciyar Godiya',progression:['1','6m7','4','5','1/3','4','2m7','5'],preProgression:['4','5','1','6m7','2m7','5sus4','5','5'],bridgeProgression:['1','4','1/3','6m7','2m7','5','1','1'],verse:['You woke me up to see a brand new day','So I will dance and give my thanks today','Ka tashe ni na ga sabuwar rana','Zan yi rawa saboda alherinka'],pre:['Let the talking drums declare','There is joy because You care'],chorus:['This is the dance of a grateful heart','Rawar godiya nake yi gare Ka','Your love has given me a brand new start','Jesus, my praise will never stop'],bridge:['Clap your hands, let the whole church sing','Ku yi rawa, ku yabi Sarki','Every praise belongs to the King','Hallelujah, glory to His name'],solfa:["| d . m : s . m | l . s : m . r |","| f . m : r . d | r . m : s . - |","| d' . t : l . s | m . f : s . - |","| f . m : r . d | r . d : d . - ||"]},
  55:{title:'Anchor Through the Night',ha:'Anga A Cikin Dare',progression:['6m7','2m7','4','5','1','5/7','6m7','4'],preProgression:['2m7','4','1/3','5','2m7','5sus4','5','5'],bridgeProgression:['4','1/3','6m7','5','4','2m7','5sus4','1'],verse:['When midnight comes and shadows fill the room','Your word becomes a lamp inside the gloom','Idan dare ya yi duhu sosai','Kalmarka ce hasken tafiyata'],pre:['I will hold on to Your truth','You are faithful, strong and true'],chorus:['You are my anchor through the night','Kai ne angata cikin duhu','Your steady love will guide me right','I will trust You with my life'],bridge:['Storms may rise but I will stand','Ka rike hannuna, kada in fadi','My future rests within Your hand','Your peace will keep my heart'],solfa:["| l . s : m . r | d . r : m . - |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},
  56:{title:'Holy Fire, Living Flame',ha:'Wuta Mai Tsarki',progression:['1','4maj7','1/3','6m7','2m7','5','1','5'],preProgression:['4maj7','5','3m7','6m7','2m7','5sus4','5','5'],bridgeProgression:['6m7','4','1','5','2m7','4','5sus4','1'],verse:['Awaken every heart to seek Your face','Fill us again with courage and with grace','Ka kunna zuciyarmu da tsarkinKa','Ka cika mu da RuhunKa Mai Rai'],pre:['We surrender, make us new','Let our lives belong to You'],chorus:['Holy fire, burn within our hearts','Wuta Mai Tsarki, Ka kunna mu','Set us apart and make us new','Let every breath bring praise to You'],bridge:['Not for fame and not for show','Ba don daukaka kanmu ba','Make Your love in us overflow','Let Your kingdom grow'],solfa:["| d . m : s . l | d' . t : l . s |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},
  57:{title:'My Help Comes from the Lord',ha:'Taimakona Daga Ubangiji',progression:['4','1','5/7','6m7','2m7','5','1','1'],preProgression:['1','5/7','6m7','4','2m7','5sus4','5','5'],bridgeProgression:['4','1/3','2m7','5','6m7','4','5sus4','1'],verse:['I lift my eyes beyond the hills I see','My help comes from the One who watches me','Na daga idona zuwa sama','Taimakona daga Ubangiji yake'],pre:['He never sleeps, He never fails','His mighty love will always prevail'],chorus:['My help comes from the Lord Most High','Taimakona daga Ubangiji','He holds my hand and hears my cry','Forever He will stand by me'],bridge:['In every season, I will say','Ubangiji ne karfina kullum','You are my help along the way','My song of praise will never end'],solfa:["| f . m : r . d | s, . d : m . r |","| d . r : m . s | l . s : m . - |","| s . l : d' . d' | t . l : s . m |","| f . m : r . d | r . d : d . - ||"]},
  58:{title:'Praise Before the Breakthrough',ha:'Yabo Kafin Nasara',progression:['6m7','4','1','5','4','5','1','1'],preProgression:['2m7','4','1/3','5','2m7','4','5sus4','5'],bridgeProgression:['1','5/7','6m7','4','2m7','5','1','1'],verse:['Before the answer, I will still believe','Your word is all the strength I need','Kafin amsa ta zo, zan yabe Ka','Domin Ka cancanci yabo kullum'],pre:['My faith is rising as I pray','I know You hear me when I say'],chorus:['I will praise before the breakthrough','Zan yabe Ka tun kafin nasara','My hope and confidence are found in You','My faithful God, I worship You'],bridge:['Walls may fall in Your own time','Ka ba ni hakuri in jira','Your perfect purpose will shine','I will praise You evermore'],solfa:["| l . s : m . r | d . r : m . - |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},
  59:{title:'The Table You Prepared',ha:'Teburin Da Ka Shirya',progression:['1','3m7','6m7','4','1/3','2m7','5','1'],preProgression:['4','1/3','2m7','5','4','5sus4','5','5'],bridgeProgression:['6m7','4','1','5','2m7','4','5','1'],verse:['You spread a table in the sight of fear','Your goodness follows me throughout the year','Ka shirya mini teburi cikin tsoro','Alherinka yana biye da ni kullum'],pre:['My cup is full, my heart is sure','Your love and mercy will endure'],chorus:['You prepared a table just for me','Ka shirya mini teburi da alheri','My Shepherd, You have set my spirit free','In Your house I will always be'],bridge:['Goodness and mercy follow me','Alheri da rahama suna biye da ni','Your house is where I long to be','My Shepherd, I belong to Thee'],solfa:["| d . m : s . m | l . s : m . r |","| f . m : r . d | r . m : s . - |","| d' . t : l . s | m . f : s . - |","| f . m : r . d | l, . d : d . - ||"]},
  60:{title:'Forever Yours, Forever True',ha:'Kai Naka Ne Har Abada',progression:['1','4','6m7','5','1/3','4','2m7','5'],preProgression:['4','5','3m7','6m7','2m7','5sus4','5','5'],bridgeProgression:['1','5/7','6m7','4','1/3','2m7','5sus4','1'],verse:['Every chapter of my life is Yours','You are the hope my spirit looks toward','Kowane sashe na rayuwata naka ne','Kai ne begen zuciyata kullum'],pre:['I give You all I am today','Lead me in Your perfect way'],chorus:['Forever Yours and forever true','Kai naka ne har abada Yesu','My heart will always belong to You','My life will sing of all You do'],bridge:['Through every joy and every trial','Zan bi Ka cikin kowane hali','Your love will hold me all the while','Forever Yours, forever true'],solfa:["| d . m : s . l | s . m : r . d |","| f . m : r . d | r . m : s . - |","| d' . t : l . s | m . f : s . - |","| f . m : r . d | l, . d : d . - ||"]},


  61:{title:'The Name That Sets Me Free',ha:'Sunan Da Ya Yanta Ni',progression:['1','5/7','6m7','4','1/3','2m7','5','1'],preProgression:['4','5','3m7','6m7','2m7','5sus4','5','5'],bridgeProgression:['6m7','4','1/3','5','2m7','4','5sus4','1'],verse:['There is a name above my fear','A name of hope that draws me near','Akwai suna da ya fi tsoro','Sunan Yesu ne mafakata'],pre:['At the sound of Your holy name','My heart will never be the same'],chorus:['Jesus, the name that sets me free','Yesu, Sunan da ya yanta ni','Your saving love has covered me','I will praise You endlessly'],bridge:['Chains are broken, hope is rising','Da sunan Yesu na sami yanci','Every nation will keep singing','Glory to the risen King'],solfa:["| d . m : s . l | s . m : r . d |","| f . m : r . d | r . m : s . - |","| d' . d' : t . l | s . l : d' . - |","| f . m : r . d | l, . d : d . - ||"]},
  62:{title:'You Are Worthy of It All',ha:'Ka Cancanci Komai',progression:['1add9','4maj7','6m7','5','1/3','4','2m7','5'],preProgression:['4maj7','1/3','2m7','5','4maj7','5sus4','5','5'],bridgeProgression:['1','5/7','6m7','4','2m7','5','1','1'],verse:['All that I have came from Your hand','You hold the sea and shape the land','Duk abin da nake da shi naka ne','Kai ne Mahalicci, Ubangiji'],pre:['So I lay my crowns before Your throne','You are worthy, You alone'],chorus:['You are worthy of it all','Ka cancanci komai, Yesu','Every heart and voice will call','Holy is Your name forever'],bridge:['Day and night our praise will rise','Yabo zai tashi ba kakkautawa','All creation glorifies','You alone are lifted high'],solfa:["| d . m : s . l | d' . t : l . s |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},
  63:{title:'The Shepherd Knows My Name',ha:'Makiyayina Ya San Sunana',progression:['1','4','1/3','6m7','2m7','5','1','5'],preProgression:['6m7','4','1/3','5','2m7','4','5sus4','5'],bridgeProgression:['4','1','5/7','6m7','2m7','5','1','1'],verse:['You call me by the name You know','Beside still waters You lead me slow','Kana kirana da sunana','Kana shiryar da ni cikin salama'],pre:['I will follow where You lead','You are all the strength I need'],chorus:['My Shepherd knows my name','Makiyayina ya san sunana','Your love will always stay the same','I am safe within Your care'],bridge:['When valleys hide the morning light','A cikin duhu Kana tare da ni','Your rod and staff will guide me right','I will not fear, You are near'],solfa:["| d . m : s . m | f . m : r . d |","| l . s : f . m | r . d : r . - |","| d' . t : l . s | m . f : s . - |","| f . m : r . d | l, . d : d . - ||"]},
  64:{title:'Praise Is My Response',ha:'Yabo Shi Ne Amsata',progression:['1','4','5','1','6m7','4','1/3','5'],preProgression:['4','5','1','6m7','2m7','5sus4','5','5'],bridgeProgression:['1','5/7','6m7','4','2m7','5','1','1'],verse:['When I remember all Your grace','A thankful song will fill this place','Idan na tuna alherinka','Yabo ne amsar zuciyata'],pre:['I will not keep this joy inside','Your goodness I will testify'],chorus:['Praise is my response to You','Yabo shi ne amsata Yesu','For all the mighty things You do','My heart will sing of Your goodness'],bridge:['In the morning, in the night','Da safe da dare zan yabe Ka','Your love has made my future bright','My praise will never fade away'],solfa:["| d . m : s . l | s . m : r . d |","| f . m : r . d | r . m : s . - |","| d' . d' : t . l | s . l : d' . - |","| f . m : r . d | r . d : d . - ||"]},
  65:{title:'When You Speak, the Storm Is Still',ha:'Idan Ka Yi Magana, Guguwa Ta Tsaya',progression:['6m7','4','1','5','2m7','4','5sus4','5'],preProgression:['4','1/3','2m7','5','4','5','1','5'],bridgeProgression:['6m7','5/7','1','4','2m7','5sus4','5','1'],verse:['The waves may rise above my head','But I remember what You said','Ko ruwa ya taso ya yi yawa','Maganarka ce za ta tsare ni'],pre:['You are the Lord of wind and sea','Your perfect peace is holding me'],chorus:['When You speak, the storm is still','Idan Ka yi magana, guguwa ta tsaya','Your mighty word will do Your will','I trust Your love upon the waves'],bridge:['Peace, be still, my heart believes','Zuciyata ta huta gare Ka','Your hand is strong, Your mercy keeps','My hope is anchored in Your name'],solfa:["| l . s : m . r | d . r : m . - |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},
  66:{title:'Come and See His Goodness',ha:'Ku Zo Ku Ga Alherinsa',progression:['1','4','1/3','5','6m7','4','2m7','5'],preProgression:['4','5','3m7','6m7','2m7','5sus4','5','5'],bridgeProgression:['1','5/7','6m7','4','1/3','2m7','5','1'],verse:['Come and see the works of His hand','He makes a way where none could stand','Ku zo ku ga ayyukan hannunsa','Yana bude hanya ga bayinsa'],pre:['Tell the story, spread the news','There is nothing He cannot do'],chorus:['Come and see His goodness today','Ku zo ku ga alherin Ubangiji','He has made a new and living way','Let every heart give Him praise'],bridge:['From our homes into the street','Mu sanar da duniya alherinsa','Let every tribe lift up the beat','Jesus is good eternally'],solfa:["| d . m : s . m | f . m : r . d |","| f . m : r . d | r . m : s . - |","| d' . t : l . s | m . f : s . - |","| f . m : r . d | r . d : d . - ||"]},
  67:{title:'The Secret Place of Prayer',ha:'Wurin Sirrin Addu’a',progression:['1','3m7','4maj7','2m7','5','6m7','4','5'],preProgression:['6m7','4','1/3','5','2m7','4','5sus4','5'],bridgeProgression:['4maj7','1/3','2m7','5','6m7','4','5','1'],verse:['In the quiet place I meet Your eyes','You hear the words I cannot describe','A wurin addu’a nake haduwa da Kai','Kana jin kukana da rokon zuciyata'],pre:['Teach me how to wait and hear','Let Your presence draw me near'],chorus:['In the secret place, I find You','A wurin sirri nake samunKa','Your gentle voice will lead me through','My heart belongs to You'],bridge:['Before the dawn, I seek Your face','Kafin gari ya waye zan roka','Fill every moment with Your grace','And teach my soul to trust'],solfa:["| d . m : s . m | f . s : l . s |","| l . s : f . m | r . d : r . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},
  68:{title:'Our God Is Moving Here',ha:'Allah Yana Aiki A Nan',progression:['1','5/7','6m7','4','1/3','2m7','5','1'],preProgression:['4','5','3m7','6m7','2m7','5sus4','5','5'],bridgeProgression:['6m7','4','1','5','2m7','4','5sus4','1'],verse:['We see Your kindness in this place','New hope is rising by Your grace','Muna ganin alherinka a nan','Sabon bege ya cika zukatanmu'],pre:['Open eyes and make us see','All the ways You set us free'],chorus:['Our God is moving here today','Allah yana aiki a nan yau','His power is making a brand new way','We give Him glory, come what may'],bridge:['Heal the broken, lift the weak','Ka karfafa masu rauni','Let every heart Your comfort seek','Your love will never leave'],solfa:["| d . r : m . s | l . s : m . r |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | r . d : d . - ||"]},
  69:{title:'I Will Bless the Lord at All Times',ha:'Zan Yabi Ubangiji Kullum',progression:['1','4','6m7','5','1/3','2m7','5','1'],preProgression:['4','5','1','6m7','2m7','5sus4','5','5'],bridgeProgression:['1','5/7','6m7','4','2m7','5','1','1'],verse:['In every season, good or hard','I will keep singing from my heart','A kowane hali zan yabe Ka','Yabonka zai kasance a bakina'],pre:['Not just when the sun is bright','I will praise You through the night'],chorus:['I will bless the Lord at all times','Zan yabi Ubangiji kullum','His praise will always fill my mouth','My heart will make His goodness known'],bridge:['When I rise and when I rest','Ko ina tafiya ko ina zaune','You are faithful, You are best','I will praise You without end'],solfa:["| d . m : s . l | s . m : r . d |","| f . m : r . d | r . m : s . - |","| d' . d' : t . l | s . l : d' . - |","| f . m : r . d | l, . d : d . - ||"]},
  70:{title:'A Thousand Reasons to Worship',ha:'Dalilai Dubu Na Sujada',progression:['4maj7','1','6m7','5','2m7','4','5sus4','1'],preProgression:['1','5/7','6m7','4','2m7','5sus4','5','5'],bridgeProgression:['4','1/3','2m7','5','6m7','4','5sus4','1'],verse:['For every breath and every day','For every time You made a way','Saboda numfashi da kowace rana','Saboda hanyoyin da Ka bude mini'],pre:['My gratitude will overflow','Your goodness is the song I know'],chorus:['A thousand reasons to worship You','Dalilai dubu na sujada gare Ka','My heart will sing in all I do','Forever faithful, Lord, are You'],bridge:['For mercy new each morning light','Saboda rahama da Ka nuna','For guiding me through darkest night','I give You all my praise'],solfa:["| f . m : r . d | d . r : m . s |","| l . s : f . m | r . d : r . - |","| d' . t : l . s | m . f : s . - |","| f . m : r . d | l, . d : d . - ||"]},


  71:{title:'The Joy of Your Salvation',ha:'Farincikin CetonKa',progression:['1','5/7','6m7','4','1/3','2m7','5','1'],preProgression:['4','5','3m7','6m7','2m7','5sus4','5','5'],bridgeProgression:['6m7','4','1/3','5','2m7','4','5sus4','1'],verse:['Restore the joy that fills my soul','Your saving love has made me whole','Ka dawo da farincikin cetonka','Ka sabunta zuciyata da alheri'],pre:['I will sing with grateful heart','Your mercy gave my life a start'],chorus:['The joy of Your salvation lives in me','Farincikin cetonka yana cikina','Your love has set my spirit free','I will rejoice eternally'],bridge:['Create in me a heart made new','Ka tsarkake ni, Ya Ubangiji','My life will always belong to You','My song will rise in praise'],solfa:["| d . m : s . l | s . m : r . d |","| f . m : r . d | r . m : s . - |","| d' . t : l . s | m . f : s . - |","| f . m : r . d | l, . d : d . - ||"]},
  72:{title:'The Light Will Never Fade',ha:'Hasken Ba Zai Kashe Ba',progression:['1','4maj7','6m7','5','1/3','2m7','5sus4','5'],preProgression:['4maj7','5','3m7','6m7','2m7','5sus4','5','5'],bridgeProgression:['1','5/7','6m7','4','2m7','1/3','5','1'],verse:['When shadows gather, You remain','Your light is stronger than the rain','Idan duhu ya zo, Kai Kana nan','Haskenka ya fi karfin duhu'],pre:['I will keep my eyes on You','Your promise always leads me through'],chorus:['Your light will never fade away','Haskenka ba zai gushe ba','You are my hope from day to day','Jesus, shine forever in my heart'],bridge:['Through every valley, be my guide','Ka haskaka duk hanyoyina','Your faithful love will be my light','I will walk with You'],solfa:["| d . r : m . s | l . s : m . r |","| f . m : r . d | r . m : s . - |","| d' . d' : t . l | s . l : d' . - |","| f . m : r . d | l, . d : d . - ||"]},
  73:{title:'A River in the Desert',ha:'Kogi A Cikin Hamada',progression:['6m7','4','1','5','6m7','2m7','5','1'],preProgression:['4','1/3','2m7','5','4','5sus4','5','5'],bridgeProgression:['6m7','5/7','1','4','2m7','4','5sus4','1'],verse:['You make a river in the desert place','You bring new life through Your amazing grace','Ka sa kogi a cikin hamada','Ka kawo rai ta wurin alherinka'],pre:['The thirsty heart will drink and live','Your living water freely give'],chorus:['A river in the desert, flowing strong','Kogi a hamada, yana gudana','Your life within me makes a song','Your love will carry me along'],bridge:['Let rivers flow across this land','Ka warkar da kasa da ikonKa','Bring hope and healing by Your hand','Revive us once again'],solfa:["| l . s : m . r | d . r : m . - |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},
  74:{title:'Everybody Lift Your Praise',ha:'Kowa Ya Daga YabonSa',progression:['1','4','5','1','6m7','4','2m7','5'],preProgression:['4','5','1','6m7','2m7','5sus4','5','5'],bridgeProgression:['1','5/7','6m7','4','2m7','5','1','1'],verse:['Let the children and the elders sing','Let every voice exalt the King','Yara da manya su raira yabo','Kowa ya daukaka sunan Sarki'],pre:['Clap your hands and lift them high','Let the sound of praise fill the sky'],chorus:['Everybody lift your praise','Kowa ya daga yabonSa','Celebrate the Ancient of Days','Jesus reigns forevermore'],bridge:['From the village to the city','Daga kauye har birni','Let our worship rise in unity','All the glory to the King'],solfa:["| d . m : s . l | s . m : r . d |","| f . m : r . d | r . m : s . - |","| d' . d' : t . l | s . l : d' . - |","| f . m : r . d | r . d : d . - ||"]},
  75:{title:'Your Word Will Not Return Empty',ha:'Kalmarka Ba Za Ta Koma Banza Ba',progression:['1','5/7','6m7','3m7','4','1/3','2m7','5'],preProgression:['4','5','3m7','6m7','2m7','5sus4','5','5'],bridgeProgression:['6m7','4','1','5','2m7','4','5sus4','1'],verse:['You have spoken and Your word is sure','Your truth will stand forevermore','Ka yi magana, maganarka tabbatacciya ce','Kalmarka za ta cika nufinka'],pre:['I will trust what You have said','Your promises are living bread'],chorus:['Your word will not return empty','Kalmarka ba za ta koma banza ba','It will accomplish what You decree','Your truth is working here in me'],bridge:['Seed of promise, grow in me','Ka sa maganarka ta zauna a raina','Let Your purpose come to be','I will stand upon Your word'],solfa:["| d . r : m . s | l . s : m . r |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},
  76:{title:'We Belong to Your Kingdom',ha:'Mu Na MulkinKa Ne',progression:['4maj7','1','5/7','6m7','2m7','4','5','1'],preProgression:['1','5/7','6m7','4','2m7','5sus4','5','5'],bridgeProgression:['4','1/3','2m7','5','6m7','4','5sus4','1'],verse:['You called us out to walk in light','To love our neighbor and do what is right','Ka kira mu mu yi tafiya cikin haske','Mu kaunaci juna cikin gaskiya'],pre:['Make us humble, make us strong','Teach our hearts to sing Your song'],chorus:['We belong to Your kingdom, Lord','Mu na mulkinKa ne Yesu','Our lives will show Your grace and love','We follow You forevermore'],bridge:['One in faith and one in love','Ka hada mu cikin zumunci','Serving You in all we do','Your kingdom come among us'],solfa:["| f . m : r . d | d . r : m . s |","| l . s : f . m | r . d : r . - |","| d' . t : l . s | m . f : s . - |","| f . m : r . d | l, . d : d . - ||"]},
  77:{title:'The Lord Is My Defender',ha:'Ubangiji Mai Kare Ni',progression:['1','4','1/3','5','6m7','2m7','4','5'],preProgression:['6m7','4','1/3','5','2m7','5sus4','5','5'],bridgeProgression:['1','5/7','6m7','4','2m7','5','1','1'],verse:['When voices rise against my name','You stand beside me all the same','Idan mutane sun zarge ni','Kai ne Mai kare ni, Ubangiji'],pre:['I will not answer fear with fear','Your mighty presence keeps me near'],chorus:['The Lord is my defender and shield','Ubangiji Mai kare ni ne','In every battle, You will never yield','Your victory is my confidence'],bridge:['You know the truth within my heart','Ka yi mini adalci, Ubangiji','Your wisdom sets the world apart','I rest beneath Your care'],solfa:["| d . m : s . m | f . m : r . d |","| l . s : f . m | r . d : r . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},
  78:{title:'Praise Him in the Waiting',ha:'Yabe Shi Yayin Jira',progression:['6m7','4','1','5','2m7','4','5sus4','5'],preProgression:['2m7','4','1/3','5','2m7','5sus4','5','5'],bridgeProgression:['4','1/3','6m7','5','2m7','4','5','1'],verse:['The answer has not come today','But still my song will find its way','Amsar ba ta zo yau ba','Amma zan ci gaba da yabonka'],pre:['My season rests within Your hand','I trust the timing of Your plan'],chorus:['I will praise You in the waiting','Zan yabe Ka yayin jira','My heart is hopeful, not complaining','Your faithfulness will be my guide'],bridge:['While I wait, my faith will grow','Yayin jira zan kara dogara','Your perfect love will overflow','I will praise You evermore'],solfa:["| l . s : m . r | d . r : m . - |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},
  79:{title:'A Celebration of His Love',ha:'Bikin Kaunarsa',progression:['1','4','6m7','5','1/3','2m7','5','1'],preProgression:['4','5','3m7','6m7','2m7','5sus4','5','5'],bridgeProgression:['1','5/7','6m7','4','2m7','5','1','1'],verse:['Your love has gathered us as one','A family beneath the Son','Kaunarka ta hada mu wuri daya','Mun zama iyali cikin alherinka'],pre:['Let the talking drums begin','Let the celebration ring'],chorus:['We celebrate the love of Jesus','Muna bikin kaunar Yesu','His joy has made our hearts victorious','We lift His name in joyful praise'],bridge:['Dance together, sing as one','Mu yi murna cikin zumunci','Our King has won, the work is done','All glory to the Holy One'],solfa:["| d . m : s . l | s . m : r . d |","| f . m : r . d | r . m : s . - |","| d' . d' : t . l | s . l : d' . - |","| f . m : r . d | r . d : d . - ||"]},
  80:{title:'Faithful God of Every Generation',ha:'Allah Mai Aminci Ga Kowane Zuriya',progression:['1','3m7','4maj7','5','6m7','2m7','5sus4','1'],preProgression:['4maj7','5','3m7','6m7','2m7','5sus4','5','5'],bridgeProgression:['6m7','4','1/3','5','2m7','4','5sus4','1'],verse:['Our fathers saw Your mighty hand','Our children will Your truth understand','Kakanninmu sun ga ikonKa','Yaranmu za su san amincinka'],pre:['From age to age Your love remains','Your faithful word will still sustain'],chorus:['Faithful God of every generation','Allah mai aminci ga kowane zuriya','We lift our praise in every nation','Your love will never change'],bridge:['Let our children tell the story','Yara su bada labarin alherinka','Of Your power and eternal glory','You are faithful evermore'],solfa:["| d . m : s . l | s . m : r . d |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},


  81:{title:'The God Who Goes Before Me',ha:'Allah Mai Gabata Da Ni',progression:['1','5/7','6m7','4','1/3','2m7','5','1'],preProgression:['4','5','3m7','6m7','2m7','5sus4','5','5'],bridgeProgression:['6m7','4','1/3','5','2m7','4','5sus4','1'],verse:['Before I take a step, You are there','You make a way and answer prayer','Kafin in taka, Kana gabana','Kana bude hanya a gabana'],pre:['I will follow without fear','Your guiding hand is always near'],chorus:['You are the God who goes before me','Kai ne Allah Mai gabata da ni','Your faithful love will always lead me','I will trust You all my days'],bridge:['Mountains move at Your command','Ka shirya hanya da ikonKa','My future rests within Your hand','You lead me on in peace'],solfa:["| d . m : s . l | s . m : r . d |","| f . m : r . d | r . m : s . - |","| d' . t : l . s | m . f : s . - |","| f . m : r . d | l, . d : d . - ||"]},
  82:{title:'A Heart That Burns for You',ha:'Zuciyar Da Ke Konewa Gare Ka',progression:['1','4maj7','2m7','5','6m7','4','1/3','5'],preProgression:['4maj7','5','3m7','6m7','2m7','5sus4','5','5'],bridgeProgression:['1','5/7','6m7','4','2m7','1/3','5sus4','1'],verse:['Let my worship rise beyond the sound','Let holy love in me abound','Ka sa zuciyata ta kaunace Ka','Ka koya mini sujada ta gaskiya'],pre:['Take my plans and make them Yours','Open wide my heart once more'],chorus:['Give me a heart that burns for You','Ka ba ni zuciyar da ke kaunarka','In all I say and all I do','Let my life bring glory to You'],bridge:['Not a passing song today','Ba na baki kawai nake ba','Let my love grow every day','Keep my heart close to You'],solfa:["| d . m : s . l | d' . t : l . s |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},
  83:{title:'You Restore the Broken',ha:'Kana Warkar Da Karyayyu',progression:['6m7','4','1','5','6m7','2m7','4','5'],preProgression:['4','1/3','2m7','5','4','5sus4','5','5'],bridgeProgression:['6m7','5/7','1','4','2m7','4','5sus4','1'],verse:['You see the wounds no eyes can see','You bring the broken back to peace','Kana ganin ciwon da ke boye','Kana dawo da zuciya cikin salama'],pre:['You are near to those who cry','Your gentle love will lift us high'],chorus:['You restore the broken, Lord','Kana warkar da karyayyu','You heal the heart and give us hope','Your mercy makes us whole'],bridge:['Bind our wounds and make us strong','Ka ta’azantar da masu kuka','Turn our mourning into song','Your love will carry us'],solfa:["| l . s : m . r | d . r : m . - |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},
  84:{title:'Shout with a Voice of Triumph',ha:'Ku Yi Ihun Nasara',progression:['1','4','5','1','1/3','6m7','2m7','5'],preProgression:['4','5','1','6m7','2m7','5sus4','5','5'],bridgeProgression:['1','5/7','6m7','4','2m7','5','1','1'],verse:['The victory belongs to Christ our King','Let every home and nation sing','Nasara ta Yesu ce, mu raira','Kowa ya daga muryar yabo'],pre:['Raise your hands and clap along','Let the church become a song'],chorus:['Shout with a voice of triumph today','Ku yi ihun nasara ga Yesu','Our risen King has made a way','Hallelujah, He reigns forever'],bridge:['From the front to the back, rejoice','Kowa ya daga muryarsa','Let every tribe lift up one voice','Jesus is the victor'],solfa:["| d . m : s . l | s . m : r . d |","| f . m : r . d | r . m : s . - |","| d' . d' : t . l | s . l : d' . - |","| f . m : r . d | r . d : d . - ||"]},
  85:{title:'Your Mercy Is My Daily Bread',ha:'Rahama Ita Ce Abincina',progression:['1','6m7','4','5','1/3','2m7','5sus4','5'],preProgression:['4','5','3m7','6m7','2m7','5sus4','5','5'],bridgeProgression:['6m7','4','1/3','5','2m7','4','5','1'],verse:['Each morning brings a gift from You','Your mercy makes my strength renew','Kowace safiya alherinka sabo ne','Rahama ce ke raya rayuwata'],pre:['I will not live by fear or doubt','Your faithful care will see me out'],chorus:['Your mercy is my daily bread','Rahama ita ce abincina','Your loving hand has kept me fed','I trust You for tomorrow'],bridge:['When the store is low, You know','Ka tanadar mini da bukata','Your grace will make a pathway grow','You are my provider'],solfa:["| d . m : s . l | s . m : r . d |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},
  86:{title:'Holy Spirit, Lead Us On',ha:'Ruhu Mai Tsarki, Ka Jagorance Mu',progression:['1','4maj7','6m7','5','2m7','4','5sus4','1'],preProgression:['4maj7','1/3','2m7','5','4maj7','5sus4','5','5'],bridgeProgression:['6m7','4','1','5','2m7','4','5sus4','1'],verse:['Teach our feet to walk in truth','Give us wisdom, make us new','Ka koya mana tafarkin gaskiya','Ka ba mu hikima da sabon rai'],pre:['When we do not know the way','Be our guide in every day'],chorus:['Holy Spirit, lead us on','Ruhu Mai Tsarki, Ka jagorance mu','Keep our hearts fixed on the Son','Make us faithful till the dawn'],bridge:['Speak Your truth and shape our ways','Ka cika mu da kaunarka','Let our lives become Your praise','Lead us on, we pray'],solfa:["| d . m : s . l | d' . t : l . s |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},
  87:{title:'The Lord Will Fight for You',ha:'Ubangiji Zai Yi Maka Yaki',progression:['6m7','4','1','5','4','1/3','2m7','5'],preProgression:['2m7','4','1/3','5','2m7','5sus4','5','5'],bridgeProgression:['1','5/7','6m7','4','2m7','4','5sus4','1'],verse:['When I have no strength left to stand','You rise to help with mighty hand','Idan karfina ya kare gaba daya','Kai ne Mai taimakona, Ubangiji'],pre:['I will be still and trust Your name','You are my shield in every flame'],chorus:['The Lord will fight for you and me','Ubangiji zai yi mana yaki','His power gives us victory','We stand in faith, our hearts are free'],bridge:['I will not fear the battle cry','Ba zan ji tsoro ba, Kai Kana nan','My help comes from the Lord Most High','You are my victory'],solfa:["| l . s : m . r | d . r : m . - |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},
  88:{title:'Let My Whole Life Be Worship',ha:'Rayuwata Ta Zama Sajada',progression:['1','3m7','4','5','6m7','4','2m7','5'],preProgression:['4','5','3m7','6m7','2m7','5sus4','5','5'],bridgeProgression:['1','5/7','6m7','4','2m7','1/3','5sus4','1'],verse:['Beyond the songs I sing today','Let how I live show You the way','Bayan wakokin da nake rerawa','Ayyukana su nuna kaunarka'],pre:['In every word and every deed','Make me the servant that You need'],chorus:['Let my whole life be worship to You','Rayuwata ta zama sujada gare Ka','In all I am, let Your love shine through','I give my heart and all I do'],bridge:['At home and work, in all I say','A ko’ina zan girmama Ka','Let kindness lead me every day','My life will bring You praise'],solfa:["| d . m : s . m | f . m : r . d |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},
  89:{title:'There Is Power in the Praise',ha:'Akwai Iko Cikin Yabo',progression:['1','5/7','6m7','4','1/3','2m7','5','1'],preProgression:['4','5','3m7','6m7','2m7','5sus4','5','5'],bridgeProgression:['6m7','4','1','5','2m7','4','5sus4','1'],verse:['When we lift the name of Jesus high','Faith awakens, fear says goodbye','Idan muka daukaka sunan Yesu','Bangaskiya tana karuwa a zukata'],pre:['Let the sound of worship rise','Let hope awaken in our lives'],chorus:['There is power in the praise we bring','Akwai iko cikin yabonmu','Jesus is Lord and He is King','Let every heart exalt His name'],bridge:['Praise in the morning, praise at night','Da safe da dare mu yabe Ka','Your name is our strength and light','All glory to the King'],solfa:["| d . r : m . s | l . s : m . r |","| f . m : r . d | r . m : s . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},
  90:{title:'The Promise Keeper',ha:'Mai Cika Alkawari',progression:['4maj7','1/3','2m7','5','6m7','4','5sus4','1'],preProgression:['1','5/7','6m7','4','2m7','5sus4','5','5'],bridgeProgression:['6m7','4','1/3','5','2m7','4','5sus4','1'],verse:['You have never failed to keep Your word','Every promise will be heard','Ba Ka taba karya alkawari ba','Maganarka tana tabbata kullum'],pre:['Though the waiting may be long','I will hold on to Your song'],chorus:['You are the Promise Keeper, Lord','Kai ne Mai cika alkawari','Your word is stronger than the storm','I will trust You evermore'],bridge:['What You have spoken will come to pass','Abin da Ka fada zai tabbata','Your faithfulness will always last','My hope is anchored in You'],solfa:["| f . m : r . d | r . m : s . - |","| l . s : f . m | r . d : r . - |","| s . l : d' . t | l . s : m . r |","| f . m : r . d | l, . d : d . - ||"]},


  91:{title:'You Are My Safe Place',ha:'Kai Na Mafakata',progression:['1','6m','4','5'],preProgression:['2m','4','1','5'],bridgeProgression:['6m','4','1','5'],verse:['When the storms arise, I will trust Your name','A cikin hadari, Kai ne mafakata','Your faithful hand will never let me go','Kaunarka ba za ta bar ni ba'],pre:['You are my shelter, You are my song','Kai ne mafakata, Kai ne wakata'],chorus:['You are my safe place, my strong tower','Kai ne mafakata, Mai ƙarfina','I will trust You every hour','Zan dogara gare Ka kullum'],bridge:['No fear can take the hope You give','Babu tsoro da zai kwace begenKa','In You, O Lord, my soul will live','A cikinka raina zai zauna'],solfa:['| d . r : m . s | s . m : r . d |','| r . m : f . l | s . f : m . r |','| s . s : l . s | m . r : d . - |','| f . m : r . d | r . d : d . - ||']},
  92:{title:'Let Every Nation Praise',ha:'Al’ummai Su Rera',progression:['1','4','6m','5'],preProgression:['4','5','3m','6m'],bridgeProgression:['4','1','5','6m'],verse:['From every land, let praises rise','Daga kowace ƙasa yabo ya tashi','Your saving love has opened our eyes','Ƙaunarka ta buɗe idanunmu'],pre:['One heart, one voice, we lift Your name','Zuciya ɗaya, murya ɗaya ga Sunanka'],chorus:['Let the nations sing of Your glory','Al’ummai su rera ɗaukakarka','Jesus, forever tell Your story','Yesu, za mu sanar da labarinka'],bridge:['Every tribe and every tongue','Kowace ƙabila da kowane harshe','Will declare what You have done','Za su faɗi ayyukan da Ka yi'],solfa:['| d . m : s . s | l . s : m . r |','| f . s : l . s | m . r : d . - |','| s . l : d’ . d’ | t . l : s . - |','| f . m : r . d | d . r : d . - ||']},
  93:{title:'Grace Has Found Me',ha:'Alheri Ya Same Ni',progression:['1','5','6m','4'],preProgression:['2m','5','1','6m'],bridgeProgression:['4','5','1','1'],verse:['I was wandering, You called my name','Na yi yawo, Ka kira sunana','You washed my heart and removed my shame','Ka wanke zuciyata, Ka kawar da kunya'],pre:['I did not earn the love You showed','Ban cancanci irin ƙaunarka ba'],chorus:['Grace has found me, mercy holds me','Alheri ya same ni, jinƙai ya riƙe ni','Your love has changed my story','Ƙaunarka ta sauya labarina'],bridge:['I will sing of grace each day','Zan rera alheri kowace rana','Your goodness leads me all the way','Nagartarka tana jagorana'],solfa:['| d . r : m . s | l . s : m . r |','| r . m : f . m | r . d : d . - |','| s . s : l . s | m . f : s . - |','| f . m : r . d | r . d : d . - ||']},
  94:{title:'Holy Is the Lamb',ha:'Mai Tsarki Ɗan Rago',progression:['1','4','1','5'],preProgression:['6m','4','5','1'],bridgeProgression:['4','1','5','6m'],verse:['At the cross You gave Your life for me','A kan gicciye Ka ba da ranka domina','Now my heart belongs to You eternally','Yanzu zuciyata taka ce har abada'],pre:['We bow before Your majesty','Mun rusuna gaban ɗaukakarka'],chorus:['Holy, holy is the Lamb','Mai tsarki, mai tsarki Ɗan Rago','All creation praise Your name','Dukan halitta su yabi Sunanka'],bridge:['Worthy, worthy, risen King','Cancanta, Sarkin da ya tashi','To Your throne our songs we bring','Muna kawo waƙoƙinmu ga kursiyinka'],solfa:['| d . m : s . m | f . m : r . d |','| l, . d : r . m | f . s : s . - |','| s . l : d’ . t | l . s : m . r |','| f . m : r . d | d . r : d . - ||']},
  95:{title:'My Keeper and My Help',ha:'Taimakona Daga Ubangiji',progression:['1','5','4','1'],preProgression:['2m','4','5','1'],bridgeProgression:['6m','4','1','5'],verse:['When my strength is small, You carry me','Idan ƙarfina ya ƙare, Kana ɗauke da ni','You are the help my eyes can see','Kai ne taimakon da idanuna ke gani'],pre:['I lift my eyes beyond the hills','Na ɗaga idanuwana sama da duwatsu'],chorus:['My help comes from the Lord','Taimakona daga Ubangiji yake','He keeps my going and my coming','Yana kiyaye tafiyata da dawowata'],bridge:['You never sleep, You never fail','Ba Ka barci, ba Ka taɓa kasawa','Your faithful love will always prevail','Amintacciyar ƙaunarka za ta dawwama'],solfa:['| d . r : m . r | d . s, : l, . d |','| r . m : f . s | s . f : m . r |','| s . l : s . m | f . m : r . d |','| f . m : r . d | d . r : d . - ||']},
  96:{title:'A River of Living Praise',ha:'Kogin Yabo Mai Rai',progression:['1','6m','2m','5'],preProgression:['4','5','1','6m'],bridgeProgression:['1','4','5','1'],verse:['You put a new song inside my soul','Ka sa sabuwar waƙa a raina','Like living waters, Your Spirit makes me whole','Ruhunka ya cika ni kamar ruwa mai rai'],pre:['Let every dry place come alive','Kowane wuri busasshe ya farfaɗo'],chorus:['Let praise flow like a river','Yabo ya gudana kamar kogi','Jesus, You are my living water','Yesu, Kai ne ruwan rai na'],bridge:['From my heart to every street','Daga zuciyata zuwa kowane titi','Let Your praise make the people sing','Yabonka ya sa mutane su rera'],solfa:['| d . m : s . l | s . m : r . d |','| f . s : l . s | m . r : d . - |','| d . r : m . s | l . s : m . r |','| s . l : d’ . l | s . m : r . d ||']},
  97:{title:'You Make a Way',ha:'Kai Kake Hanya',progression:['1','4','5','6m'],preProgression:['2m','5','1','4'],bridgeProgression:['6m','4','1','5'],verse:['Where I see no road, You lead me through','Inda ban ga hanya ba, Kana bi da ni','The impossible becomes possible with You','Abin da ya gagara yana yiwuwa gare Ka'],pre:['I will not turn back in fear','Ba zan ja da baya saboda tsoro ba'],chorus:['You make a way, You make a way','Kai kake hanya, Kai kake hanya','My God is faithful every day','Allahna mai aminci ne kullum'],bridge:['Sea and mountain bow to You','Teku da dutse suna rusunawa gare Ka','There is nothing You cannot do','Babu abin da ba Ka iya yi ba'],solfa:['| d . r : m . s | l . s : m . r |','| f . m : r . d | r . m : s . - |','| s . s : l . s | m . r : d . - |','| l, . d : r . m | f . m : r . d ||']},
  98:{title:'One Name Above All',ha:'Suna Ɗaya Sama da Duka',progression:['1','5','4','5'],preProgression:['6m','4','1','5'],bridgeProgression:['4','5','6m','1'],verse:['Many voices rise, but one name saves','Muryoyi da yawa sun tashi, amma Suna ɗaya ke ceto','Jesus conquered death and broke the grave','Yesu ya ci nasara a kan mutuwa'],pre:['Every knee will bow in praise','Kowane gwiwa zai rusuna cikin yabo'],chorus:['Jesus, the name above all names','Yesu, Suna mafi girma bisa dukkan sunaye','Yesterday, today, forever the same','Jiya, yau, har abada Kai ɗaya ne'],bridge:['We proclaim Your victory','Muna shelar nasararka','All the earth will see Your majesty','Duniya duka za ta ga ɗaukakarka'],solfa:['| d . s, : d . r | m . r : d . - |','| l, . d : r . m | s . f : m . r |','| s . l : d’ . t | l . s : m . r |','| f . m : r . d | s, . d : d . - ||']},
  99:{title:'My Offering of Praise',ha:'Hadayata Ta Yabo',progression:['1','3m','4','5'],preProgression:['2m','4','1','5'],bridgeProgression:['6m','4','5','1'],verse:['Take every breath and every song','Ka karɓi numfashina da kowace waƙa','Let all I am say You are strong','Duk abin da nake ya furta cewa Kai Mai iko ne'],pre:['I bring a grateful heart to You','Na kawo maka zuciya mai godiya'],chorus:['Receive my offering of praise','Ka karɓi hadayata ta yabo','I will bless You all my days','Zan yabe Ka duk kwanakin raina'],bridge:['Not just my words, but all my ways','Ba kalmomina kaɗai ba, har da ayyukana','Be glorified in all my days','A ɗaukaka Ka cikin rayuwata'],solfa:['| d . r : m . s | m . f : s . - |','| r . m : f . m | d . r : s, . - |','| s . l : s . m | f . m : r . d |','| l, . d : r . m | f . m : r . d ||']},
  100:{title:'The King Is Coming',ha:'Sarki Yana Zuwa',progression:['1','4','6m','5'],preProgression:['4','1','2m','5'],bridgeProgression:['6m','4','1','5'],verse:['We wait with hope and lamps alight','Muna jira da bege, fitilu a kunne','Your promise shines into the night','Alƙawarinka yana haskakawa cikin dare'],pre:['Our hearts are ready, Lord, we sing','Zukatanmu a shirye suke, ya Ubangiji'],chorus:['The King is coming, lift your eyes','Sarki yana zuwa, ku ɗaga idanunku','Let every heart prepare the way','Kowace zuciya ta shirya hanya'],bridge:['Until that day, we will be true','Har zuwa wannan rana, za mu kasance masu aminci','And live each moment close to You','Za mu rayu kowane lokaci kusa da Kai'],solfa:['| d . r : m . s | l . s : m . r |','| f . m : r . d | r . m : s . - |','| s . l : d’ . t | l . s : m . r |','| f . m : r . d | d . r : d . - ||']},

  101:{title:'Your Word Will Stand',ha:'Maganarka Za Ta Dauwama',progression:['1','5','4','1'],preProgression:['6m','4','2m','5'],bridgeProgression:['4','1','5','1'],verse:['The world may change, but You remain','Duniya za ta canza, amma Kai ba Ka canza ba','Your word is sure through joy and pain','Maganarka tabbatacciya ce cikin farin ciki da wahala'],pre:['I build my life on what You say','Na gina rayuwata bisa maganarka'],chorus:['Your word will stand forever','Maganarka za ta dawwama har abada','Your truth will fail me never','Gaskiyarka ba za ta taɓa kunyata ni ba'],bridge:['Heaven and earth may pass away','Sama da ƙasa za su shuɗe','But every word You speak will stay','Amma kowace maganarka za ta tabbata'],solfa:['| d . r : m . s | s . m : r . d |','| l, . d : r . m | f . m : r . d |','| s . l : d’ . t | l . s : m . r |','| f . m : r . d | d . r : d . - ||']},
  102:{title:'Come and Fill This House',ha:'Zo Ka Cika Wannan Gida',progression:['1','4','5','1'],preProgression:['2m','4','5','1'],bridgeProgression:['6m','4','1','5'],verse:['We gather here with open hearts','Mun taru nan da zukata a buɗe','Come, Holy Spirit, have Your way','Zo, Ruhu Mai Tsarki, Ka yi nufinka'],pre:['Let every burden fall away','Kowane nauyi ya kau daga gare mu'],chorus:['Come and fill this house with glory','Zo Ka cika wannan gida da ɗaukaka','Let our lives tell of Your story','Rayuwarmu ta ba da labarin ayyukanka'],bridge:['Breathe new life in every soul','Ka hura sabuwar rai cikin kowane rai','Make our broken spirits whole','Ka gyara zukatanmu da suka karye'],solfa:['| d . m : s . m | f . m : r . d |','| r . m : f . s | l . s : m . r |','| s . l : d’ . l | s . m : r . d |','| f . m : r . d | l, . d : d . - ||']},
  103:{title:'I Will Praise You in the Morning',ha:'Zan Yabe Ka Da Safe',progression:['1','6m','4','5'],preProgression:['4','5','1','6m'],bridgeProgression:['2m','4','1','5'],verse:['At break of dawn Your mercy greets me','Da wayewar gari jinƙanka yana taryata','A brand-new day, Your love surrounds me','A sabuwar rana ƙaunarka ta kewaye ni'],pre:['Before I ask, You know my need','Kafin in roƙa, Ka san bukatata'],chorus:['I will praise You in the morning','Zan yabe Ka da safe','Through the day Your grace is calling','Alherinka zai bi ni cikin yini'],bridge:['When the evening shadows fall','Idan inuwar yamma ta sauka','I will praise You through it all','Zan yabe Ka a kowane hali'],solfa:['| d . r : m . s | l . s : m . r |','| f . m : r . d | r . m : s . - |','| s . l : d’ . t | l . s : m . r |','| f . m : r . d | d . r : d . - ||']},
  104:{title:'The Cross Has Spoken',ha:'Gicciye Ya Yi Magana',progression:['1','4','2m','5'],preProgression:['6m','4','5','1'],bridgeProgression:['4','1','6m','5'],verse:['My guilt was heavy, hope seemed gone','Laifina ya yi nauyi, bege ya ɓace','But Jesus spoke and called me home','Amma Yesu ya yi magana, ya kira ni gare Shi'],pre:['The price was paid, the door is wide','An biya fansa, ƙofa ta buɗe'],chorus:['The cross has spoken, I am forgiven','Gicciye ya yi magana, an gafarta mini','By Your great love, I am made new','Ta wurin ƙaunarka na zama sabo'],bridge:['No condemnation over me','Babu hukunci a kaina','Your blood has set my spirit free','Jininka ya ’yantar da ruhuna'],solfa:['| d . m : s . m | f . m : r . d |','| l, . d : r . m | f . s : s . - |','| s . l : d’ . t | l . s : m . r |','| f . m : r . d | r . d : d . - ||']},
  105:{title:'All Glory Belongs to You',ha:'Kai Ka Cancanci Duka',progression:['1','4','1','5'],preProgression:['6m','2m','4','5'],bridgeProgression:['4','5','1','6m'],verse:['Every blessing comes from You','Kowace albarka daga gare Ka take','Every breath belongs to You','Kowane numfashi naka ne'],pre:['We bring our crowns before Your throne','Mun kawo rawunanmu a gaban kursiyinka'],chorus:['You are worthy of it all','Kai Ka cancanci duka','Every heart and voice will call','Kowace zuciya da murya za su kira Sunanka'],bridge:['Day and night our song will rise','Dare da rana waƙarmu za ta tashi','You alone be glorified','Kai kaɗai a ɗaukaka'],solfa:['| d . m : s . l | s . m : r . d |','| l, . d : r . m | f . m : r . d |','| s . l : d’ . l | s . m : r . d |','| f . m : r . d | d . r : d . - ||']},
  106:{title:'Carry Me Through the Fire',ha:'Ka Tsallakar Da Ni Cikin Wuta',progression:['1','5','6m','4'],preProgression:['2m','4','5','1'],bridgeProgression:['6m','4','1','5'],verse:['When trials rise like flames around me','Idan jarabawa ta kewaye ni kamar wuta','Your steady hand is there to guard me','Hannunka mai ƙarfi yana tsare ni'],pre:['I will not fear, for You are near','Ba zan ji tsoro ba, domin Kana kusa'],chorus:['Carry me through the fire','Ka tsallakar da ni cikin wuta','Lift my faith and take me higher','Ka ɗaga bangaskiyata sama'],bridge:['You are with me in the flame','Kana tare da ni cikin wuta','I will bless Your holy name','Zan yabi Sunanka Mai Tsarki'],solfa:['| d . r : m . s | l . s : m . r |','| r . m : f . s | s . f : m . r |','| s . l : d’ . t | l . s : m . r |','| f . m : r . d | d . r : d . - ||']},
  107:{title:'Let the Church Arise',ha:'Ikilisiya Ta Tashi',progression:['1','4','5','6m'],preProgression:['2m','5','1','4'],bridgeProgression:['4','1','5','6m'],verse:['Wake up, O church, and shine Your light','Tashi ya Ikilisiya, ki haskaka haskenki','Carry the hope of Christ to every life','Ki kai begen Almasihu ga kowa'],pre:['Together strong, in love we stand','Tare cikin ƙarfi da ƙauna muke tsayawa'],chorus:['Let the church arise in power','Ikilisiya ta tashi cikin iko','Serve the Lord in every hour','Ku bauta wa Ubangiji a kowane lokaci'],bridge:['One faith, one Lord, one family','Bangaskiya ɗaya, Ubangiji ɗaya, iyali ɗaya','We shine for all the world to see','Muna haskakawa domin duniya ta gani'],solfa:['| d . r : m . s | l . s : m . r |','| f . m : r . d | r . m : s . - |','| s . l : d’ . t | l . s : m . r |','| f . m : r . d | d . r : d . - ||']},
  108:{title:'My Soul Finds Rest',ha:'Raina Ya Samu Hutu',progression:['1','6m','4','5'],preProgression:['2m','4','1','5'],bridgeProgression:['4','5','6m','1'],verse:['In quiet trust I wait for You','Cikin nutsuwa ina jiranKa','You calm the waves and make me new','Kana kwantar da taguwar ruwa, Ka sabunta ni'],pre:['My restless heart is still in grace','Zuciyata ta sami natsuwa cikin alheri'],chorus:['My soul finds rest in You alone','Raina ya sami hutu a cikinka kaɗai','You are my shelter and my home','Kai ne mafakata da gidana'],bridge:['I lay my worries at Your feet','Na ajiye damuwata a ƙafafunka','Your peace makes every burden light','Salamarka tana sauƙaƙa kowane nauyi'],solfa:['| d . m : s . m | f . m : r . d |','| r . m : f . s | l . s : m . r |','| s . l : d’ . l | s . m : r . d |','| f . m : r . d | d . r : d . - ||']},
  109:{title:'Praise Him with the Dance',ha:'Ku Yabe Shi Da Rawa',progression:['1','4','5','1'],preProgression:['6m','4','5','1'],bridgeProgression:['4','1','5','6m'],verse:['Let the drums announce His fame','Bari ganguna su sanar da ɗaukakarsa','Let the joyful people praise His name','Bari mutane masu farin ciki su yabi Sunansa'],pre:['With hands held high, our hearts rejoice','Da hannuwa sama, zukatanmu suna murna'],chorus:['Praise Him with the dance and singing','Ku yabe Shi da rawa da waƙa','Let the sound of joy keep ringing','Bari sautin farin ciki ya ci gaba da amo'],bridge:['Every nation, every generation','Kowace al’umma, kowane zamani','Join the song of celebration','Ku shiga waƙar murna'],solfa:['| d . m : s . l | s . m : r . d |','| f . m : r . d | r . m : s . - |','| s . s : l . s | m . f : s . - |','| f . m : r . d | d . r : d . - ||']},
  110:{title:'Until We See Your Face',ha:'Har Mu Ga Fuskarka',progression:['1','4','6m','5'],preProgression:['2m','4','5','1'],bridgeProgression:['6m','4','1','5'],verse:['We journey on by faith each day','Muna tafiya ta bangaskiya kowace rana','Your promise lights the narrow way','Alƙawarinka yana haskaka hanya'],pre:['Keep our hearts from turning away','Ka kiyaye zukatanmu kada su kau'],chorus:['Until we see Your face in glory','Har mu ga fuskarka cikin ɗaukaka','We will live to tell Your story','Za mu rayu domin mu ba da labarinka'],bridge:['Faithful to the end, we stand','Har ƙarshe za mu tsaya cikin aminci','Held forever by Your hand','Hannunka zai riƙe mu har abada'],solfa:['| d . r : m . s | l . s : m . r |','| f . m : r . d | r . m : s . - |','| s . l : d’ . t | l . s : m . r |','| f . m : r . d | d . r : d . - ||']},

  11:{title:'Mercy Found Me',ha:'Rahama Ta Same Ni',progression:['1','4','6m','5'],preProgression:['2m','4','1','5'],bridgeProgression:['6m','4','1','5'],verse:['I was lost, but You came near','Na ɓace, amma Ka kusanto ni','Your gentle voice removed my fear','Muryarka mai taushi ta kore tsorona'],pre:['Your mercy called me by my name','Jinƙanka ya kira ni da sunana'],chorus:['Mercy found me, grace restored me','Rahama ta same ni, alheri ya sabunta ni','Jesus, Your love has set me free','Yesu, ƙaunarka ta ’yantar da ni'],bridge:['I will tell what You have done','Zan faɗi abin da Ka aikata','Your mercy shines like morning sun','Jinƙanka yana haske kamar safiya'],solfa:['| d . r : m . s | l . s : m . r |','| f . m : r . d | r . m : s . - |','| s . l : d’ . t | l . s : m . r |','| f . m : r . d | d . r : d . - ||']},
  12:{title:'You Lift My Head',ha:'Ka Daukaka Ni',progression:['1','5','4','1'],preProgression:['6m','2m','4','5'],bridgeProgression:['4','1','5','6m'],verse:['When shame had bowed my head so low','Da kunya ta sunkuyar da kaina','You raised my eyes and helped me grow','Ka ɗaga idanuna, Ka ƙarfafa ni'],pre:['My help and honour come from You','Taimakona da darajata daga gare Ka suke'],chorus:['You lift my head, You make me strong','Ka ɗaga kaina, Ka ƙarfafa ni','In Your embrace is where I belong','A rungumarka ne matsugunina'],bridge:['I will not live beneath my fear','Ba zan rayu ƙarƙashin tsoro ba','The King of glory is always near','Sarkin ɗaukaka yana kusa da ni'],solfa:['| d . m : s . m | f . m : r . d |','| l, . d : r . m | f . s : s . - |','| s . s : l . s | m . r : d . - |','| f . m : r . d | d . r : d . - ||']},
  13:{title:'We Dance Before You',ha:'Muna Rawar Yabo',progression:['1','4','5','6m'],preProgression:['2m','4','5','1'],bridgeProgression:['4','1','5','1'],verse:['You turned our mourning into praise','Ka mayar da makokinmu yabo','We bring our joy before Your face','Mun kawo farin cikinmu gabanka'],pre:['Let every foot and hand rejoice','Bari ƙafafu da hannuwa su yi murna'],chorus:['We dance before You, Lord of all','Muna rawa gabanka, Ubangijin kowa','With joyful hearts we heed Your call','Da zukatan farin ciki muna amsa kiranka'],bridge:['Our celebration will not cease','Bikin yabonmu ba zai ƙare ba','Your presence fills our hearts with peace','Kasancewarka ta cika zukatanmu da salama'],solfa:['| d . m : s . l | s . m : r . d |','| f . m : r . d | r . m : s . - |','| s . l : d’ . l | s . m : r . d |','| f . m : r . d | d . r : d . - ||']},
  14:{title:'Your Love Never Fails',ha:'Kaunarka Ba Ta Karewa',progression:['1','6m','4','5'],preProgression:['4','5','3m','6m'],bridgeProgression:['2m','4','1','5'],verse:['Through changing seasons You remain','Cikin sauyin yanayi Kai kana nan','Your faithful love outlasts the rain','Amintacciyar ƙaunarka ta fi ruwan sama dawwama'],pre:['No height or depth can hide me from You','Babu tsawo ko zurfi da zai ɓoye ni daga gare Ka'],chorus:['Your love never fails, never lets go','Ƙaunarka ba ta kasawa, ba ta sake ni','From age to age Your goodness flows','Daga zamani zuwa zamani nagartarka tana gudana'],bridge:['When all around me fades away','Idan duk abin da ke kewaye da ni ya shuɗe','Your love will be my song always','Ƙaunarka za ta zama waƙata kullum'],solfa:['| d . r : m . s | l . s : m . r |','| f . s : l . s | m . r : d . - |','| s . l : d’ . t | l . s : m . r |','| f . m : r . d | d . r : d . - ||']},
  15:{title:'King of Glory',ha:'Sarkin Daukaka',progression:['1','4','1','5'],preProgression:['6m','4','2m','5'],bridgeProgression:['4','5','1','6m'],verse:['The heavens tell the wonder of Your name','Sammai suna bayyana al’ajabin Sunanka','All generations praise Your fame','Dukan tsararraki suna yabon ɗaukakarka'],pre:['We open wide the gates of praise','Mun buɗe ƙofofin yabo'],chorus:['King of glory, reign forever','Sarkin ɗaukaka, Ka yi mulki har abada','There is none like You, no other','Babu kamarka, babu wani kamar Ka'],bridge:['Lift up your heads, let praise arise','Ku ɗaga kawunanku, yabo ya tashi','The Lord of hosts is glorified','Ubangijin runduna ya sami ɗaukaka'],solfa:['| d . m : s . m | f . m : r . d |','| l, . d : r . m | f . s : s . - |','| s . l : d’ . t | l . s : m . r |','| f . m : r . d | d . r : d . - ||']},
  16:{title:'Grace Like Rain',ha:'Alherinka Kamar Ruwa',progression:['1','5','6m','4'],preProgression:['2m','4','5','1'],bridgeProgression:['6m','4','1','5'],verse:['Your grace came falling over me','Alherinka ya sauko a kaina','It washed the dust and set me free','Ya wanke ƙura, ya ’yantar da ni'],pre:['A thirsty heart receives Your stream','Zuciya mai ƙishirwa ta karɓi rafinka'],chorus:['Grace like rain, fall on my life','Alheri kamar ruwa, Ka sauko a rayuwata','Give me strength to walk in light','Ka ba ni ƙarfi in yi tafiya cikin haske'],bridge:['Let every dry heart bloom again','Bari kowace zuciya busasshiya ta sake toho','In Jesus there is life and rain','A cikin Yesu akwai rai da ruwa'],solfa:['| d . r : m . s | l . s : m . r |','| r . m : f . s | s . f : m . r |','| s . l : d’ . l | s . m : r . d |','| f . m : r . d | d . r : d . - ||']},
  17:{title:'My Ebenezer',ha:'Kai Ne Taimakona',progression:['1','4','2m','5'],preProgression:['6m','4','1','5'],bridgeProgression:['4','1','5','6m'],verse:['You brought me safely through the years','Ka kawo ni lafiya cikin shekaru','You turned my battles into prayers','Ka mayar da yaƙe-yaƙena addu’a'],pre:['Up to this day You helped me stand','Har zuwa yau Ka taimake ni in tsaya'],chorus:['My Ebenezer, God has helped me','Kai ne taimakona, Allah ya taimake ni','I will remember faithfully','Zan tuna da alherinka cikin aminci'],bridge:['If You have led me all this way','Da Ka jagorance ni har zuwa yau','I trust You for another day','Zan dogara gare Ka gobe ma'],solfa:['| d . r : m . s | s . m : r . d |','| f . m : r . d | r . m : s . - |','| s . l : s . m | f . m : r . d |','| l, . d : r . m | f . m : r . d ||']},
  18:{title:'Hallelujah Forever',ha:'Haleluya Har Abada',progression:['1','4','5','1'],preProgression:['2m','5','1','4'],bridgeProgression:['6m','4','1','5'],verse:['From morning light to evening shade','Daga hasken safe har inuwar yamma','Your praise will never fade away','Yabonka ba zai taɓa shuɗewa ba'],pre:['Our grateful voices rise as one','Muryoyin godiyarmu sun haɗu'],chorus:['Hallelujah forever, Jesus reigns','Haleluya har abada, Yesu yana mulki','All our praise belongs to Your name','Dukan yabonmu na Sunanka ne'],bridge:['Through every trial, through every year','Cikin kowace jarabawa da kowace shekara','Your kingdom stands, Your praise we bear','Mulkinsa yana nan, yabonka muke ɗauka'],solfa:['| d . m : s . l | s . m : r . d |','| f . m : r . d | r . m : s . - |','| s . s : l . s | m . f : s . - |','| f . m : r . d | d . r : d . - ||']},
  19:{title:'You Have Been Good',ha:'Ka Yi Mini Alheri',progression:['1','6m','2m','5'],preProgression:['4','5','1','6m'],bridgeProgression:['4','1','5','6m'],verse:['I count the blessings in my days','Ina ƙirga albarkun da Ka ba ni','Your hand has guided all my ways','Hannunka ya jagoranci hanyoyina'],pre:['My testimony starts with You','Shaidata tana farawa da Kai'],chorus:['You have been good, so good to me','Ka yi mini alheri, alheri mai yawa','My heart will sing eternally','Zuciyata za ta rera yabo har abada'],bridge:['In plenty and in need I say','Cikin yalwa da rashi zan ce','Your goodness follows me each day','Nagartarka tana biye da ni kullum'],solfa:['| d . r : m . s | l . s : m . r |','| f . s : l . s | m . r : d . - |','| s . l : d’ . t | l . s : m . r |','| f . m : r . d | d . r : d . - ||']},
  20:{title:'The Name Above All',ha:'Suna Mafi Girma',progression:['1','5','4','1'],preProgression:['6m','4','2m','5'],bridgeProgression:['4','5','1','6m'],verse:['At Your name the fearful find peace','A Sunanka masu tsoro suna samun salama','Your mighty love brings my heart release','Ƙaunarka mai iko ta ’yantar da zuciyata'],pre:['No other name can save like Yours','Babu wani suna mai ceto kamar naka'],chorus:['Jesus, the name above all names','Yesu, Suna mafi girma bisa dukkan sunaye','Forever worthy of our praise','Kai ka cancanci yabonmu har abada'],bridge:['Every knee will bow one day','Wata rana kowace gwiwa za ta rusuna','Every tongue Your praise will say','Kowane harshe zai furta yabonka'],solfa:['| d . m : s . l | s . m : r . d |','| l, . d : r . m | f . s : s . - |','| s . l : d’ . t | l . s : m . r |','| f . m : r . d | d . r : d . - ||']},
  21:{title:'My Heart Says Thank You',ha:'Zuciyata Na Godiya',progression:['1','4','6m','5'],preProgression:['2m','4','5','1'],bridgeProgression:['6m','4','1','5'],verse:['For every sunrise, thank You Lord','Saboda kowace fitowar rana, na gode ya Ubangiji','For daily bread and open doors','Saboda abincin yau da kullum da ƙofofin da Ka buɗe'],pre:['My gratitude is more than words','Godiya ta ta fi kalmomi yawa'],chorus:['My heart says thank You, Lord','Zuciyata tana cewa na gode, ya Ubangiji','You are the One I praise and adore','Kai ne wanda nake yabo da girmamawa'],bridge:['In every season I will sing','A kowane yanayi zan rera waƙa','Thanksgiving to my faithful King','Godiya ga Sarkina mai aminci'],solfa:['| d . r : m . s | l . s : m . r |','| f . m : r . d | r . m : s . - |','| s . l : d’ . l | s . m : r . d |','| f . m : r . d | d . r : d . - ||']},
  22:{title:'Jesus You Reign',ha:'Yesu Kai Ne Sarki',progression:['1','5','6m','4'],preProgression:['4','5','1','6m'],bridgeProgression:['2m','4','1','5'],verse:['The kingdoms rise and fade away','Mulkoki suna tashi su shuɗe','But You are Lord today and always','Amma Kai ne Ubangiji yau da kullum'],pre:['Your throne is firm, Your truth is sure','Kursiyinka tabbatacce ne, gaskiyarka tabbatacciya ce'],chorus:['Jesus, You reign over all','Yesu, Kai ne Sarki bisa duka','At Your feet the nations fall','Al’ummai suna rusunawa a ƙafafunka'],bridge:['Rule in our homes and in our land','Ka yi mulki a gidajenmu da ƙasarmu','We place our future in Your hand','Mun miƙa makomarmu a hannunka'],solfa:['| d . m : s . m | f . m : r . d |','| r . m : f . s | l . s : m . r |','| s . l : d’ . t | l . s : m . r |','| f . m : r . d | d . r : d . - ||']},
  23:{title:'My Redeemer',ha:'Mai Ceto Na',progression:['1','4','5','6m'],preProgression:['2m','4','1','5'],bridgeProgression:['4','5','6m','1'],verse:['You bought me back with saving love','Ka fanshe ni da ƙauna mai ceto','You are my hope from heaven above','Kai ne begena daga sama'],pre:['I stand in grace, no longer bound','Na tsaya cikin alheri, ba na cikin ɗauri'],chorus:['My Redeemer, You are near','Mai Cetona, Kana kusa','Your voice is stronger than my fear','Muryarka ta fi tsorona ƙarfi'],bridge:['I will proclaim Your victory','Zan yi shelar nasararka','Your saving love has rescued me','Ƙaunarka mai ceto ta cece ni'],solfa:['| d . r : m . s | s . m : r . d |','| f . m : r . d | r . m : s . - |','| s . l : d’ . t | l . s : m . r |','| f . m : r . d | d . r : d . - ||']},
  24:{title:'Victory Is Mine',ha:'Nasara Tawa Ce',progression:['1','4','1','5'],preProgression:['6m','4','2m','5'],bridgeProgression:['4','1','5','6m'],verse:['The battle is not mine alone','Yaƙin ba nawa kaɗai ba ne','The Lord of hosts has made me strong','Ubangijin runduna ya ƙarfafa ni'],pre:['I stand on every promise true','Na tsaya bisa kowace alƙawari tabbatacciya'],chorus:['Victory is mine through Jesus','Nasara tawa ce ta wurin Yesu','I will praise Him and be fearless','Zan yabe Shi ba tare da tsoro ba'],bridge:['When I am weak, His strength is shown','Idan na raunana, ƙarfinsa yana bayyana','The victory belongs to God alone','Nasara ta Allah ce kaɗai'],solfa:['| d . m : s . l | s . m : r . d |','| l, . d : r . m | f . m : r . d |','| s . s : l . s | m . r : d . - |','| f . m : r . d | d . r : d . - ||']},
  25:{title:'Holy Is Your Name',ha:'Mai Tsarki Ne Sunanka',progression:['1','4','5','1'],preProgression:['2m','5','1','4'],bridgeProgression:['6m','4','1','5'],verse:['Your holiness is bright as light','Tsarkinka yana haske kamar haske','Your truth guides every step I take','Gaskiyarka tana jagorantar kowace takawata'],pre:['We come with reverence and awe','Mun zo cikin girmamawa da tsoronka'],chorus:['Holy is Your name, O Lord','Mai tsarki ne Sunanka, ya Ubangiji','All creation sings in one accord','Dukan halitta suna rerawa tare'],bridge:['Let holiness shape all we do','Tsarki ya tsara duk abin da muke yi','Our lives belong completely to You','Rayuwarmu taka ce gaba ɗaya'],solfa:['| d . m : s . m | f . m : r . d |','| r . m : f . s | l . s : m . r |','| s . l : d’ . l | s . m : r . d |','| f . m : r . d | d . r : d . - ||']},
  26:{title:'I Will Sing Again',ha:'Zan Sake Raira Yabo',progression:['1','6m','4','5'],preProgression:['2m','4','5','1'],bridgeProgression:['4','1','5','6m'],verse:['The night was long, but dawn has come','Daren ya yi tsawo, amma gari ya waye','You gave me strength to carry on','Ka ba ni ƙarfi in ci gaba'],pre:['My tears have turned to songs of hope','Hawaye na sun koma waƙoƙin bege'],chorus:['I will sing again, I will praise','Zan sake raira waƙa, zan yi yabo','Your love has carried me through all my days','Ƙaunarka ta ɗauke ni cikin dukan kwanakin raina'],bridge:['A new song rises from my heart','Sabuwar waƙa ta tashi daga zuciyata','Your faithfulness gave me a start','Amincinka ya ba ni sabon farawa'],solfa:['| d . r : m . s | l . s : m . r |','| f . m : r . d | r . m : s . - |','| s . l : d’ . t | l . s : m . r |','| f . m : r . d | d . r : d . - ||']},
  27:{title:'Faithful Through the Years',ha:'Mai Aminci Har Abada',progression:['1','5','4','6m'],preProgression:['4','1','2m','5'],bridgeProgression:['6m','4','1','5'],verse:['You held my hand through changing days','Ka riƙe hannuna cikin sauyin kwanaki','Your steady love has led my ways','Ƙaunarka tabbatacciya ta jagoranci hanyoyina'],pre:['The years may pass, Your truth remains','Shekaru za su shuɗe, gaskiyarka tana nan'],chorus:['Faithful through the years, You are','Mai aminci cikin shekaru, Kai ne','My refuge, my hope, my morning star','Mafakata, begena, tauraron safiyata'],bridge:['From first breath to my final song','Daga numfashina na farko zuwa waƙata ta ƙarshe','Your faithful arms will hold me strong','Hannunka mai aminci zai riƙe ni da ƙarfi'],solfa:['| d . r : m . s | l . s : m . r |','| f . m : r . d | r . m : s . - |','| s . l : d’ . t | l . s : m . r |','| f . m : r . d | d . r : d . - ||']},
  28:{title:'You Are My Portion',ha:'Kai Ne Rabona',progression:['1','4','6m','5'],preProgression:['2m','5','1','4'],bridgeProgression:['4','1','5','6m'],verse:['When earthly treasures fade away','Idan dukiyar duniya ta shuɗe','Your presence is my wealth each day','Kasancewarka ita ce dukiyata kullum'],pre:['My cup is full because You stay','Kofina ya cika domin Kana tare da ni'],chorus:['You are my portion, You are enough','Kai ne rabona, Kai ka ishe ni','Your love is more than earthly stuff','Ƙaunarka ta fi dukiyar duniya'],bridge:['I choose Your way, I choose Your voice','Na zaɓi hanyarka, na zaɓi muryarka','In You alone my heart rejoices','A cikinka kaɗai zuciyata ke murna'],solfa:['| d . m : s . m | f . m : r . d |','| l, . d : r . m | f . s : s . - |','| s . l : d’ . l | s . m : r . d |','| f . m : r . d | d . r : d . - ||']},
  29:{title:'Shout to the King',ha:'Ku Yi Ihun Sarki',progression:['1','4','5','1'],preProgression:['6m','4','2m','5'],bridgeProgression:['4','5','1','6m'],verse:['Raise a shout, the Lord is good','Ku ɗaga murya, Ubangiji nagari ne','His mighty works are understood','Ayyukansa masu iko sun bayyana'],pre:['Let every nation join the sound','Bari kowace al’umma ta haɗa murya'],chorus:['Shout to the King, let praises ring','Ku yi ihun yabo ga Sarki','He is the Lord of everything','Shi ne Ubangijin komai'],bridge:['Clap your hands and lift your voice','Ku tafa hannuwa, ku ɗaga murya','In Jesus Christ we all rejoice','A cikin Yesu Almasihu muna murna'],solfa:['| d . m : s . l | s . m : r . d |','| f . m : r . d | r . m : s . - |','| s . s : l . s | m . f : s . - |','| f . m : r . d | d . r : d . - ||']},
  30:{title:'Peace in the Storm',ha:'Salama Cikin Guguwa',progression:['1','6m','4','5'],preProgression:['2m','4','1','5'],bridgeProgression:['4','1','5','6m'],verse:['The waves are loud, but You are near','Taguwar ruwa ta yi ƙara, amma Kana kusa','Your quiet word removes my fear','Maganarka mai natsuwa tana kore tsoro'],pre:['I fix my eyes upon Your face','Na kafa idanuna a kan fuskarka'],chorus:['Peace in the storm, hope in the night','Salama cikin guguwa, bege cikin dare','You hold my heart and guide my life','Kana riƙe zuciyata, Kana jagorantar rayuwata'],bridge:['Though winds may roar, I will stand','Ko iska ta yi ƙara, zan tsaya','My life is safe within Your hand','Rayuwata tana cikin amincin hannunka'],solfa:['| d . r : m . s | l . s : m . r |','| f . m : r . d | r . m : s . - |','| s . l : d’ . l | s . m : r . d |','| f . m : r . d | d . r : d . - ||']},
};

const SOLFA_DEGREES = ['d','r','m','f','s','l','t'];
function degreeToken(token:string): number {
  const match = token.match(/[1-7]/);
  return match ? Number(match[0]) - 1 : 0;
}
function solfaAt(degree:number, octave:'low'|'mid'|'high'='mid'):string {
  const index=((degree%7)+7)%7;
  const note=SOLFA_DEGREES[index];
  return octave==='low' ? note+',' : octave==='high' ? note+"'" : note;
}
function buildSatb(chords:string[]) {
  const voices = chords.map(token => {
    const root=degreeToken(token);
    return {soprano:solfaAt(root+4,'high'),alto:solfaAt(root+2),tenor:solfaAt(root),bass:solfaAt(root,'low')};
  });
  const render=(voice:'soprano'|'alto'|'tenor'|'bass') => {
    const bars:string[]=[];
    voices.forEach((v,index) => {
      const slot=index%4;
      if(slot===0) bars.push('|');
      bars[bars.length-1]+=' '+v[voice]+(slot%2===0?' .':' :');
      if(slot===3) bars[bars.length-1]+=' |';
    });
    return bars.join(' ');
  };
  return {sectionTitle:'Chorus SATB · chord-tone guide',rhythmAndBars:'One chord per beat-group: '+chords.join(' | ')+'. Sustain each chord for the band’s stated bar count.',soprano:render('soprano'),alto:render('alto'),tenor:render('tenor'),bass:render('bass')};
}
function makeSong(seed: SongSeed): SongArrangement {
  const special = SPECIAL_SONGS[seed.id];
  const p = special?.progression ?? progressionSets[(seed.id-11)%progressionSets.length];
  const title = special?.title ?? seed.en;
  const haTitle = special?.ha ?? seed.ha;
  const section = (label:string, chords:string[], note:string) => ({
    label,
    bars: Array.from({length:Math.ceil(chords.length/4)},(_,i)=>`| ${chords.slice(i*4,(i+1)*4).join('  ')} |`),
    playbackChords: chords,
    harmonicNote: note
  });
  const introProgression = [p[0], p[0], p[2] ?? p[1], p[3] ?? p[1]];
  const verseProgression = [...p];
  const chorusProgression = [p[0], p[2] ?? p[1], p[1], p[3] ?? p[0]];
  const instrumentalProgression = [p[0], p[2] ?? p[1], p[3] ?? p[0], p[1]];
  const endingProgression = [p[2] ?? p[0], p[3] ?? p[0], '1', '1'];
  const isMakossa = seed.style === 'Ethiopian Makossa' || seed.style === 'Ethiopian Gospel Worship';
  const isPraise = seed.style === 'Nigerian Praise' || seed.style === 'Nigerian Afro Gospel' || seed.style === 'African Highlife Gospel';
  const stepsPerBar = seed.meter === '6/8' ? 12 : 16;
  const drumPattern = seed.meter === '6/8'
    ? {
        kick: isMakossa ? [0, 6, 9] : [0, 6],
        snare: isPraise ? [3, 9] : [6],
        hiHat: [0, 2, 4, 6, 8, 10],
        conga: isMakossa ? [0, 3, 7, 10] : isPraise ? [2, 5, 8, 11] : [3, 9]
      }
    : {
        kick: isMakossa ? [0, 5, 8, 11, 14] : isPraise ? [0, 6, 8, 14] : [0, 8],
        snare: isMakossa ? [4, 12] : isPraise ? [4, 12, 15] : [4, 12],
        hiHat: isMakossa ? [0, 2, 3, 5, 6, 8, 10, 11, 13, 14] : [0, 2, 4, 6, 8, 10, 12, 14],
        conga: isMakossa ? [0, 3, 6, 10, 13] : isPraise ? [2, 6, 10, 14] : [0, 6, 10]
      };
  const grooveDescription = isMakossa
    ? 'Ethiopian Makossa pocket: syncopated bass ostinato, bright offbeat guitar, rolling hand percussion, and spacious choir responses.'
    : isPraise
      ? 'Nigerian praise pocket: driving kick, lively shaker/conga, syncopated guitar chops, and energetic call-and-response.'
      : 'Contemporary worship pocket: spacious pads, restrained verse dynamics, supportive bass, and a gradual full-band lift.';
  return {
    id: seed.id, slug: title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),
    title, artistOrTradition: 'Original G-Creative / G-Best Sound Songbook',
    attributionNote: 'Original G-Creative songbook composition and independent practice arrangement. Not a transcription of an existing commercial recording.',
    originalKeyStatus: 'Original practice arrangement; transpose with the Number System as needed.',
    practiceKey: 'G Major', style: seed.style, libraryCategory: seed.cat, bpm: seed.bpm,
    timeSignature: seed.meter,
    feelNote: `${seed.style} groove at ${seed.bpm} BPM. Build from a clear tonic pulse, sing the melody naturally, and let the choir answer the lead.`,
    originalLyrics: {
      language: 'Hausa & English (Original G-Creative lyrics)',
      translationNote: `Theme: ${haTitle} — ${title}.`,
      verse: [
        ...(special?.verse ?? [`When I remember all the good You've done, ${seed.en.toLowerCase()} shines in my heart`, `Ka nuna mini hanya, Ka rike hannuna, You have been with me from the start`, 'Even in the valley, Your light will lead me through', 'My life will tell the story of the wonders found in You'])
      ],
      preChorus: [
        ...(special?.pre ?? [`Kai ne mafakata, You are my song`, 'My hope is rising, my faith is strong'])
      ],
      chorus: [
        ...(special?.chorus ?? [`${seed.en}, we lift our voice to You`, `${seed.ha}, muna yabonKa da zuciya daya`, 'Hallelujah, Your goodness carries me', 'Forever and ever, Yours the glory be'])
      ],
      bridge: [
        ...(special?.bridge ?? ['Daga safe har dare, zan raira yabonKa', 'Yesterday, today, forever, You remain the same'])
      ]
    },
    sections: {
      intro: section('Intro (4 Chords)', introProgression, 'Establish the tonal centre with a short motif; add the groove in the second pass.'),
      verse: section('Verse (4 Chords)', verseProgression, 'Keep the texture light; let the lead vocal sit clearly above the rhythm section.'),
      preChorus: section('Pre-Chorus (8 Chords)', special?.preProgression ?? ['4','5','3m','6m','2m','1','4','5'], 'Increase dynamics and harmonic movement to build anticipation into the chorus.'),
      chorus: section('Chorus (4 Chords)', chorusProgression, 'Full band and choir enter; use a strong hook and resolve clearly to the tonic.'),
      bridge: section('Bridge (8 Chords)', special?.bridgeProgression ?? ['4','5','6m','5','4','2m','5','5'], 'Use lead-and-choir call-and-response; repeat and build toward the final chorus.'),
      instrumental: section('Instrumental (4 Chords)', instrumentalProgression, 'Let keyboard and guitar trade short melodic answers over the progression.'),
      ending: section('Ending (4 Chords)', endingProgression, 'Reduce the groove, resolve to 1, sustain the final chord, and release together.')
    },
    solfa: {
      meterGuide: `${seed.meter} | Number System referenced to G Major; transpose by moving the tonic.`,
      leadMelody: [
        { phraseLabel:'Verse L1', barSolfa:special?.solfa[0] ?? solfa[0], lyrics:'When I remember all the good You have done' },
        { phraseLabel:'Verse L2', barSolfa:special?.solfa[1] ?? solfa[1], lyrics:'Ka nuna mini hanya, Ka rike hannuna' },
        { phraseLabel:'Chorus L1', barSolfa:special?.solfa[2] ?? solfa[2], lyrics:seed.en },
        { phraseLabel:'Chorus L2', barSolfa:special?.solfa[3] ?? solfa[3], lyrics:seed.ha }
      ],
      satb: buildSatb(chorusProgression)
    },
    keyboard: {
      leftHand: {
        bassNotes:`Play the root (1/4/5 etc. as shown by each chord) around C2–C3; use root–fifth movement for ${chorusProgression.join('–')} and avoid dense low chords.`,
        octaves:'Double the root in octaves at phrase starts; add octave emphasis on the final chorus, not continuously.',
        walkingBass:isMakossa?'Use a repeating root–fifth–octave pickup cell; add short scale approaches before each chord change.':isPraise?'Use root–fifth–sixth–fifth movement and anticipate the next chord on the final eighth note.':'Hold roots in the verse; use a gentle 1–2–3–5 walk only at the ends of phrases.',
        chordInversions:'Keep the left hand to single roots or root–fifth shells; voice chord inversions in the right hand and retain common tones.'
      },
      rightHand: {
        pianoChords:`Verse: play ${verseProgression.join('–')} as broken 1–3–5 triads; chorus: use compact 1–3–5 or 3–5–1 inversions for ${chorusProgression.join('–')}.`,
        gospelVoicings:isMakossa?'Use bright close-position 1–3–5–6 or 3–5–6–1 voicings; accent offbeats and leave space for the lead vocal.':isPraise?'Use strong 1–3–5 triads, then add 6ths or 7ths on sustained chorus chords; keep chord attacks rhythmic and together.':'Use soft 1–3–5–7 or 3–5–7–2 voicings; resolve extensions smoothly and keep the verse sparse.',
        organFills:isMakossa?'Use short syncopated upper-register answers between vocal phrases; avoid filling over every lyric.':isPraise?'Use bright two-beat responses and brief pentatonic runs at the ends of chorus lines.':'Use slow swells and short 2–3–5 solfa answers after the lead vocal.',
        stringsAndPads:'Hold pad chords through pre-chorus and chorus; change with the harmony and reduce volume under the lead vocal.',
        passingChords:'Approach 1 with 2m7–5sus4–5; use 5/7 into 6m only when the melody supports the leading tone. Resolve every passing chord on the next strong beat.'
      }
    },
    band: {
      bass:{movement:`Anchor the roots of ${chorusProgression.join('–')}; use fifths and scale-wise approach notes into each change.`,rhythmicPattern:isMakossa?'Use a rolling two-bar ostinato with syncopated pickups; lock the kick and leave space for the lead.':isPraise?'Drive the tonic and dominant with anticipations into each chorus chord; lock tightly with kick and conga.':'Use sustained roots in the verse, then add measured passing notes into each chorus change.',nnsLine:`| ${chorusProgression.join('  ')} |`},
      guitar:{styleTechnique:isMakossa?'Bright, clean Makossa guitar: interlocking arpeggiated motifs, clipped offbeat chords, and short answering licks.':isPraise?'Energetic African praise guitar: tight offbeat chops, repeated rhythmic cells, and short pentatonic fills.':'Clean worship guitar: open chord voicings, volume swells, and restrained melodic responses.',rhythmChords:'Play light chord stabs on offbeats; avoid competing with the keyboard.',leadFills:`Answer the singer with short ${seed.style} pentatonic phrases; target chord tones from ${chorusProgression.join('–')}.`},
      drums:{grooveSummary:`${seed.bpm} BPM ${seed.meter}. ${grooveDescription}`,kick:'Anchor the main pulse and add pickups into section changes.',snare:'Use a clear backbeat; build intensity in the chorus.',hiHat:'Maintain steady subdivisions with accents matching the groove.',shakerAndConga:'Add shaker or conga for African movement without overcrowding.',tomsAndCymbals:'Use short tom fills and cymbal swells into the chorus.',stepsPerBar,patternSteps:drumPattern},
      choir:{satbBalance:'Begin in unison, then open into four-part harmony on the chorus.',chordToneAssignments:`Soprano sings the fifth above each chord root; alto sings the diatonic third; tenor supports the root in middle register; bass anchors the root one octave lower. Chord sequence: ${chorusProgression.join('–')}.`,callAndResponse:`Lead: "${special?.chorus[0] ?? seed.en}!" Choir: "${special?.chorus[1] ?? seed.ha}!"`,choirEnding:`Repeat “${special?.chorus[0] ?? seed.en}” twice; move together through ${endingProgression.join('–')}, sustain 1, and release all four parts together.`}
    }
  };
}

export const SONGS_PART_3: SongArrangement[] = SEEDS.map(makeSong);
