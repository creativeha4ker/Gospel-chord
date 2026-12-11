import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { gospelAudio, nnsTokenToMidi } from '../utils/musicEngine';

interface InteractivePianoBarProps {
  practiceKeyLabel: string;
  rootSemitone: number;
  lastChordToken: string | null;
  onPlayChordToken: (token: string) => void;
}

const WHITE_NOTES = [0, 2, 4, 5, 7, 9, 11];
const NOTE_NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

export const InteractivePianoBar: React.FC<InteractivePianoBarProps> = ({
  practiceKeyLabel,
  rootSemitone,
  lastChordToken,
  onPlayChordToken,
}) => {
  const [pressedMidi, setPressedMidi] = useState<number | null>(null);

  // Build 2 octaves from C4 (60) to B5 (83)
  const allMidis = Array.from({ length: 24 }, (_, idx) => 60 + idx);
  const whiteKeys = allMidis.filter((m) => WHITE_NOTES.includes(m % 12));

  const highlightedMidis = lastChordToken
    ? nnsTokenToMidi(lastChordToken, rootSemitone).upperMidi
    : [];

  const handlePressNote = (midi: number) => {
    setPressedMidi(midi);
    gospelAudio.playMidiNote(midi, 0.75);
    window.setTimeout(() => {
      setPressedMidi((curr) => (curr === midi ? null : curr));
    }, 220);
  };

  const quickChords = ['1add9', '5/7', '6m9', '3m7', '4maj7', '1/3', '2m7', '5sus4', '7dim'];

  return (
    <div className="border border-[var(--gc-border)] bg-[var(--gc-surface)] rounded-xl p-4 md:p-5 no-print">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
        <div>
          <div className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)]">
            Interactive Rehearsal Keyboard · {practiceKeyLabel}
          </div>
          <div className="text-sm font-semibold text-[var(--gc-text)] flex items-center gap-2 mt-0.5">
            <Volume2 className="w-4 h-4 text-[var(--gc-accent)]" />
            <span>
              {lastChordToken
                ? `Active Chord Voicing: ${lastChordToken}`
                : 'Tap any key or quick Nashville chord to hear live Gospel voicings'}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {quickChords.map((token) => (
            <button
              key={token}
              type="button"
              onClick={() => onPlayChordToken(token)}
              className={`px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
                lastChordToken === token
                  ? 'bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] font-semibold'
                  : 'bg-[var(--gc-surface-alt)] text-[var(--gc-text)] hover:bg-[var(--gc-accent)] hover:text-[var(--gc-accent-fg)]'
              }`}
            >
              {token}
            </button>
          ))}
        </div>
      </div>

      {/* 2-Octave Playable Keyboard */}
      <div className="overflow-x-auto pb-1">
        <div className="relative flex min-w-[560px] h-28 select-none border border-[var(--gc-border-strong)] rounded-lg overflow-hidden bg-white">
          {whiteKeys.map((midi) => {
            const noteLabel = `${NOTE_NAMES[midi % 12]}${Math.floor(midi / 12) - 1}`;
            const isHighlighted = highlightedMidis.includes(midi);
            const isPressed = pressedMidi === midi;

            // Check if next semitone is a black key
            const nextMidi = midi + 1;
            const hasBlackAfter = !WHITE_NOTES.includes(nextMidi % 12) && nextMidi <= 83;
            const blackHighlighted = hasBlackAfter && highlightedMidis.includes(nextMidi);
            const blackPressed = hasBlackAfter && pressedMidi === nextMidi;

            return (
              <div key={midi} className="relative flex-1 h-full">
                <button
                  type="button"
                  onClick={() => handlePressNote(midi)}
                  aria-label={`Play ${noteLabel}`}
                  className={`w-full h-full border-r border-stone-300 flex items-end justify-center pb-1.5 text-[10px] font-mono transition-colors cursor-pointer ${
                    isPressed || isHighlighted
                      ? 'bg-emerald-100 text-emerald-950 font-bold'
                      : 'bg-white text-stone-500 hover:bg-stone-100'
                  }`}
                >
                  {noteLabel}
                </button>

                {hasBlackAfter && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePressNote(nextMidi);
                    }}
                    aria-label={`Play ${NOTE_NAMES[nextMidi % 12]}`}
                    className={`absolute top-0 -right-[28%] w-[56%] h-[60%] z-10 rounded-b-sm border border-stone-800 transition-colors cursor-pointer ${
                      blackPressed || blackHighlighted
                        ? 'bg-amber-500 text-black'
                        : 'bg-stone-900 text-stone-300 hover:bg-stone-700'
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
