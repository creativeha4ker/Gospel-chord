import React, { useState } from 'react';
import {
  Play,
  Square,
  Volume2,
  Music,
  Keyboard,
  Drum,
  Users,
  Guitar,
  Heart,
  ListPlus,
} from 'lucide-react';
import { SongArrangement, UserPlaylist } from '../types/songbook';
import { DrumPatternGrid } from './DrumPatternGrid';

interface SongArrangementViewProps {
  song: SongArrangement;
  practiceKeyLabel: string;
  activePlaybackId: string | null;
  activeChordIndex: number | null;
  tempoOverride: number;
  isFavorite?: boolean;
  playlists?: UserPlaylist[];
  onToggleFavorite?: (songKey: string) => void;
  onTogglePlaylistSong?: (playlistId: string, songKey: string) => void;
  onPlaySection: (sectionKey: string, chords: string[], bpm: number) => void;
  onStopPlayback: () => void;
  onPlaySingleChord: (token: string) => void;
  midiConnected?: boolean;
  onConnectMidi?: () => void;
  onDisconnectMidi?: () => void;
  isPrintMode?: boolean;
}

export const SongArrangementView: React.FC<SongArrangementViewProps> = ({
  song,
  practiceKeyLabel,
  activePlaybackId,
  activeChordIndex,
  tempoOverride,
  isFavorite = false,
  playlists = [],
  onToggleFavorite,
  onTogglePlaylistSong,
  onPlaySection,
  onStopPlayback,
  onPlaySingleChord,
  midiConnected = false,
  onConnectMidi,
  onDisconnectMidi,
  isPrintMode = false,
}) => {
  const [showPlaylistMenu, setShowPlaylistMenu] = useState(false);
  const effectiveBpm = isPrintMode ? song.bpm : tempoOverride;
  const songKey = `builtin-${song.id}`;

  const sectionOrder: {
    key: keyof SongArrangement['sections'];
    title: string;
  }[] = [
    { key: 'intro', title: 'Intro Progression' },
    { key: 'verse', title: 'Verse Progression' },
    { key: 'preChorus', title: 'Pre-Chorus Progression' },
    { key: 'chorus', title: 'Chorus Progression' },
    { key: 'bridge', title: 'Bridge Progression' },
    { key: 'instrumental', title: 'Instrumental Progression' },
    { key: 'ending', title: 'Ending Progression' },
  ];

  return (
    <article className="bg-[var(--gc-surface)] text-[var(--gc-text)] border border-[var(--gc-border)] rounded-xl overflow-hidden">
      {/* Song Header & Attribution Sheet */}
      <div className="p-6 md:p-10 border-b border-[var(--gc-border)] bg-[var(--gc-surface-muted)]">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wider uppercase text-[var(--gc-text-muted)]">
            <span className="tabular-nums">Song {String(song.id).padStart(2, '0')} of 10</span>
            <span aria-hidden="true">·</span>
            <span>{song.style}</span>
            <span aria-hidden="true">·</span>
            <span>Practice Key: {song.practiceKey}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {song.bpm} BPM ({song.timeSignature})
            </span>
          </div>

          {!isPrintMode && (onToggleFavorite || onTogglePlaylistSong) && (
            <div className="flex items-center gap-2 no-print">
              {onToggleFavorite && (
                <button
                  type="button"
                  onClick={() => onToggleFavorite(songKey)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                    isFavorite
                      ? 'bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] border-[var(--gc-accent)]'
                      : 'bg-[var(--gc-surface)] border-[var(--gc-border)] text-[var(--gc-text)] hover:border-[var(--gc-accent)]'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} />
                  <span>{isFavorite ? 'Favourited' : 'Save Favourite'}</span>
                </button>
              )}

              {onTogglePlaylistSong && (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowPlaylistMenu((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--gc-border)] bg-[var(--gc-surface)] text-xs font-medium hover:border-[var(--gc-accent)] cursor-pointer"
                  >
                    <ListPlus className="w-3.5 h-3.5" />
                    <span>Add to Playlist</span>
                  </button>
                  {showPlaylistMenu && (
                    <div className="absolute right-0 mt-1.5 w-60 bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-lg p-2 z-20 shadow-lg">
                      {playlists.length === 0 ? (
                        <p className="text-xs text-[var(--gc-text-muted)] p-2">
                          Create a playlist in User Dashboard or Library to organize songs.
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
              )}
            </div>
          )}
        </div>

        <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[var(--gc-text)] tracking-tight text-balance">
          {song.id}. {song.title}
        </h2>
        <p className="mt-2 text-base text-[var(--gc-text-secondary)] max-w-3xl leading-relaxed">
          {song.artistOrTradition}
        </p>

        {/* Accession-Style Metadata Grid */}
        <dl className="mt-6 pt-6 border-t border-[var(--gc-border)] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)] mb-1">
              Original Key Status
            </dt>
            <dd className="text-[var(--gc-text)] font-medium leading-snug">
              {song.originalKeyStatus}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)] mb-1">
              Active Rehearsal Key
            </dt>
            <dd className="text-[var(--gc-accent)] font-semibold">
              {practiceKeyLabel}{' '}
              <span className="font-normal text-[var(--gc-text-muted)]">(Default: G Major)</span>
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)] mb-1">
              Tempo &amp; Meter
            </dt>
            <dd className="text-[var(--gc-text)] font-mono tabular-nums">
              {effectiveBpm} BPM · {song.timeSignature}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)] mb-1">
              Arrangement Feel
            </dt>
            <dd className="text-[var(--gc-text-secondary)] leading-snug">{song.feelNote}</dd>
          </div>
        </dl>

        <p className="mt-5 pt-4 border-t border-[var(--gc-border)] text-xs text-[var(--gc-text-muted)] leading-relaxed">
          <strong className="font-semibold text-[var(--gc-text)]">
            Originality &amp; Accuracy Note:
          </strong>{' '}
          {song.attributionNote}
        </p>
      </div>

      {/* 1. NASHVILLE NUMBER SYSTEM CHORD CHARTS (7 SECTIONS) */}
      <section className="p-6 md:p-10 border-b border-[var(--gc-border)]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)] mb-1">
              Section 01 · Harmonic Roadmap
            </p>
            <h3 className="text-2xl font-serif font-semibold text-[var(--gc-text)]">
              Nashville Number System Chord Chart
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xs text-[var(--gc-text-muted)] max-w-md">
              Click any chord symbol to audition its Gospel voicing in {practiceKeyLabel}, or press
              Play Section for live sequence playback.
            </p>
            {!isPrintMode && onConnectMidi && (
              <button
                type="button"
                onClick={midiConnected ? onDisconnectMidi : onConnectMidi}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-md text-xs font-semibold border border-[var(--gc-border-strong)] bg-[var(--gc-surface)] text-[var(--gc-text)] hover:border-[var(--gc-accent)]"
              >
                <span className={midiConnected ? 'w-2 h-2 rounded-full bg-emerald-500' : 'w-2 h-2 rounded-full bg-[var(--gc-text-muted)]'} />
                {midiConnected ? 'Disconnect MIDI' : 'Connect MIDI Output'}
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {sectionOrder.map(({ key, title }) => {
            const sec = song.sections[key];
            const playbackKey = `song-${song.id}-${key}`;
            const isPlayingThis = activePlaybackId === playbackKey;

            return (
              <div
                key={key}
                className="border border-[var(--gc-border)] rounded-lg p-5 bg-[var(--gc-surface-muted)] print-avoid-break"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div>
                    <h4 className="text-base font-semibold text-[var(--gc-text)]">
                      {title}{' '}
                      <span className="text-sm font-normal text-[var(--gc-text-muted)]">
                        · {sec.label}
                      </span>
                    </h4>
                  </div>
                  {!isPrintMode && (
                    <button
                      type="button"
                      onClick={() =>
                        isPlayingThis
                          ? onStopPlayback()
                          : onPlaySection(playbackKey, sec.playbackChords, effectiveBpm)
                      }
                      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isPlayingThis
                          ? 'bg-[var(--gc-secondary)] text-white'
                          : 'bg-[var(--gc-surface)] border border-[var(--gc-border-strong)] text-[var(--gc-text)] hover:border-[var(--gc-accent)] hover:text-[var(--gc-accent)]'
                      }`}
                    >
                      {isPlayingThis ? (
                        <>
                          <Square className="w-3.5 h-3.5 fill-current" />
                          <span>Stop Audio</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Play Section</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* Bar Lines */}
                <div className="space-y-2 mb-3">
                  {sec.bars.map((barLine, idx) => (
                    <div
                      key={idx}
                      className="font-mono text-sm md:text-base text-[var(--gc-text)] bg-[var(--gc-surface)] border border-[var(--gc-border)] px-4 py-2.5 rounded overflow-x-auto whitespace-nowrap tabular-nums"
                    >
                      {barLine}
                    </div>
                  ))}
                </div>

                {/* Interactive Audition Chord Chips */}
                {!isPrintMode && (
                  <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                    <span className="text-[11px] uppercase tracking-wider text-[var(--gc-text-muted)] mr-1">
                      Audition Chords:
                    </span>
                    {sec.playbackChords.map((chordToken, cIdx) => {
                      const isActiveChord = isPlayingThis && activeChordIndex === cIdx;
                      return (
                        <button
                          key={`${chordToken}-${cIdx}`}
                          type="button"
                          onClick={() => onPlaySingleChord(chordToken)}
                          className={`px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
                            isActiveChord
                              ? 'bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] font-semibold'
                              : 'bg-[var(--gc-surface-alt)] text-[var(--gc-text)] hover:bg-[var(--gc-accent)] hover:text-[var(--gc-accent-fg)]'
                          }`}
                        >
                          {chordToken}
                        </button>
                      );
                    })}
                  </div>
                )}

                <p className="text-xs text-[var(--gc-text-muted)] leading-relaxed">
                  {sec.harmonicNote}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. ORIGINAL HAUSA & ENGLISH GOSPEL LYRICS */}
      <section className="p-6 md:p-10 border-b border-[var(--gc-border)] bg-[var(--gc-surface-muted)] print-avoid-break">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)] mb-1">
            Section 02 · Original Rehearsal Libretto
          </p>
          <h3 className="text-2xl font-serif font-semibold text-[var(--gc-text)]">
            Original Gospel Lyrics ({song.originalLyrics.language})
          </h3>
          <p className="mt-1 text-xs text-[var(--gc-text-muted)]">
            {song.originalLyrics.translationNote}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-[var(--gc-border)] rounded-lg p-5 bg-[var(--gc-surface)]">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-[var(--gc-text-muted)] mb-3">
              Verse
            </h4>
            <div className="space-y-1.5 text-sm text-[var(--gc-text)] leading-relaxed">
              {song.originalLyrics.verse.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
            <h4 className="text-xs uppercase tracking-wider font-semibold text-[var(--gc-text-muted)] mt-5 mb-2">
              Pre-Chorus
            </h4>
            <div className="space-y-1.5 text-sm text-[var(--gc-text)] leading-relaxed">
              {song.originalLyrics.preChorus.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>

          <div className="border border-[var(--gc-border)] rounded-lg p-5 bg-[var(--gc-surface)]">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-[var(--gc-accent)] mb-3">
              Chorus
            </h4>
            <div className="space-y-1.5 text-sm font-medium text-[var(--gc-text)] leading-relaxed">
              {song.originalLyrics.chorus.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
            <h4 className="text-xs uppercase tracking-wider font-semibold text-[var(--gc-text-muted)] mt-5 mb-2">
              Bridge / Vamp
            </h4>
            <div className="space-y-1.5 text-sm text-[var(--gc-text)] leading-relaxed">
              {song.originalLyrics.bridge.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. TONIC SOL-FA & SATB CHOIR SCORE */}
      <section className="p-6 md:p-10 border-b border-[var(--gc-border)] print-avoid-break">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)] mb-1">
            Section 03 · Vocal &amp; Choral Notation
          </p>
          <h3 className="text-2xl font-serif font-semibold text-[var(--gc-text)]">
            Tonic Sol-fa Melody &amp; SATB Choir Parts
          </h3>
          <p className="mt-1 text-xs font-mono text-[var(--gc-text-muted)]">
            {song.solfa.meterGuide}
          </p>
        </div>

        {/* Lead Vocal Solfa */}
        <div className="mb-8">
          <h4 className="text-sm font-semibold text-[var(--gc-text)] mb-3 flex items-center gap-2">
            <Music className="w-4 h-4 text-[var(--gc-accent)]" />
            <span>Lead Vocal Melody in Solfa (Rhythm &amp; Bar Divisions)</span>
          </h4>
          <div className="border border-[var(--gc-border)] rounded-lg overflow-hidden divide-y divide-[var(--gc-border)]">
            {song.solfa.leadMelody.map((line, i) => (
              <div
                key={i}
                className="p-4 bg-[var(--gc-surface-muted)] grid grid-cols-1 lg:grid-cols-12 gap-3 items-center"
              >
                <div className="lg:col-span-2 text-xs font-semibold uppercase tracking-wider text-[var(--gc-text-muted)]">
                  {line.phraseLabel}
                </div>
                <div className="lg:col-span-5 font-mono text-sm text-[var(--gc-accent)] font-medium overflow-x-auto whitespace-nowrap tabular-nums">
                  {line.barSolfa}
                </div>
                <div className="lg:col-span-5 text-sm text-[var(--gc-text)]">{line.lyrics}</div>
              </div>
            ))}
          </div>
        </div>

        {/* SATB 4-Part Choir Solfa */}
        <div className="border border-[var(--gc-border)] rounded-lg p-5 bg-[var(--gc-surface-muted)]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h4 className="text-base font-semibold text-[var(--gc-text)]">
              {song.solfa.satb.sectionTitle}
            </h4>
            <span className="font-mono text-xs text-[var(--gc-text-muted)] tabular-nums">
              {song.solfa.satb.rhythmAndBars}
            </span>
          </div>

          <div className="space-y-2.5">
            {[
              { voice: 'Soprano Solfa', notes: song.solfa.satb.soprano },
              { voice: 'Alto Solfa', notes: song.solfa.satb.alto },
              { voice: 'Tenor Solfa', notes: song.solfa.satb.tenor },
              { voice: 'Bass Solfa', notes: song.solfa.satb.bass },
            ].map((part) => (
              <div
                key={part.voice}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded px-4 py-2.5"
              >
                <span className="md:col-span-3 text-xs font-semibold uppercase tracking-wider text-[var(--gc-text-muted)]">
                  {part.voice}
                </span>
                <span className="md:col-span-9 font-mono text-sm text-[var(--gc-text)] overflow-x-auto whitespace-nowrap tabular-nums">
                  {part.notes}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. COMPLETE KEYBOARD ARRANGEMENT (LEFT HAND / RIGHT HAND) */}
      <section className="p-6 md:p-10 border-b border-[var(--gc-border)] bg-[var(--gc-surface-muted)] print-avoid-break">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)] mb-1">
            Section 04 · Keyboard Director Sheet
          </p>
          <h3 className="text-2xl font-serif font-semibold text-[var(--gc-text)] flex items-center gap-2.5">
            <Keyboard className="w-5 h-5 text-[var(--gc-accent)]" />
            <span>Complete Keyboard Arrangement (Left Hand &amp; Right Hand)</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* LEFT HAND */}
          <div className="bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-lg p-6">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--gc-accent)] pb-3 mb-4 border-b border-[var(--gc-border)]">
              Left Hand (Foundation &amp; Bass Movement)
            </h4>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-[var(--gc-text)] mb-0.5">Bass Notes</dt>
                <dd className="text-[var(--gc-text-secondary)] leading-relaxed">
                  {song.keyboard.leftHand.bassNotes}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--gc-text)] mb-0.5">Octaves</dt>
                <dd className="text-[var(--gc-text-secondary)] leading-relaxed">
                  {song.keyboard.leftHand.octaves}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--gc-text)] mb-0.5">Walking Bass</dt>
                <dd className="text-[var(--gc-text-secondary)] leading-relaxed">
                  {song.keyboard.leftHand.walkingBass}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--gc-text)] mb-0.5">Chord Inversions</dt>
                <dd className="text-[var(--gc-text-secondary)] leading-relaxed">
                  {song.keyboard.leftHand.chordInversions}
                </dd>
              </div>
            </dl>
          </div>

          {/* RIGHT HAND */}
          <div className="bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-lg p-6">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--gc-secondary)] pb-3 mb-4 border-b border-[var(--gc-border)]">
              Right Hand (Voicings, Organ, Strings &amp; Passing Chords)
            </h4>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-[var(--gc-text)] mb-0.5">Piano Chords</dt>
                <dd className="text-[var(--gc-text-secondary)] leading-relaxed">
                  {song.keyboard.rightHand.pianoChords}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--gc-text)] mb-0.5">Gospel Voicings</dt>
                <dd className="text-[var(--gc-text-secondary)] leading-relaxed font-mono text-xs md:text-sm">
                  {song.keyboard.rightHand.gospelVoicings}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--gc-text)] mb-0.5">Organ Fills</dt>
                <dd className="text-[var(--gc-text-secondary)] leading-relaxed">
                  {song.keyboard.rightHand.organFills}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--gc-text)] mb-0.5">Strings &amp; Pads</dt>
                <dd className="text-[var(--gc-text-secondary)] leading-relaxed">
                  {song.keyboard.rightHand.stringsAndPads}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--gc-text)] mb-0.5">Passing Chords</dt>
                <dd className="text-[var(--gc-text-secondary)] leading-relaxed">
                  {song.keyboard.rightHand.passingChords}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 5. FULL BAND ARRANGEMENT (BASS, GUITAR, DRUMS, CHOIR) */}
      <section className="p-6 md:p-10">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)] mb-1">
            Section 05 · Ensemble Score
          </p>
          <h3 className="text-2xl font-serif font-semibold text-[var(--gc-text)]">
            Full Band &amp; Choir Rehearsal Arrangement
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* BASS */}
          <div className="border border-[var(--gc-border)] rounded-lg p-6 bg-[var(--gc-surface)] print-avoid-break">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--gc-text)] pb-3 mb-4 border-b border-[var(--gc-border)] flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-[var(--gc-accent)]" />
              <span>Bass Guitar Arrangement</span>
            </h4>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="font-semibold text-[var(--gc-text)]">Movement</dt>
                <dd className="text-[var(--gc-text-secondary)] leading-relaxed">
                  {song.band.bass.movement}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--gc-text)]">Rhythmic Pattern</dt>
                <dd className="text-[var(--gc-text-secondary)] leading-relaxed">
                  {song.band.bass.rhythmicPattern}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--gc-text)] mb-1">Core NNS Bass Line</dt>
                <dd className="font-mono text-xs md:text-sm bg-[var(--gc-surface-muted)] border border-[var(--gc-border)] px-3 py-2 rounded text-[var(--gc-accent)] tabular-nums">
                  {song.band.bass.nnsLine}
                </dd>
              </div>
            </dl>
          </div>

          {/* GUITAR */}
          <div className="border border-[var(--gc-border)] rounded-lg p-6 bg-[var(--gc-surface)] print-avoid-break">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--gc-text)] pb-3 mb-4 border-b border-[var(--gc-border)] flex items-center gap-2">
              <Guitar className="w-4 h-4 text-[var(--gc-secondary)]" />
              <span>Electric &amp; Acoustic Guitar</span>
            </h4>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="font-semibold text-[var(--gc-text)]">
                  Style &amp; Picking Pattern
                </dt>
                <dd className="text-[var(--gc-text-secondary)] leading-relaxed">
                  {song.band.guitar.styleTechnique}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--gc-text)]">Rhythm Chords</dt>
                <dd className="text-[var(--gc-text-secondary)] leading-relaxed">
                  {song.band.guitar.rhythmChords}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--gc-text)]">Lead Fills</dt>
                <dd className="text-[var(--gc-text-secondary)] leading-relaxed">
                  {song.band.guitar.leadFills}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* DRUMS & PERCUSSION */}
        <div className="border border-[var(--gc-border)] rounded-lg p-6 bg-[var(--gc-surface)] mb-6 print-avoid-break">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--gc-text)] pb-3 mb-4 border-b border-[var(--gc-border)] flex items-center gap-2">
            <Drum className="w-4 h-4 text-[var(--gc-accent)]" />
            <span>Drums &amp; African Percussion</span>
          </h4>
          <p className="text-sm text-[var(--gc-text)] font-medium mb-4">
            {song.band.drums.grooveSummary}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="font-semibold text-[var(--gc-text)] block">Kick</span>
              <span className="text-[var(--gc-text-secondary)]">{song.band.drums.kick}</span>
            </div>
            <div>
              <span className="font-semibold text-[var(--gc-text)] block">Snare</span>
              <span className="text-[var(--gc-text-secondary)]">{song.band.drums.snare}</span>
            </div>
            <div>
              <span className="font-semibold text-[var(--gc-text)] block">Hi-Hat</span>
              <span className="text-[var(--gc-text-secondary)]">{song.band.drums.hiHat}</span>
            </div>
            <div>
              <span className="font-semibold text-[var(--gc-text)] block">Shaker &amp; Conga</span>
              <span className="text-[var(--gc-text-secondary)]">
                {song.band.drums.shakerAndConga}
              </span>
            </div>
            <div className="md:col-span-2">
              <span className="font-semibold text-[var(--gc-text)] block">Toms &amp; Cymbals</span>
              <span className="text-[var(--gc-text-secondary)]">
                {song.band.drums.tomsAndCymbals}
              </span>
            </div>
          </div>

          <DrumPatternGrid
            stepsPerBar={song.band.drums.stepsPerBar}
            patternSteps={song.band.drums.patternSteps}
          />
        </div>

        {/* CHOIR DIRECTION */}
        <div className="border border-[var(--gc-border)] rounded-lg p-6 bg-[var(--gc-surface-muted)] print-avoid-break">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--gc-text)] pb-3 mb-4 border-b border-[var(--gc-border)] flex items-center gap-2">
            <Users className="w-4 h-4 text-[var(--gc-accent)]" />
            <span>Choir Director Notes (SATB, Chord-Tones &amp; Endings)</span>
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-semibold text-[var(--gc-text)] block mb-0.5">
                SATB Harmony &amp; Blend
              </span>
              <p className="text-[var(--gc-text-secondary)] leading-relaxed">
                {song.band.choir.satbBalance}
              </p>
            </div>
            <div>
              <span className="font-semibold text-[var(--gc-text)] block mb-0.5">
                Chord-Tone Assignments
              </span>
              <p className="text-[var(--gc-text-secondary)] leading-relaxed">
                {song.band.choir.chordToneAssignments}
              </p>
            </div>
            <div>
              <span className="font-semibold text-[var(--gc-text)] block mb-0.5">
                Call-and-Response
              </span>
              <p className="text-[var(--gc-text-secondary)] leading-relaxed">
                {song.band.choir.callAndResponse}
              </p>
            </div>
            <div>
              <span className="font-semibold text-[var(--gc-text)] block mb-0.5">
                Choir Ending Cue
              </span>
              <p className="text-[var(--gc-text-secondary)] leading-relaxed">
                {song.band.choir.choirEnding}
              </p>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
};
