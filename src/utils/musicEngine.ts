export interface PracticeKeyOption {
  label: string;
  rootSemitone: number; // 0 = C, 7 = G
  scaleNotes: string[];
}

export const PRACTICE_KEYS: PracticeKeyOption[] = [
  { label: 'G Major', rootSemitone: 7, scaleNotes: ['G', 'A', 'B', 'C', 'D', 'E', 'F#'] },
  { label: 'C Major', rootSemitone: 0, scaleNotes: ['C', 'D', 'E', 'F', 'G', 'A', 'B'] },
  { label: 'D Major', rootSemitone: 2, scaleNotes: ['D', 'E', 'F#', 'G', 'A', 'B', 'C#'] },
  { label: 'Eb Major', rootSemitone: 3, scaleNotes: ['Eb', 'F', 'G', 'Ab', 'Bb', 'C', 'D'] },
  { label: 'E Major', rootSemitone: 4, scaleNotes: ['E', 'F#', 'G#', 'A', 'B', 'C#', 'D#'] },
  { label: 'F Major', rootSemitone: 5, scaleNotes: ['F', 'G', 'A', 'Bb', 'C', 'D', 'E'] },
  { label: 'Ab Major', rootSemitone: 8, scaleNotes: ['Ab', 'Bb', 'C', 'Db', 'Eb', 'F', 'G'] },
  { label: 'A Major', rootSemitone: 9, scaleNotes: ['A', 'B', 'C#', 'D', 'E', 'F#', 'G#'] },
  { label: 'Bb Major', rootSemitone: 10, scaleNotes: ['Bb', 'C', 'D', 'Eb', 'F', 'G', 'A'] },
];

const DEGREE_SEMITONES: Record<string, number> = {
  '1': 0,
  'b2': 1,
  '2': 2,
  '#2': 3,
  'b3': 3,
  '3': 4,
  '4': 5,
  '#4': 6,
  '4#': 6,
  'b5': 6,
  '5': 7,
  '#5': 8,
  '5#': 8,
  'b6': 8,
  '6': 9,
  'b7': 10,
  '7': 11,
};

function parseDegreeToken(deg: string): number {
  const cleaned = deg.trim();
  if (cleaned in DEGREE_SEMITONES) return DEGREE_SEMITONES[cleaned];
  const num = parseInt(cleaned.replace(/[^0-9]/g, ''), 10);
  const map: Record<number, number> = { 1: 0, 2: 2, 3: 4, 4: 5, 5: 7, 6: 9, 7: 11 };
  let base = map[num] ?? 0;
  if (cleaned.includes('b')) base -= 1;
  if (cleaned.includes('#')) base += 1;
  return ((base % 12) + 12) % 12;
}

export interface VoicedChord {
  bassMidi: number;
  upperMidi: number[];
}

export function nnsTokenToMidi(token: string, rootSemitone: number): VoicedChord {
  const [chordPart, slashPart] = token.trim().split('/');
  const match = chordPart.match(/^([b#]?[1-7][#]?)(.*)$/);
  const rootDegStr = match ? match[1] : '1';
  const quality = match ? match[2] : '';

  const rootOffset = parseDegreeToken(rootDegStr);
  const bassOffset = slashPart ? parseDegreeToken(slashPart) : rootOffset;

  // Bass around G2 (43) to F#3 (54)
  const bassMidi = 36 + ((rootSemitone + bassOffset) % 12);
  const chordRootMidi = 60 + ((rootSemitone + rootOffset) % 12);

  const intervals: number[] = [0];

  if (quality.includes('dim')) {
    intervals.push(3, 6);
    if (quality.includes('7')) intervals.push(9);
  } else if (quality.includes('sus4')) {
    intervals.push(5, 7);
    if (quality.includes('7') || quality.includes('9')) intervals.push(10);
    if (quality.includes('9')) intervals.push(14);
  } else if (quality.includes('sus2')) {
    intervals.push(2, 7);
  } else if (quality.includes('m') && !quality.includes('maj')) {
    intervals.push(3, 7);
    if (quality.includes('7')) intervals.push(10);
    if (quality.includes('9')) intervals.push(10, 14);
    if (quality.includes('11')) intervals.push(10, 14, 17);
  } else {
    intervals.push(4, 7);
    if (quality.includes('maj7')) {
      intervals.push(11);
    } else if (quality.includes('7')) {
      intervals.push(10);
    }
    if (quality.includes('add9')) {
      intervals.push(14);
    } else if (quality.includes('9')) {
      if (!quality.includes('maj7') && !quality.includes('7')) intervals.push(10);
      intervals.push(14);
    }
    if (quality.includes('6')) {
      intervals.push(9);
    }
  }

  // Keep right-hand voicings warm between C4 (60) and G5 (79)
  const upperMidi = intervals.map((interval) => {
    let note = chordRootMidi + interval;
    while (note > 78) note -= 12;
    while (note < 57) note += 12;
    return note;
  });

  return { bassMidi, upperMidi: Array.from(new Set(upperMidi)).sort((a, b) => a - b) };
}

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

type MidiOutputLike = { send: (data: number[], timestamp?: number) => void };
type MidiAccessLike = { outputs: { values: () => IterableIterator<MidiOutputLike> } };

class GospelAudioEngine {
  private ctx: AudioContext | null = null;
  private activeTimer: number | null = null;
  private isPlaying = false;
  private midiOutput: MidiOutputLike | null = null;

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public async connectMidi(): Promise<boolean> {
    const nav = navigator as Navigator & { requestMIDIAccess?: () => Promise<MidiAccessLike> };
    if (!nav.requestMIDIAccess) return false;
    try {
      const access = await nav.requestMIDIAccess();
      this.midiOutput = Array.from(access.outputs.values())[0] ?? null;
      return this.midiOutput !== null;
    } catch {
      this.midiOutput = null;
      return false;
    }
  }

  public disconnectMidi(): void {
    if (this.midiOutput) {
      try {
        this.midiOutput.send([0xB0, 123, 0]);
        this.midiOutput.send([0xB1, 123, 0]);
      } catch {
        // The MIDI device may have been unplugged.
      }
    }
    this.midiOutput = null;
  }

  private sendMidiChord(bassMidi: number, upperMidi: number[], durationSec: number): void {
    if (!this.midiOutput) return;
    const timestamp = performance.now();
    const notes = [
      { note: bassMidi, channel: 1, velocity: 78 },
      ...upperMidi.map(note => ({ note, channel: 0, velocity: 88 }))
    ];
    notes.forEach(({ note, channel, velocity }) => {
      try {
        this.midiOutput?.send([0x90 + channel, note, velocity], timestamp);
        this.midiOutput?.send([0x80 + channel, note, 0], timestamp + durationSec * 1000);
      } catch {
        this.midiOutput = null;
      }
    });
  }

  public playChord(token: string, rootSemitone: number, durationSec = 1.1): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const { bassMidi, upperMidi } = nnsTokenToMidi(token, rootSemitone);
    this.sendMidiChord(bassMidi, upperMidi, durationSec);

    // Master warm compressor-like gain
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.exponentialRampToValueAtTime(0.45, now + 0.025);
    master.gain.exponentialRampToValueAtTime(0.001, now + durationSec);
    master.connect(ctx.destination);

    // Left Hand Warm Sub Bass + Octave
    [bassMidi, bassMidi + 12].forEach((midi, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(midiToFreq(midi), now);
      g.gain.setValueAtTime(idx === 0 ? 0.36 : 0.16, now);
      osc.connect(g);
      g.connect(master);
      osc.start(now);
      osc.stop(now + durationSec + 0.05);
    });

    // Right Hand Rhodes/Acoustic Gospel Electric Piano + Soft Pad
    upperMidi.forEach((midi) => {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const voiceGain = ctx.createGain();

      osc1.type = 'triangle';
      osc2.type = 'sine';
      const freq = midiToFreq(midi);
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq * 2, now); // gentle Rhodes harmonic bell

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2400, now);
      filter.frequency.exponentialRampToValueAtTime(900, now + durationSec);

      const bellGain = ctx.createGain();
      bellGain.gain.setValueAtTime(0.18, now);
      bellGain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);

      voiceGain.gain.setValueAtTime(0.22 / Math.max(2, upperMidi.length), now);

      osc1.connect(filter);
      osc2.connect(bellGain);
      bellGain.connect(filter);
      filter.connect(voiceGain);
      voiceGain.connect(master);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + durationSec + 0.05);
      osc2.stop(now + durationSec + 0.05);
    });
  }

  public playMidiNote(midi: number, durationSec = 0.7): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.exponentialRampToValueAtTime(0.32, now + 0.015);
    master.gain.exponentialRampToValueAtTime(0.001, now + durationSec);
    master.connect(ctx.destination);

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    osc1.type = 'triangle';
    osc2.type = 'sine';
    const freq = midiToFreq(midi);
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2800, now);
    filter.frequency.exponentialRampToValueAtTime(1000, now + durationSec);

    const bellGain = ctx.createGain();
    bellGain.gain.setValueAtTime(0.15, now);
    bellGain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

    osc1.connect(filter);
    osc2.connect(bellGain);
    bellGain.connect(filter);
    filter.connect(master);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + durationSec + 0.04);
    osc2.stop(now + durationSec + 0.04);
  }

  public playProgression(
    chords: string[],
    rootSemitone: number,
    bpm: number,
    onStep?: (index: number) => void,
    onComplete?: () => void
  ): void {
    this.stop();
    if (!chords.length) return;
    this.isPlaying = true;

    const beatMs = (60 / Math.max(45, Math.min(180, bpm))) * 1000;
    const chordDurationMs = beatMs * 2; // 2 beats per chord for clear rehearsal audition
    let index = 0;

    const tick = () => {
      if (!this.isPlaying) return;
      if (index >= chords.length) {
        this.stop();
        onComplete?.();
        return;
      }
      onStep?.(index);
      this.playChord(chords[index], rootSemitone, (chordDurationMs / 1000) * 0.95);
      index += 1;
      this.activeTimer = window.setTimeout(tick, chordDurationMs);
    };

    tick();
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.activeTimer !== null) {
      window.clearTimeout(this.activeTimer);
      this.activeTimer = null;
    }
  }
}

export const gospelAudio = new GospelAudioEngine();
