import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Heart,
  LogIn,
  LogOut,
  Palette,
  Plus,
  Printer,
  RotateCcw,
  Search,
  Shield,
  SlidersHorizontal,
  Square,
  Volume2,
} from 'lucide-react';
import { SONGS } from './data/songs';
import { BUILT_IN_SONG_LIBRARY_MAP } from './data/learningAndBooks';
import { useFirebase } from './context/FirebaseContext';
import { SongArrangementView } from './components/SongArrangementView';
import { CmsSongDetailView } from './components/CmsSongDetailView';
import { ProgressionLibraryView } from './components/ProgressionLibraryView';
import { LearningCenterView } from './components/LearningCenterView';
import { CustomBooksView } from './components/CustomBooksView';
import { ThemeSettingsView } from './components/ThemeSettingsView';
import { UserDashboardView } from './components/UserDashboardView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { InteractivePianoBar } from './components/InteractivePianoBar';
import { SongManagerModal } from './components/SongManagerModal';
import { PRACTICE_KEYS, gospelAudio } from './utils/musicEngine';
import { APP_THEMES } from './utils/themes';
import { CmsSongRecord, SONG_LIBRARY_CATEGORIES, ThemeId } from './types/songbook';

const HERO_IMAGE = '/src/assets/images/songbook_hero_grand_1796972400425.jpg';
const MANUSCRIPT_IMAGE = '/src/assets/images/choir_manuscript_still_1796972400373.jpg';

type AppWorkspaceView =
  | 'songs'
  | 'learning'
  | 'progressions'
  | 'books'
  | 'themes'
  | 'dashboard'
  | 'admin';

export default function App() {
  const {
    authReady,
    user,
    isAdmin,
    authError,
    signInWithGoogle,
    signOut,
    settings,
    updateThemePreferences,
    setPracticeKeyPref,
    toggleFavoriteSong,
    recordRecentSong,
    recordRecentChord,
    toggleLessonComplete,
    toggleBookmarkChapter,
    playlists,
    createPlaylist,
    toggleSongInPlaylist,
    deletePlaylist,
    practiceSessions,
    logPracticeSession,
    deletePracticeSession,
    cmsSongs,
    cmsProgressions,
    cmsLessons,
    cmsBooks,
    cmsCategories,
    adminUsers,
    saveSong,
    deleteSong,
    toggleSongPublished,
    saveProgression,
    deleteProgression,
    toggleProgressionPublished,
    saveLearningMaterial,
    deleteLearningMaterial,
    saveCustomBook,
    deleteCustomBook,
    saveCategory,
    deleteCategory,
    updateUserRole,
  } = useFirebase();

  const [activeView, setActiveView] = useState<AppWorkspaceView>('songs');
  const [selectedBuiltInId, setSelectedBuiltInId] = useState<number>(1);
  const [selectedCmsSongId, setSelectedCmsSongId] = useState<string | null>(null);
  const [songCategoryFilter, setSongCategoryFilter] = useState<string>('All');
  const [songSearch, setSongSearch] = useState<string>('');
  const [favoritesOnly, setFavoritesOnly] = useState<boolean>(false);
  const [viewAllSongs, setViewAllSongs] = useState(false);

  const [tempoOverride, setTempoOverride] = useState<number>(SONGS[0].bpm);
  const [activePlaybackId, setActivePlaybackId] = useState<string | null>(null);
  const [activeChordIndex, setActiveChordIndex] = useState<number | null>(null);
  const [lastChordToken, setLastChordToken] = useState<string | null>(null);
  const [midiConnected, setMidiConnected] = useState(false);

  const [songModalOpen, setSongModalOpen] = useState(false);
  const [editingSong, setEditingSong] = useState<CmsSongRecord | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [guideImgFailed, setGuideImgFailed] = useState(false);

  const practiceKeyLabel = settings.practiceKey || 'G Major';
  const practiceKeyObj = useMemo(
    () => PRACTICE_KEYS.find((k) => k.label === practiceKeyLabel) ?? PRACTICE_KEYS[0],
    [practiceKeyLabel]
  );

  const selectedBuiltInSong = useMemo(
    () => SONGS.find((s) => s.id === selectedBuiltInId) ?? SONGS[0],
    [selectedBuiltInId]
  );

  const selectedCmsSong = useMemo(
    () => cmsSongs.find((s) => s.id === selectedCmsSongId) ?? null,
    [cmsSongs, selectedCmsSongId]
  );

  useEffect(() => {
    if (!selectedCmsSong) {
      setTempoOverride(selectedBuiltInSong.bpm);
    }
  }, [selectedBuiltInSong.id, selectedBuiltInSong.bpm, selectedCmsSong]);

  useEffect(() => {
    return () => {
      gospelAudio.stop();
    };
  }, []);

  const extraSongCategories = useMemo(
    () => cmsCategories.filter((c) => c.section === 'song' && c.published).map((c) => c.name),
    [cmsCategories]
  );
  const extraProgressionCategories = useMemo(
    () =>
      cmsCategories
        .filter((c) => c.section === 'progression' && c.published)
        .map((c) => c.name),
    [cmsCategories]
  );
  const extraLearningCategories = useMemo(
    () =>
      cmsCategories.filter((c) => c.section === 'learning' && c.published).map((c) => c.name),
    [cmsCategories]
  );

  const allSongCategories = useMemo(
    () => Array.from(new Set([...SONG_LIBRARY_CATEGORIES, ...extraSongCategories])),
    [extraSongCategories]
  );

  const filteredBuiltInSongs = useMemo(() => {
    const q = songSearch.trim().toLowerCase();
    return SONGS.filter((song) => {
      const cats = BUILT_IN_SONG_LIBRARY_MAP[song.id] || [];
      if (songCategoryFilter !== 'All' && !cats.includes(songCategoryFilter as never)) {
        return false;
      }
      if (favoritesOnly && !settings.favoriteSongIds.includes(`builtin-${song.id}`)) {
        return false;
      }
      if (!q) return true;
      return (
        song.title.toLowerCase().includes(q) ||
        song.style.toLowerCase().includes(q) ||
        song.artistOrTradition.toLowerCase().includes(q)
      );
    });
  }, [songCategoryFilter, songSearch, favoritesOnly, settings.favoriteSongIds]);

  const filteredCmsSongs = useMemo(() => {
    const q = songSearch.trim().toLowerCase();
    return cmsSongs.filter((song) => {
      if (songCategoryFilter !== 'All' && song.libraryCategory !== songCategoryFilter) {
        return false;
      }
      if (favoritesOnly && !settings.favoriteSongIds.includes(`cms-${song.id}`)) {
        return false;
      }
      if (!q) return true;
      return (
        song.title.toLowerCase().includes(q) ||
        song.style.toLowerCase().includes(q) ||
        song.artistOrTradition.toLowerCase().includes(q)
      );
    });
  }, [cmsSongs, songCategoryFilter, songSearch, favoritesOnly, settings.favoriteSongIds]);

  const handleStopPlayback = () => {
    gospelAudio.stop();
    setActivePlaybackId(null);
    setActiveChordIndex(null);
  };

  const handleConnectMidi = async () => {
    const connected = await gospelAudio.connectMidi();
    setMidiConnected(connected);
  };

  const handleDisconnectMidi = () => {
    gospelAudio.disconnectMidi();
    setMidiConnected(false);
  };

  const handlePlayProgression = (id: string, chords: string[], bpm: number) => {
    setActivePlaybackId(id);
    setActiveChordIndex(0);
    gospelAudio.playProgression(
      chords,
      practiceKeyObj.rootSemitone,
      bpm,
      (stepIdx) => {
        setActiveChordIndex(stepIdx);
        if (chords[stepIdx]) setLastChordToken(chords[stepIdx]);
      },
      () => {
        setActivePlaybackId(null);
        setActiveChordIndex(null);
      }
    );
  };

  const handlePlaySingleChord = (token: string) => {
    gospelAudio.stop();
    setActivePlaybackId(null);
    setActiveChordIndex(null);
    setLastChordToken(token);
    gospelAudio.playChord(token, practiceKeyObj.rootSemitone, 1.15);
    void recordRecentChord(token);
  };

  const handleSelectBuiltInSong = (id: number) => {
    handleStopPlayback();
    setSelectedCmsSongId(null);
    setSelectedBuiltInId(id);
    setViewAllSongs(false);
    void recordRecentSong(`builtin-${id}`);
  };

  const handleSelectCmsSong = (id: string) => {
    handleStopPlayback();
    setSelectedCmsSongId(id);
    setViewAllSongs(false);
    void recordRecentSong(`cms-${id}`);
  };

  const handleOpenSongKey = (songKey: string) => {
    setActiveView('songs');
    if (songKey.startsWith('builtin-')) {
      const id = Number(songKey.replace('builtin-', ''));
      if (id >= 1 && id <= 110) handleSelectBuiltInSong(id);
    } else if (songKey.startsWith('cms-')) {
      handleSelectCmsSong(songKey.replace('cms-', ''));
    }
  };

  const handleApplyThemeById = async (themeId: ThemeId) => {
    const pal = APP_THEMES.find((t) => t.id === themeId);
    if (!pal) return;
    await updateThemePreferences({
      ...settings,
      themeId: pal.id,
      mode: pal.defaultMode,
      accentColor: pal.defaultAccent,
    });
  };

  const nnsReferenceTable = [
    { symbol: '1', quality: 'Major Tonic Triad', gRef: 'G–B–D', solfa: 'd – m – s' },
    { symbol: '1maj7', quality: 'Major 7th Tonic', gRef: 'G–B–D–F#', solfa: 'd – m – s – t' },
    { symbol: '1add9', quality: 'Major Add 9th', gRef: 'G–A–B–D', solfa: 'd – r – m – s' },
    { symbol: '2m / 2m7', quality: 'Supertonic Minor / 7th', gRef: 'A–C–E–(G)', solfa: 'r – f – l – (d\')' },
    { symbol: '3m / 3m7', quality: 'Mediant Minor / 7th', gRef: 'B–D–F#–(A)', solfa: 'm – s – t – (r\')' },
    { symbol: '4 / 4maj7', quality: 'Subdominant Major / 7th', gRef: 'C–E–G–(B)', solfa: 'f – l – d\' – (m\')' },
    { symbol: '5 / 5sus4', quality: 'Dominant / Suspended 4th', gRef: 'D–(F#/G)–A', solfa: 's – (t/d\') – r\'' },
    { symbol: '5/7', quality: 'Dominant over 7th in Bass', gRef: 'D / F# bass', solfa: 's chord / t, bass' },
    { symbol: '6m7 / 6m9', quality: 'Relative Minor 7th / 9th', gRef: 'E–G–B–D–(F#)', solfa: 'l – d\' – m\' – s\' – (t\')' },
    { symbol: '7dim', quality: 'Leading-Tone Diminished', gRef: 'F#–A–C', solfa: 't – r\' – f\'' },
  ];

  return (
    <div className="min-h-screen bg-[var(--gc-bg)] text-[var(--gc-text)] flex flex-col">
      {/* STRICT 3-ZONE TOP BAR CONTRACT */}
      <header className="sticky top-0 z-30 bg-[var(--gc-bg)]/95 backdrop-blur-sm border-b border-[var(--gc-border)]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-14 md:h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveView('songs');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-xl font-serif font-bold tracking-tight text-[var(--gc-text)] whitespace-nowrap shrink-0"
          >
            G-Creative
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--gc-text-muted)]">
            <button
              type="button"
              onClick={() => setActiveView('songs')}
              className={`hover:text-[var(--gc-accent)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'songs' ? 'text-[var(--gc-accent)] font-semibold' : ''
              }`}
            >
              Song Library
            </button>
            <button
              type="button"
              onClick={() => setActiveView('learning')}
              className={`hover:text-[var(--gc-accent)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'learning' ? 'text-[var(--gc-accent)] font-semibold' : ''
              }`}
            >
              Learning
            </button>
            <button
              type="button"
              onClick={() => setActiveView('progressions')}
              className={`hover:text-[var(--gc-accent)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'progressions' ? 'text-[var(--gc-accent)] font-semibold' : ''
              }`}
            >
              Progressions
            </button>
            <button
              type="button"
              onClick={() => setActiveView('books')}
              className={`hover:text-[var(--gc-accent)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'books' ? 'text-[var(--gc-accent)] font-semibold' : ''
              }`}
            >
              Books
            </button>
            <button
              type="button"
              onClick={() => setActiveView('dashboard')}
              className={`hover:text-[var(--gc-accent)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'dashboard' ? 'text-[var(--gc-accent)] font-semibold' : ''
              }`}
            >
              Dashboard
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Songbook</span>
            </button>
          </div>
        </div>
      </header>

      {/* WORKSPACE UTILITY RIBBON (Mobile Nav + Themes + Admin + Auth) */}
      <div className="border-b border-[var(--gc-border)] bg-[var(--gc-surface-alt)] no-print">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'songs', label: 'Song Library' },
                { id: 'learning', label: 'Learning Center' },
                { id: 'progressions', label: 'Progressions' },
                { id: 'books', label: 'Custom Books' },
                { id: 'themes', label: 'Themes' },
                { id: 'dashboard', label: 'User Dashboard' },
                { id: 'admin', label: 'Admin Console' },
              ] as { id: AppWorkspaceView; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveView(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeView === tab.id
                    ? 'bg-[var(--gc-surface)] text-[var(--gc-accent)] shadow-sm font-semibold'
                    : 'text-[var(--gc-text-secondary)] hover:text-[var(--gc-text)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveView('themes')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[var(--gc-border-strong)] bg-[var(--gc-surface)] text-xs font-medium text-[var(--gc-text)] hover:border-[var(--gc-accent)] cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5 text-[var(--gc-accent)]" />
              <span>{APP_THEMES.find((t) => t.id === settings.themeId)?.name || 'Themes'}</span>
            </button>

            {isAdmin && (
              <button
                type="button"
                onClick={() => setActiveView('admin')}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] text-xs font-semibold cursor-pointer"
              >
                <Shield className="w-3 h-3" />
                <span>Admin</span>
              </button>
            )}

            {authReady &&
              (user ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[var(--gc-text-secondary)] hidden sm:inline">
                    {user.displayName || user.email}
                  </span>
                  <button
                    type="button"
                    onClick={() => void signOut()}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--gc-border-strong)] bg-[var(--gc-surface)] text-xs font-medium cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[var(--gc-surface)] border border-[var(--gc-border-strong)] text-xs font-semibold text-[var(--gc-text)] hover:border-[var(--gc-accent)] cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5 text-[var(--gc-accent)]" />
                  <span>Sign In</span>
                </button>
              ))}
          </div>
        </div>
      </div>

      {authError && (
        <div className="max-w-7xl w-full mx-auto px-4 md:px-6 pt-4">
          <div className="p-3 rounded-lg border border-red-400 bg-red-500/10 text-xs text-red-700 dark:text-red-300">
            {authError}
          </div>
        </div>
      )}

      <main id="top" className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6">
        {/* HERO SECTION (Shown on primary Song Library view) */}
        {activeView === 'songs' && (
          <section className="py-8 md:py-12 border-b border-[var(--gc-border)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between py-1">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[var(--gc-text-muted)] mb-3">
                    G-Creative · G-Best Sound · Complete Music Studio
                  </p>
                  <h1 className="text-4xl md:text-5xl font-serif font-semibold text-[var(--gc-text)] tracking-tight leading-[1.12] text-balance">
                    Professional Gospel Songbook &amp; Chord Arranger
                  </h1>
                  <p className="mt-4 text-base text-[var(--gc-text-secondary)] leading-relaxed max-w-xl">
                    Complete arrangements uniting Ethiopian Gospel Worship, Ethiopian Makossa,
                    Nigerian Praise, Nigerian Afro Gospel, African Highlife Gospel, and Contemporary
                    Gospel—now with full CMS Song Management, Music Learning Center, Custom Books,
                    and 7 Studio Themes.
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 no-print">
                  <button
                    type="button"
                    onClick={() => {
                      if (!user) {
                        void signInWithGoogle();
                      } else {
                        setEditingSong(null);
                        setSongModalOpen(true);
                      }
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] text-sm font-medium rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{user ? 'Add New Song' : 'Sign In to Add Songs'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView('learning')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--gc-surface)] border border-[var(--gc-border-strong)] text-[var(--gc-text)] text-sm font-medium rounded-lg hover:border-[var(--gc-accent)] cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Open Learning Center</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-64 lg:h-full min-h-[280px] rounded-xl overflow-hidden border border-[var(--gc-border)] bg-[var(--gc-surface-alt)]">
                  {!heroImgFailed ? (
                    <img
                      src={HERO_IMAGE}
                      alt="Gospel music director playing grand piano with open rehearsal manuscript in sunlit studio"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                      <BookOpen className="w-10 h-10 text-[var(--gc-accent)] mb-3" />
                      <p className="font-serif text-xl">
                        G-Creative / G-Best Sound Rehearsal Studio
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 4-COLUMN SUMMARY STRIP */}
            <div className="mt-8 pt-6 border-t border-[var(--gc-border)] grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <div className="text-2xl font-serif font-semibold tabular-nums">
                  {SONGS.length + cmsSongs.length} Songs
                </div>
                <div className="text-xs text-[var(--gc-text-muted)] mt-1">
                  10 core arrangements + CMS library
                </div>
              </div>
              <div>
                <div className="text-2xl font-serif font-semibold text-[var(--gc-accent)]">
                  {practiceKeyLabel}
                </div>
                <div className="text-xs text-[var(--gc-text-muted)] mt-1">
                  Active transposition key (9 keys playable)
                </div>
              </div>
              <div>
                <div className="text-2xl font-serif font-semibold">11 Tracks</div>
                <div className="text-xs text-[var(--gc-text-muted)] mt-1">
                  Theory, keys, Solfa, bass, guitar &amp; drums
                </div>
              </div>
              <div>
                <div className="text-2xl font-serif font-semibold tabular-nums">
                  {110 + cmsProgressions.length} Progressions
                </div>
                <div className="text-xs text-[var(--gc-text-muted)] mt-1">
                  11 Gospel styles &amp; Jazz turnarounds
                </div>
              </div>
            </div>
          </section>
        )}

        {/* INTERACTIVE STAGE PIANO BAR (Available on Songs & Learning views) */}
        {(activeView === 'songs' || activeView === 'learning' || activeView === 'progressions') && (
          <div className="pt-6">
            <InteractivePianoBar
              practiceKeyLabel={practiceKeyLabel}
              rootSemitone={practiceKeyObj.rootSemitone}
              lastChordToken={lastChordToken}
              onPlayChordToken={handlePlaySingleChord}
            />
          </div>
        )}

        {/* VIEW 1: GOSPEL SONG LIBRARY & ARRANGER */}
        {activeView === 'songs' && (
          <section id="songbook" className="py-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-[var(--gc-text-muted)] mb-1">
                  Gospel Song Library · Nashville Number System &amp; Solfa
                </p>
                <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[var(--gc-text)]">
                  Gospel Song Library &amp; Band Arranger
                </h2>
              </div>

              {/* Rehearsal Controls */}
              <div className="flex flex-wrap items-center gap-3 p-3 bg-[var(--gc-surface-alt)] border border-[var(--gc-border)] rounded-xl no-print">
                <div className="flex items-center gap-2">
                  <label
                    htmlFor="practice-key-select"
                    className="text-xs font-medium text-[var(--gc-text-secondary)] whitespace-nowrap"
                  >
                    Practice Key:
                  </label>
                  <select
                    id="practice-key-select"
                    value={practiceKeyLabel}
                    onChange={(e) => {
                      handleStopPlayback();
                      void setPracticeKeyPref(e.target.value);
                    }}
                    className="bg-[var(--gc-surface)] border border-[var(--gc-border-strong)] rounded-md px-2.5 py-1.5 text-xs font-medium text-[var(--gc-text)] cursor-pointer"
                  >
                    {PRACTICE_KEYS.map((k) => (
                      <option key={k.label} value={k.label}>
                        {k.label}
                      </option>
                    ))}
                  </select>
                </div>

                {!viewAllSongs && !selectedCmsSong && (
                  <div className="flex items-center gap-2 pl-2 border-l border-[var(--gc-border-strong)]">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--gc-text-muted)]" />
                    <label
                      htmlFor="tempo-slider"
                      className="text-xs font-mono tabular-nums whitespace-nowrap"
                    >
                      Tempo: {tempoOverride} BPM
                    </label>
                    <input
                      id="tempo-slider"
                      type="range"
                      min={54}
                      max={142}
                      value={tempoOverride}
                      onChange={(e) => setTempoOverride(Number(e.target.value))}
                      className="w-24 accent-[var(--gc-accent)] cursor-pointer"
                    />
                    {tempoOverride !== selectedBuiltInSong.bpm && (
                      <button
                        type="button"
                        onClick={() => setTempoOverride(selectedBuiltInSong.bpm)}
                        title="Reset BPM"
                        className="p-1 text-[var(--gc-text-muted)] hover:text-[var(--gc-text)] cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}

                {activePlaybackId && (
                  <button
                    type="button"
                    onClick={handleStopPlayback}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[var(--gc-secondary)] text-white rounded-md text-xs font-medium cursor-pointer"
                  >
                    <Square className="w-3 h-3 fill-current" />
                    <span>Stop Audio</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    handleStopPlayback();
                    setSelectedCmsSongId(null);
                    setViewAllSongs((prev) => !prev);
                  }}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                    viewAllSongs
                      ? 'bg-[var(--gc-accent)] text-[var(--gc-accent-fg)]'
                      : 'bg-[var(--gc-surface)] border border-[var(--gc-border-strong)] text-[var(--gc-text)]'
                  }`}
                >
                  {viewAllSongs ? 'Single Song View' : 'View All 10 Songs'}
                </button>
              </div>
            </div>

            {/* Song Search, Category Filter & Favourites Filter */}
            <div className="mb-6 space-y-3 no-print">
              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-[var(--gc-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={songSearch}
                    onChange={(e) => setSongSearch(e.target.value)}
                    placeholder="Search songs by title, style, or artist..."
                    className="w-full pl-10 pr-4 py-2 bg-[var(--gc-surface)] border border-[var(--gc-border-strong)] rounded-lg text-sm text-[var(--gc-text)]"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setFavoritesOnly((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer ${
                      favoritesOnly
                        ? 'bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] border-[var(--gc-accent)]'
                        : 'bg-[var(--gc-surface)] border-[var(--gc-border-strong)] text-[var(--gc-text)]'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${favoritesOnly ? 'fill-current' : ''}`} />
                    <span>Favourites Only ({settings.favoriteSongIds.length})</span>
                  </button>

                  {user && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingSong(null);
                        setSongModalOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] text-xs font-semibold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Song</span>
                    </button>
                  )}
                </div>
              </div>

              {/* 8 Gospel Song Library Category Tabs */}
              <div className="flex flex-wrap gap-1.5 p-1.5 bg-[var(--gc-surface-alt)] border border-[var(--gc-border)] rounded-lg">
                <button
                  type="button"
                  onClick={() => setSongCategoryFilter('All')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                    songCategoryFilter === 'All'
                      ? 'bg-[var(--gc-surface)] text-[var(--gc-text)] shadow-sm font-semibold'
                      : 'text-[var(--gc-text-muted)]'
                  }`}
                >
                  All Songs
                </button>
                {allSongCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSongCategoryFilter(cat)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                      songCategoryFilter === cat
                        ? 'bg-[var(--gc-surface)] text-[var(--gc-accent)] shadow-sm font-semibold'
                        : 'text-[var(--gc-text-muted)]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Song Selector Grid (Built-in 10 + CMS Songs) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 mb-8 no-print">
              {filteredBuiltInSongs.map((song) => {
                const isSelected = !viewAllSongs && !selectedCmsSong && selectedBuiltInId === song.id;
                return (
                  <button
                    key={song.id}
                    type="button"
                    onClick={() => handleSelectBuiltInSong(song.id)}
                    className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--gc-accent)] border-[var(--gc-accent)] text-[var(--gc-accent-fg)]'
                        : 'bg-[var(--gc-surface)] border-[var(--gc-border)] text-[var(--gc-text)] hover:border-[var(--gc-accent)]'
                    }`}
                  >
                    <div
                      className={`text-[11px] font-mono tabular-nums mb-1 ${
                        isSelected ? 'opacity-80' : 'text-[var(--gc-text-muted)]'
                      }`}
                    >
                      {String(song.id).padStart(2, '0')} · {song.bpm} BPM · {song.timeSignature}
                    </div>
                    <div className="text-sm font-serif font-semibold truncate">{song.title}</div>
                    <div
                      className={`text-xs truncate mt-0.5 ${
                        isSelected ? 'opacity-85' : 'text-[var(--gc-text-muted)]'
                      }`}
                    >
                      {song.style}
                    </div>
                  </button>
                );
              })}

              {filteredCmsSongs.map((cms) => {
                const isSelected = selectedCmsSong?.id === cms.id;
                return (
                  <button
                    key={cms.id}
                    type="button"
                    onClick={() => handleSelectCmsSong(cms.id)}
                    className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--gc-accent)] border-[var(--gc-accent)] text-[var(--gc-accent-fg)]'
                        : 'bg-[var(--gc-surface)] border-[var(--gc-border)] text-[var(--gc-text)] hover:border-[var(--gc-accent)]'
                    }`}
                  >
                    <div
                      className={`text-[11px] font-mono tabular-nums mb-1 ${
                        isSelected ? 'opacity-80' : 'text-[var(--gc-text-muted)]'
                      }`}
                    >
                      CMS · {cms.bpm} BPM · {cms.published ? 'Published' : 'Draft'}
                    </div>
                    <div className="text-sm font-serif font-semibold truncate">{cms.title}</div>
                    <div
                      className={`text-xs truncate mt-0.5 ${
                        isSelected ? 'opacity-85' : 'text-[var(--gc-text-muted)]'
                      }`}
                    >
                      {cms.libraryCategory}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Song Arrangement */}
            <div id="band-arrangement" className="space-y-12">
              {selectedCmsSong ? (
                <CmsSongDetailView
                  song={selectedCmsSong}
                  practiceKeyLabel={practiceKeyLabel}
                  isFavorite={settings.favoriteSongIds.includes(`cms-${selectedCmsSong.id}`)}
                  canEdit={Boolean(user && (isAdmin || selectedCmsSong.authorUid === user.uid))}
                  playlists={playlists}
                  activePlaybackId={activePlaybackId}
                  activeChordIndex={activeChordIndex}
                  onToggleFavorite={() => void toggleFavoriteSong(`cms-${selectedCmsSong.id}`)}
                  onTogglePlaylistSong={(plId, sk) => void toggleSongInPlaylist(plId, sk)}
                  onEdit={() => {
                    setEditingSong(selectedCmsSong);
                    setSongModalOpen(true);
                  }}
                  onDeleteConfirm={async () => {
                    await deleteSong(selectedCmsSong.id);
                    setSelectedCmsSongId(null);
                  }}
                  onPlayChords={handlePlayProgression}
                  onStopPlayback={handleStopPlayback}
                  onPlaySingleChord={handlePlaySingleChord}
                />
              ) : viewAllSongs ? (
                SONGS.map((song, idx) => (
                  <div key={song.id} className={idx > 0 ? 'print-break-before' : ''}>
                    <SongArrangementView
                      song={song}
                      practiceKeyLabel={practiceKeyLabel}
                      activePlaybackId={activePlaybackId}
                      activeChordIndex={activeChordIndex}
                      tempoOverride={song.bpm}
                      isFavorite={settings.favoriteSongIds.includes(`builtin-${song.id}`)}
                      playlists={playlists}
                      onToggleFavorite={(sk) => void toggleFavoriteSong(sk)}
                      onTogglePlaylistSong={(plId, sk) => void toggleSongInPlaylist(plId, sk)}
                      onPlaySection={handlePlayProgression}
                      onStopPlayback={handleStopPlayback}
                      onPlaySingleChord={handlePlaySingleChord}
                      midiConnected={midiConnected}
                      onConnectMidi={() => void handleConnectMidi()}
                      onDisconnectMidi={handleDisconnectMidi}
                    />
                  </div>
                ))
              ) : (
                <SongArrangementView
                  song={selectedBuiltInSong}
                  practiceKeyLabel={practiceKeyLabel}
                  activePlaybackId={activePlaybackId}
                  activeChordIndex={activeChordIndex}
                  tempoOverride={tempoOverride}
                  isFavorite={settings.favoriteSongIds.includes(
                    `builtin-${selectedBuiltInSong.id}`
                  )}
                  playlists={playlists}
                  onToggleFavorite={(sk) => void toggleFavoriteSong(sk)}
                  onTogglePlaylistSong={(plId, sk) => void toggleSongInPlaylist(plId, sk)}
                  onPlaySection={handlePlayProgression}
                  onStopPlayback={handleStopPlayback}
                  onPlaySingleChord={handlePlaySingleChord}
                      midiConnected={midiConnected}
                      onConnectMidi={() => void handleConnectMidi()}
                      onDisconnectMidi={handleDisconnectMidi}
                />
              )}
            </div>

            {/* Notation Reference Guide */}
            <section id="notation-guide" className="py-14 mt-12 border-t border-[var(--gc-border)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-5">
                  <div className="h-72 lg:h-full min-h-[300px] rounded-xl overflow-hidden border border-[var(--gc-border)] bg-[var(--gc-surface-alt)]">
                    {!guideImgFailed ? (
                      <img
                        src={MANUSCRIPT_IMAGE}
                        alt="Open music theory book showing notation beside monitor headphones and fountain pen"
                        referrerPolicy="no-referrer"
                        onError={() => setGuideImgFailed(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-8">
                        <p className="font-serif text-lg">
                          Nashville Number System &amp; Tonic Sol-fa Reference
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-7 bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-6 md:p-8">
                  <p className="text-xs uppercase tracking-widest text-[var(--gc-text-muted)] mb-1">
                    Director Reference
                  </p>
                  <h2 className="text-2xl md:text-3xl font-serif font-semibold mb-3">
                    Nashville Number System &amp; Tonic Sol-fa Guide
                  </h2>
                  <p className="text-sm text-[var(--gc-text-secondary)] leading-relaxed mb-6">
                    Click any chord row below to hear its exact voicing in{' '}
                    <strong className="font-semibold text-[var(--gc-accent)]">
                      {practiceKeyLabel}
                    </strong>
                    .
                  </p>

                  <div className="overflow-x-auto border border-[var(--gc-border)] rounded-lg">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-[var(--gc-surface-muted)] border-b border-[var(--gc-border)] text-xs uppercase tracking-wider text-[var(--gc-text-muted)]">
                          <th className="py-2.5 px-4 font-semibold">Number</th>
                          <th className="py-2.5 px-4 font-semibold">Chord Quality</th>
                          <th className="py-2.5 px-4 font-semibold">G Major Reference</th>
                          <th className="py-2.5 px-4 font-semibold">Tonic Sol-fa</th>
                          <th className="py-2.5 px-4 font-semibold text-right no-print">Listen</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--gc-border)]">
                        {nnsReferenceTable.map((row) => (
                          <tr key={row.symbol} className="hover:bg-[var(--gc-surface-muted)]">
                            <td className="py-2.5 px-4 font-mono font-semibold text-[var(--gc-accent)]">
                              {row.symbol}
                            </td>
                            <td className="py-2.5 px-4">{row.quality}</td>
                            <td className="py-2.5 px-4 font-mono text-xs text-[var(--gc-text-muted)]">
                              {row.gRef}
                            </td>
                            <td className="py-2.5 px-4 font-mono text-xs text-[var(--gc-text-secondary)]">
                              {row.solfa}
                            </td>
                            <td className="py-2.5 px-4 text-right no-print">
                              <button
                                type="button"
                                onClick={() => handlePlaySingleChord(row.symbol.split(' / ')[0])}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[var(--gc-surface-alt)] text-xs font-medium hover:bg-[var(--gc-accent)] hover:text-[var(--gc-accent-fg)] cursor-pointer"
                              >
                                <Volume2 className="w-3 h-3" />
                                <span>Hear</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>
          </section>
        )}

        {/* VIEW 2: MUSIC LEARNING CENTER */}
        {activeView === 'learning' && (
          <LearningCenterView
            practiceKeyLabel={practiceKeyLabel}
            cmsLessons={cmsLessons}
            extraCategories={extraLearningCategories}
            completedLessonIds={settings.completedLessonIds}
            activePlaybackId={activePlaybackId}
            activeChordIndex={activeChordIndex}
            onToggleLessonComplete={(id) => void toggleLessonComplete(id)}
            onPlayChords={handlePlayProgression}
            onStopPlayback={handleStopPlayback}
            onPlaySingleChord={handlePlaySingleChord}
          />
        )}

        {/* VIEW 3: 110+ GOSPEL PROGRESSIONS LIBRARY */}
        {activeView === 'progressions' && (
          <ProgressionLibraryView
            practiceKeyLabel={practiceKeyLabel}
            activePlaybackId={activePlaybackId}
            activeChordIndex={activeChordIndex}
            cmsProgressions={cmsProgressions}
            extraCategories={extraProgressionCategories}
            onPlayProgression={handlePlayProgression}
            onStopPlayback={handleStopPlayback}
            onPlaySingleChord={handlePlaySingleChord}
          />
        )}

        {/* VIEW 4: CUSTOM SONGBOOK & THEORY BOOKS */}
        {activeView === 'books' && (
          <CustomBooksView
            practiceKeyLabel={practiceKeyLabel}
            cmsBooks={cmsBooks}
            bookmarkedChapters={settings.bookmarkedChapters}
            activePlaybackId={activePlaybackId}
            onToggleBookmark={(key) => void toggleBookmarkChapter(key)}
            onPlayChords={handlePlayProgression}
            onStopPlayback={handleStopPlayback}
          />
        )}

        {/* VIEW 5: THEME SETTINGS */}
        {activeView === 'themes' && (
          <ThemeSettingsView
            currentPrefs={{
              themeId: settings.themeId,
              mode: settings.mode,
              accentColor: settings.accentColor,
              fontSize: settings.fontSize,
              fontFamily: settings.fontFamily,
            }}
            isSignedIn={Boolean(user)}
            onSavePreferences={updateThemePreferences}
          />
        )}

        {/* VIEW 6: USER DASHBOARD */}
        {activeView === 'dashboard' && (
          <UserDashboardView
            isSignedIn={Boolean(user)}
            userName={user?.displayName || user?.email || 'Musician'}
            settings={settings}
            cmsSongs={cmsSongs}
            cmsLessons={cmsLessons}
            playlists={playlists}
            practiceSessions={practiceSessions}
            onSignIn={signInWithGoogle}
            onOpenSongKey={handleOpenSongKey}
            onToggleFavorite={(sk) => void toggleFavoriteSong(sk)}
            onPlayChord={handlePlaySingleChord}
            onApplyThemeById={handleApplyThemeById}
            onCreatePlaylist={createPlaylist}
            onDeletePlaylist={deletePlaylist}
            onLogPracticeSession={logPracticeSession}
            onDeletePracticeSession={deletePracticeSession}
            onUpdatePrefs={updateThemePreferences}
          />
        )}

        {/* VIEW 7: ADMIN DASHBOARD */}
        {activeView === 'admin' && (
          <AdminDashboardView
            isSignedIn={Boolean(user)}
            isAdmin={isAdmin}
            userEmail={user?.email || null}
            cmsSongs={cmsSongs}
            cmsProgressions={cmsProgressions}
            cmsLessons={cmsLessons}
            cmsBooks={cmsBooks}
            cmsCategories={cmsCategories}
            adminUsers={adminUsers}
            onSignIn={signInWithGoogle}
            onOpenAddSongModal={() => {
              setEditingSong(null);
              setSongModalOpen(true);
            }}
            onOpenEditSongModal={(s) => {
              setEditingSong(s);
              setSongModalOpen(true);
            }}
            onDeleteSong={deleteSong}
            onToggleSongPublished={toggleSongPublished}
            onSaveProgression={saveProgression}
            onDeleteProgression={deleteProgression}
            onToggleProgressionPublished={toggleProgressionPublished}
            onSaveLesson={saveLearningMaterial}
            onDeleteLesson={deleteLearningMaterial}
            onSaveBook={saveCustomBook}
            onDeleteBook={deleteCustomBook}
            onSaveCategory={saveCategory}
            onDeleteCategory={deleteCategory}
            onUpdateUserRole={updateUserRole}
          />
        )}
      </main>

      {songModalOpen && (
        <SongManagerModal
          initialSong={editingSong}
          isAdmin={isAdmin}
          availableCategories={extraSongCategories}
          onClose={() => {
            setSongModalOpen(false);
            setEditingSong(null);
          }}
          onSave={saveSong}
        />
      )}

      <footer className="border-t border-[var(--gc-border)] bg-[var(--gc-surface-alt)] py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--gc-text-muted)]">
          <div>
            <strong className="font-serif text-sm text-[var(--gc-text)]">
              G-CREATIVE · G-BEST SOUND
            </strong>{' '}
            · Complete Gospel Songbook, Learning Center, Themes &amp; Arranger
          </div>
          <div>Practice Key: {practiceKeyLabel} · Pure Nashville Number System &amp; SATB Solfa</div>
        </div>
      </footer>
    </div>
  );
}
