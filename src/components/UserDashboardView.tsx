import React, { useMemo, useState } from 'react';
import {
  Clock,
  GraduationCap,
  Heart,
  ListMusic,
  LogIn,
  Music2,
  Palette,
  Plus,
  Trash2,
} from 'lucide-react';
import { SONGS } from '../data/songs';
import { BUILT_IN_LEARNING_MATERIALS } from '../data/learningAndBooks';
import { APP_THEMES } from '../utils/themes';
import { PRACTICE_KEYS } from '../utils/musicEngine';
import {
  CmsSongRecord,
  LearningMaterialRecord,
  PracticeSession,
  ThemeId,
  ThemePreferences,
  UserPlaylist,
  UserSettings,
} from '../types/songbook';

interface UserDashboardViewProps {
  isSignedIn: boolean;
  userName: string;
  settings: UserSettings;
  cmsSongs: CmsSongRecord[];
  cmsLessons: LearningMaterialRecord[];
  playlists: UserPlaylist[];
  practiceSessions: PracticeSession[];
  onSignIn: () => Promise<void>;
  onOpenSongKey: (songKey: string) => void;
  onToggleFavorite: (songKey: string) => void;
  onPlayChord: (token: string) => void;
  onApplyThemeById: (themeId: ThemeId) => Promise<void>;
  onCreatePlaylist: (name: string, description: string) => Promise<void>;
  onDeletePlaylist: (playlistId: string) => Promise<void>;
  onLogPracticeSession: (
    songTitle: string,
    practiceKey: string,
    bpm: number,
    durationMinutes: number,
    notes: string
  ) => Promise<void>;
  onDeletePracticeSession: (sessionId: string) => Promise<void>;
  onUpdatePrefs: (prefs: ThemePreferences) => Promise<void>;
}

export const UserDashboardView: React.FC<UserDashboardViewProps> = ({
  isSignedIn,
  userName,
  settings,
  cmsSongs,
  cmsLessons,
  playlists,
  practiceSessions,
  onSignIn,
  onOpenSongKey,
  onToggleFavorite,
  onPlayChord,
  onApplyThemeById,
  onCreatePlaylist,
  onDeletePlaylist,
  onLogPracticeSession,
  onDeletePracticeSession,
}) => {
  const [newPlName, setNewPlName] = useState('');
  const [newPlDesc, setNewPlDesc] = useState('');
  const [plSaving, setPlSaving] = useState(false);

  const [sessionTitle, setSessionTitle] = useState(SONGS[0].title);
  const [sessionKey, setSessionKey] = useState(settings.practiceKey || 'G Major');
  const [sessionBpm, setSessionBpm] = useState(80);
  const [sessionDuration, setSessionDuration] = useState(20);
  const [sessionNotes, setSessionNotes] = useState('');
  const [sessionSaving, setSessionSaving] = useState(false);
  const [formMsg, setFormMsg] = useState<string | null>(null);

  const resolveSongTitle = (songKey: string) => {
    if (songKey.startsWith('builtin-')) {
      const id = Number(songKey.replace('builtin-', ''));
      const found = SONGS.find((s) => s.id === id);
      return found ? `${found.title} (${found.style})` : songKey;
    }
    if (songKey.startsWith('cms-')) {
      const id = songKey.replace('cms-', '');
      const found = cmsSongs.find((s) => s.id === id);
      return found ? `${found.title} (${found.libraryCategory})` : 'Saved Song';
    }
    return songKey;
  };

  const allLessons = useMemo(
    () => [...cmsLessons, ...BUILT_IN_LEARNING_MATERIALS],
    [cmsLessons]
  );

  const completedCount = allLessons.filter((l) =>
    settings.completedLessonIds.includes(l.id)
  ).length;
  const progressPct = allLessons.length
    ? Math.round((completedCount / allLessons.length) * 100)
    : 0;

  const handleCreatePlaylistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlName.trim()) return;
    setPlSaving(true);
    setFormMsg(null);
    try {
      await onCreatePlaylist(newPlName, newPlDesc);
      setNewPlName('');
      setNewPlDesc('');
    } catch (err) {
      setFormMsg(err instanceof Error ? err.message : 'Sign in to save playlists.');
    } finally {
      setPlSaving(false);
    }
  };

  const handleLogSessionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sessionTitle.trim()) return;
    setSessionSaving(true);
    setFormMsg(null);
    try {
      await onLogPracticeSession(
        sessionTitle,
        sessionKey,
        sessionBpm,
        sessionDuration,
        sessionNotes
      );
      setSessionNotes('');
    } catch (err) {
      setFormMsg(err instanceof Error ? err.message : 'Sign in to save practice sessions.');
    } finally {
      setSessionSaving(false);
    }
  };

  return (
    <section className="py-10 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[var(--gc-border)] pb-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-[var(--gc-text-muted)] mb-2">
            Musician Rehearsal Hub · {isSignedIn ? `Signed in as ${userName}` : 'Local Guest Workspace'}
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[var(--gc-text)]">
            User Practice Dashboard
          </h2>
          <p className="mt-2 text-sm text-[var(--gc-text-secondary)] max-w-2xl">
            Track recently opened songs, saved favourites, personal playlists, recently played chords, learning progress, practice logs, and recently used studio themes.
          </p>
        </div>

        {!isSignedIn && (
          <button
            type="button"
            onClick={() => void onSignIn()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In with Google to Sync Cloud</span>
          </button>
        )}
      </div>

      {formMsg && (
        <div className="p-3 rounded-lg border border-amber-400 bg-amber-500/10 text-xs text-[var(--gc-text)]">
          {formMsg}
        </div>
      )}

      {/* Top KPI Summary Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl border border-[var(--gc-border)] bg-[var(--gc-surface)]">
          <div className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)]">
            Favourite Songs
          </div>
          <div className="text-2xl font-serif font-semibold mt-1 tabular-nums">
            {settings.favoriteSongIds.length}
          </div>
        </div>
        <div className="p-5 rounded-xl border border-[var(--gc-border)] bg-[var(--gc-surface)]">
          <div className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)]">
            Learning Progress
          </div>
          <div className="text-2xl font-serif font-semibold mt-1 tabular-nums text-[var(--gc-accent)]">
            {progressPct}% ({completedCount}/{allLessons.length})
          </div>
        </div>
        <div className="p-5 rounded-xl border border-[var(--gc-border)] bg-[var(--gc-surface)]">
          <div className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)]">
            Personal Playlists
          </div>
          <div className="text-2xl font-serif font-semibold mt-1 tabular-nums">
            {playlists.length}
          </div>
        </div>
        <div className="p-5 rounded-xl border border-[var(--gc-border)] bg-[var(--gc-surface)]">
          <div className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)]">
            Saved Practice Logs
          </div>
          <div className="text-2xl font-serif font-semibold mt-1 tabular-nums">
            {practiceSessions.length}
          </div>
        </div>
      </div>

      {/* Row 1: Recently Opened & Favourite Songs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl border border-[var(--gc-border)] bg-[var(--gc-surface)]">
          <h3 className="text-lg font-serif font-semibold flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-[var(--gc-accent)]" />
            <span>Recently Opened Songs</span>
          </h3>
          {settings.recentSongIds.length === 0 ? (
            <p className="text-sm text-[var(--gc-text-muted)]">No songs opened yet.</p>
          ) : (
            <div className="divide-y divide-[var(--gc-border)]">
              {settings.recentSongIds.map((key) => (
                <div key={key} className="py-2.5 flex items-center justify-between gap-3">
                  <span className="text-sm font-medium truncate">{resolveSongTitle(key)}</span>
                  <button
                    type="button"
                    onClick={() => onOpenSongKey(key)}
                    className="px-3 py-1 rounded bg-[var(--gc-surface-alt)] text-xs font-medium hover:bg-[var(--gc-accent)] hover:text-[var(--gc-accent-fg)] cursor-pointer shrink-0"
                  >
                    Open
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 rounded-xl border border-[var(--gc-border)] bg-[var(--gc-surface)]">
          <h3 className="text-lg font-serif font-semibold flex items-center gap-2 mb-4">
            <Heart className="w-4 h-4 text-[var(--gc-accent)]" />
            <span>Favourite Songs</span>
          </h3>
          {settings.favoriteSongIds.length === 0 ? (
            <p className="text-sm text-[var(--gc-text-muted)]">
              Click "Save Favourite" on any song to pin it here.
            </p>
          ) : (
            <div className="divide-y divide-[var(--gc-border)]">
              {settings.favoriteSongIds.map((key) => (
                <div key={key} className="py-2.5 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenSongKey(key)}
                    className="text-sm font-medium text-left hover:underline truncate cursor-pointer"
                  >
                    {resolveSongTitle(key)}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(key)}
                    className="text-xs text-[var(--gc-text-muted)] hover:text-red-600 cursor-pointer shrink-0"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Row 2: Recently Played Chords & Recently Used Themes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl border border-[var(--gc-border)] bg-[var(--gc-surface)]">
          <h3 className="text-lg font-serif font-semibold flex items-center gap-2 mb-3">
            <Music2 className="w-4 h-4 text-[var(--gc-accent)]" />
            <span>Recently Played Chords ({settings.practiceKey})</span>
          </h3>
          <p className="text-xs text-[var(--gc-text-muted)] mb-3">
            Click any chord below to hear it immediately in {settings.practiceKey}.
          </p>
          <div className="flex flex-wrap gap-2">
            {settings.recentChords.map((chord, idx) => (
              <button
                key={`${chord}-${idx}`}
                type="button"
                onClick={() => onPlayChord(chord)}
                className="px-3 py-1.5 rounded-lg bg-[var(--gc-surface-alt)] border border-[var(--gc-border)] font-mono text-xs font-medium hover:bg-[var(--gc-accent)] hover:text-[var(--gc-accent-fg)] cursor-pointer"
              >
                {chord}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-xl border border-[var(--gc-border)] bg-[var(--gc-surface)]">
          <h3 className="text-lg font-serif font-semibold flex items-center gap-2 mb-3">
            <Palette className="w-4 h-4 text-[var(--gc-accent)]" />
            <span>Recently Used Themes</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {settings.recentThemes.map((tId) => {
              const pal = APP_THEMES.find((t) => t.id === tId);
              if (!pal) return null;
              const isCurrent = settings.themeId === tId;
              return (
                <button
                  key={tId}
                  type="button"
                  onClick={() => void onApplyThemeById(pal.id)}
                  className={`px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer ${
                    isCurrent
                      ? 'bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] border-[var(--gc-accent)]'
                      : 'bg-[var(--gc-surface-muted)] border-[var(--gc-border)] hover:border-[var(--gc-accent)]'
                  }`}
                >
                  {pal.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Row 3: Personal Playlists & Saved Practice Sessions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Playlists */}
        <div className="p-6 rounded-xl border border-[var(--gc-border)] bg-[var(--gc-surface)]">
          <h3 className="text-lg font-serif font-semibold flex items-center gap-2 mb-4">
            <ListMusic className="w-4 h-4 text-[var(--gc-accent)]" />
            <span>Personal Worship Playlists</span>
          </h3>

          <form onSubmit={handleCreatePlaylistSubmit} className="space-y-2.5 mb-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                required
                value={newPlName}
                onChange={(e) => setNewPlName(e.target.value)}
                placeholder="New playlist name (e.g. Sunday Praise)"
                className="px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
              />
              <input
                type="text"
                value={newPlDesc}
                onChange={(e) => setNewPlDesc(e.target.value)}
                placeholder="Notes (optional)"
                className="px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
              />
            </div>
            <button
              type="submit"
              disabled={plSaving || !isSignedIn}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] text-xs font-semibold disabled:opacity-50 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isSignedIn ? 'Create Playlist' : 'Sign In to Create Playlists'}</span>
            </button>
          </form>

          {playlists.length === 0 ? (
            <p className="text-xs text-[var(--gc-text-muted)]">
              No personal playlists saved yet.
            </p>
          ) : (
            <div className="space-y-3">
              {playlists.map((pl) => (
                <div
                  key={pl.id}
                  className="p-3.5 rounded-lg border border-[var(--gc-border)] bg-[var(--gc-surface-muted)]"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-semibold text-sm">{pl.name}</span>
                    <button
                      type="button"
                      onClick={() => void onDeletePlaylist(pl.id)}
                      className="text-xs text-red-600 hover:underline cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                  {pl.description && (
                    <p className="text-xs text-[var(--gc-text-muted)] mb-2">{pl.description}</p>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {pl.songKeys.length === 0 ? (
                      <span className="text-xs text-[var(--gc-text-muted)]">
                        Empty playlist — use "Add to Playlist" on any song.
                      </span>
                    ) : (
                      pl.songKeys.map((sk) => (
                        <button
                          key={sk}
                          type="button"
                          onClick={() => onOpenSongKey(sk)}
                          className="px-2 py-1 rounded bg-[var(--gc-surface)] border border-[var(--gc-border)] text-xs hover:border-[var(--gc-accent)] cursor-pointer"
                        >
                          {resolveSongTitle(sk)}
                        </button>
                      ))
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Practice Sessions */}
        <div className="p-6 rounded-xl border border-[var(--gc-border)] bg-[var(--gc-surface)]">
          <h3 className="text-lg font-serif font-semibold flex items-center gap-2 mb-4">
            <GraduationCap className="w-4 h-4 text-[var(--gc-accent)]" />
            <span>Saved Practice Sessions</span>
          </h3>

          <form onSubmit={handleLogSessionSubmit} className="space-y-2.5 mb-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input
                type="text"
                required
                value={sessionTitle}
                onChange={(e) => setSessionTitle(e.target.value)}
                placeholder="Song or exercise"
                className="sm:col-span-2 px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
              />
              <select
                value={sessionKey}
                onChange={(e) => setSessionKey(e.target.value)}
                className="px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
              >
                {PRACTICE_KEYS.map((k) => (
                  <option key={k.label} value={k.label}>
                    {k.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <input
                type="number"
                min={30}
                max={240}
                value={sessionBpm}
                onChange={(e) => setSessionBpm(Number(e.target.value))}
                placeholder="BPM"
                className="px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs tabular-nums"
              />
              <input
                type="number"
                min={1}
                max={300}
                value={sessionDuration}
                onChange={(e) => setSessionDuration(Number(e.target.value))}
                placeholder="Minutes"
                className="px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs tabular-nums"
              />
              <input
                type="text"
                value={sessionNotes}
                onChange={(e) => setSessionNotes(e.target.value)}
                placeholder="Practice notes..."
                className="col-span-2 px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
              />
            </div>
            <button
              type="submit"
              disabled={sessionSaving || !isSignedIn}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] text-xs font-semibold disabled:opacity-50 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isSignedIn ? 'Save Practice Session' : 'Sign In to Save Sessions'}</span>
            </button>
          </form>

          {practiceSessions.length === 0 ? (
            <p className="text-xs text-[var(--gc-text-muted)]">No saved sessions yet.</p>
          ) : (
            <div className="divide-y divide-[var(--gc-border)]">
              {practiceSessions.map((ses) => (
                <div key={ses.id} className="py-2.5 flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-medium">{ses.songTitle}</div>
                    <div className="text-xs text-[var(--gc-text-muted)] font-mono tabular-nums">
                      {ses.practiceKey} · {ses.bpm} BPM · {ses.durationMinutes} min
                    </div>
                    {ses.notes && (
                      <p className="text-xs text-[var(--gc-text-secondary)] mt-0.5">{ses.notes}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => void onDeletePracticeSession(ses.id)}
                    aria-label="Delete practice session"
                    className="p-1 text-[var(--gc-text-muted)] hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
