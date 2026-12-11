import React, { useMemo, useState } from 'react';
import {
  Edit3,
  ExternalLink,
  Heart,
  ListPlus,
  Play,
  Square,
  Trash2,
} from 'lucide-react';
import { CmsSongRecord, UserPlaylist } from '../types/songbook';

interface CmsSongDetailViewProps {
  song: CmsSongRecord;
  practiceKeyLabel: string;
  isFavorite: boolean;
  canEdit: boolean;
  playlists: UserPlaylist[];
  activePlaybackId: string | null;
  activeChordIndex: number | null;
  onToggleFavorite: () => void;
  onTogglePlaylistSong: (playlistId: string, songKey: string) => void;
  onEdit: () => void;
  onDeleteConfirm: () => Promise<void>;
  onPlayChords: (id: string, chords: string[], bpm: number) => void;
  onStopPlayback: () => void;
  onPlaySingleChord: (token: string) => void;
}

function extractNnsTokens(text: string): string[] {
  const matches = text.match(/\b[b#]?[1-7](?:maj7|add9|sus4|sus2|dim7|dim|m9|m7|m6|m|6|7|9)?(?:\/[b#]?[1-7][#]?)?\b/g);
  return matches ? matches.slice(0, 32) : ['1add9', '5/7', '6m7', '4maj7'];
}

export const CmsSongDetailView: React.FC<CmsSongDetailViewProps> = ({
  song,
  practiceKeyLabel,
  isFavorite,
  canEdit,
  playlists,
  activePlaybackId,
  activeChordIndex,
  onToggleFavorite,
  onTogglePlaylistSong,
  onEdit,
  onDeleteConfirm,
  onPlayChords,
  onStopPlayback,
  onPlaySingleChord,
}) => {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [showPlaylistMenu, setShowPlaylistMenu] = useState(false);
  const songKey = `cms-${song.id}`;

  const extractedChords = useMemo(
    () => extractNnsTokens(song.chordSheetText || ''),
    [song.chordSheetText]
  );

  const playbackId = `cms-song-${song.id}`;
  const isPlaying = activePlaybackId === playbackId;

  return (
    <article className="bg-[var(--gc-surface)] text-[var(--gc-text)] border border-[var(--gc-border)] rounded-xl overflow-hidden">
      <div className="p-6 md:p-10 border-b border-[var(--gc-border)] bg-[var(--gc-surface-muted)]">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider text-[var(--gc-text-muted)]">
            <span>{song.libraryCategory}</span>
            <span aria-hidden="true">·</span>
            <span>{song.style}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {song.bpm} BPM ({song.timeSignature})
            </span>
            <span aria-hidden="true">·</span>
            <span>{song.published ? 'Published' : 'Personal Draft'}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 no-print">
            <button
              type="button"
              onClick={onToggleFavorite}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                isFavorite
                  ? 'bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] border-[var(--gc-accent)]'
                  : 'border-[var(--gc-border)] bg-[var(--gc-surface)] hover:border-[var(--gc-accent)]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} />
              <span>{isFavorite ? 'Saved' : 'Favourite'}</span>
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowPlaylistMenu((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--gc-border)] bg-[var(--gc-surface)] text-xs font-medium hover:border-[var(--gc-accent)] cursor-pointer"
              >
                <ListPlus className="w-3.5 h-3.5" />
                <span>Playlist</span>
              </button>
              {showPlaylistMenu && (
                <div className="absolute right-0 mt-1.5 w-60 bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-lg p-2 z-20 shadow-lg">
                  {playlists.length === 0 ? (
                    <p className="text-xs text-[var(--gc-text-muted)] p-2">
                      Create a playlist in the User Dashboard or Song Library first.
                    </p>
                  ) : (
                    playlists.map((pl) => {
                      const added = pl.songKeys.includes(songKey);
                      return (
                        <button
                          key={pl.id}
                          type="button"
                          onClick={() => onTogglePlaylistSong(pl.id, songKey)}
                          className="w-full text-left px-2.5 py-1.5 rounded text-xs hover:bg-[var(--gc-surface-alt)] flex items-center justify-between cursor-pointer"
                        >
                          <span className="truncate">{pl.name}</span>
                          <span className="font-mono text-[11px] text-[var(--gc-accent)]">
                            {added ? 'Added' : '+ Add'}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              )}
            </div>

            {canEdit && (
              <>
                <button
                  type="button"
                  onClick={onEdit}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--gc-border)] bg-[var(--gc-surface)] text-xs font-medium hover:border-[var(--gc-accent)] cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-400/60 text-red-700 dark:text-red-300 text-xs font-medium hover:bg-red-500/10 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </>
            )}
          </div>
        </div>

        <h2 className="text-3xl md:text-4xl font-serif font-semibold tracking-tight">
          {song.title}
        </h2>
        <p className="mt-1.5 text-base text-[var(--gc-text-secondary)]">
          {song.artistOrTradition}
        </p>

        {confirmDelete && (
          <div className="mt-4 p-4 rounded-lg border border-red-400 bg-red-500/10 flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-medium">
              Delete "{song.title}" permanently from the database?
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="px-3 py-1.5 rounded border border-[var(--gc-border)] bg-[var(--gc-surface)] text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void onDeleteConfirm()}
                className="px-3 py-1.5 rounded bg-red-700 text-white text-xs font-semibold cursor-pointer"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        )}

        <dl className="mt-6 pt-5 border-t border-[var(--gc-border)] grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)]">
              Original Key Status
            </dt>
            <dd className="font-medium mt-0.5">{song.originalKeyStatus || 'Practice Arrangement'}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)]">
              Practice / Audition Key
            </dt>
            <dd className="font-semibold text-[var(--gc-accent)] mt-0.5">
              {practiceKeyLabel} (Chart Base: {song.practiceKey})
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)]">
              Audio Reference
            </dt>
            <dd className="mt-0.5">
              {song.audioReferenceUrl ? (
                <a
                  href={song.audioReferenceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--gc-accent)] hover:underline text-xs font-medium"
                >
                  <span>Open Reference Link</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ) : (
                <span className="text-[var(--gc-text-muted)] text-xs">
                  Built-in chord synthesizer enabled below
                </span>
              )}
            </dd>
          </div>
        </dl>
      </div>

      {/* Chord Sheet & Live Playback */}
      <section className="p-6 md:p-10 border-b border-[var(--gc-border)]">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <h3 className="text-2xl font-serif font-semibold">
            Nashville Number System Chord Sheet
          </h3>
          <button
            type="button"
            onClick={() =>
              isPlaying
                ? onStopPlayback()
                : onPlayChords(playbackId, extractedChords, song.bpm)
            }
            className="no-print inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] text-xs font-semibold cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current" />
                <span>Stop Sequence</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Play Song Chords</span>
              </>
            )}
          </button>
        </div>

        <pre className="p-4 rounded-lg border border-[var(--gc-border)] bg-[var(--gc-surface-muted)] font-mono text-sm whitespace-pre-wrap overflow-x-auto mb-4">
          {song.chordSheetText || 'No chord sheet entered yet.'}
        </pre>

        <div className="flex flex-wrap gap-1.5 no-print">
          {extractedChords.map((token, idx) => (
            <button
              key={`${token}-${idx}`}
              type="button"
              onClick={() => onPlaySingleChord(token)}
              className={`px-2.5 py-1 rounded text-xs font-mono cursor-pointer ${
                isPlaying && activeChordIndex === idx
                  ? 'bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] font-semibold'
                  : 'bg-[var(--gc-surface-alt)] text-[var(--gc-text)] hover:bg-[var(--gc-accent)] hover:text-[var(--gc-accent-fg)]'
              }`}
            >
              {token}
            </button>
          ))}
        </div>
      </section>

      {/* Lyrics & Solfa */}
      <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[var(--gc-border)]">
        <section className="p-6 md:p-8">
          <h3 className="text-xl font-serif font-semibold mb-3">Lyrics</h3>
          <pre className="whitespace-pre-wrap text-sm leading-relaxed text-[var(--gc-text-secondary)] font-sans">
            {song.lyricsText || 'No lyrics entered.'}
          </pre>
        </section>

        <section className="p-6 md:p-8">
          <h3 className="text-xl font-serif font-semibold mb-3">Tonic Sol-fa &amp; Band Notes</h3>
          <pre className="whitespace-pre-wrap font-mono text-xs md:text-sm bg-[var(--gc-surface-muted)] border border-[var(--gc-border)] rounded-lg p-4 mb-4">
            {song.solfaText || 'No Solfa notation added yet.'}
          </pre>
          {song.bandNotesText && (
            <p className="text-sm text-[var(--gc-text-secondary)] leading-relaxed">
              {song.bandNotesText}
            </p>
          )}
        </section>
      </div>
    </article>
  );
};
