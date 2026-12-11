import React, { useState } from 'react';
import { Upload, X } from 'lucide-react';
import {
  CmsSongRecord,
  SONG_LIBRARY_CATEGORIES,
  SongLibraryCategory,
} from '../types/songbook';
import { PRACTICE_KEYS } from '../utils/musicEngine';

interface SongManagerModalProps {
  initialSong?: CmsSongRecord | null;
  isAdmin: boolean;
  availableCategories: string[];
  onClose: () => void;
  onSave: (
    song: Omit<CmsSongRecord, 'authorUid' | 'createdAt' | 'updatedAt'>,
    isNew: boolean
  ) => Promise<void>;
}

const STYLES = [
  'Ethiopian Gospel Worship',
  'Ethiopian Makossa',
  'Nigerian Praise',
  'Nigerian Afro Gospel',
  'African Highlife Gospel',
  'Contemporary Gospel',
];

export const SongManagerModal: React.FC<SongManagerModalProps> = ({
  initialSong,
  isAdmin,
  availableCategories,
  onClose,
  onSave,
}) => {
  const isNew = !initialSong;
  const allCats = Array.from(new Set([...SONG_LIBRARY_CATEGORIES, ...availableCategories]));

  const [title, setTitle] = useState(initialSong?.title || '');
  const [artistOrTradition, setArtistOrTradition] = useState(
    initialSong?.artistOrTradition || ''
  );
  const [libraryCategory, setLibraryCategory] = useState<string>(
    initialSong?.libraryCategory || ('Hausa Gospel Songs' as SongLibraryCategory)
  );
  const [style, setStyle] = useState(initialSong?.style || STYLES[0]);
  const [practiceKey, setPracticeKey] = useState(initialSong?.practiceKey || 'G Major');
  const [originalKeyStatus, setOriginalKeyStatus] = useState(
    initialSong?.originalKeyStatus || 'Practice Arrangement'
  );
  const [bpm, setBpm] = useState(initialSong?.bpm || 84);
  const [timeSignature, setTimeSignature] = useState(initialSong?.timeSignature || '4/4');
  const [feelNote, setFeelNote] = useState(initialSong?.feelNote || '');
  const [audioReferenceUrl, setAudioReferenceUrl] = useState(
    initialSong?.audioReferenceUrl || ''
  );
  const [lyricsText, setLyricsText] = useState(initialSong?.lyricsText || '');
  const [chordSheetText, setChordSheetText] = useState(
    initialSong?.chordSheetText ||
      'Intro: | 1add9 | 5/7 | 6m9 | 4maj7 5sus4 |\nVerse: | 1 | 5/7 | 6m7 | 4 |\nChorus: | 1add9 | 4maj7 | 5sus4 | 1add9 |'
  );
  const [solfaText, setSolfaText] = useState(
    initialSong?.solfaText ||
      "Lead: | m . s : s . m | r . d : d . - |\nSoprano: | d' : t . l | s : m . - |\nAlto: | m : s . f | m : d . - |\nTenor: | s : r' . d' | d' : s . - |\nBass: | d : t, | l, : f, |"
  );
  const [bandNotesText, setBandNotesText] = useState(initialSong?.bandNotesText || '');
  const [published, setPublished] = useState(
    initialSong ? initialSong.published : isAdmin
  );

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>, target: 'lyrics' | 'chords') => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      if (target === 'lyrics') setLyricsText(content.slice(0, 8000));
      else setChordSheetText(content.slice(0, 6000));
    };
    reader.readAsText(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !artistOrTradition.trim()) {
      setError('Song title and artist/tradition attribution are required.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await onSave(
        {
          id: initialSong?.id || '',
          title,
          artistOrTradition,
          libraryCategory,
          style,
          practiceKey,
          originalKeyStatus,
          bpm: Number(bpm) || 84,
          timeSignature,
          feelNote,
          attributionNote:
            initialSong?.attributionNote || 'User / Administrator Song Entry in G-Creative CMS.',
          audioReferenceUrl,
          published: isAdmin ? published : false,
          lyricsText,
          chordSheetText,
          solfaText,
          bandNotesText,
        },
        isNew
      );
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save song.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-3xl bg-[var(--gc-surface)] text-[var(--gc-text)] border border-[var(--gc-border)] rounded-xl p-6 max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[var(--gc-border)]">
          <div>
            <h3 className="text-xl font-serif font-semibold">
              {isNew ? 'Add New Gospel Song' : `Edit Song: ${initialSong?.title}`}
            </h3>
            <p className="text-xs text-[var(--gc-text-muted)] mt-0.5">
              Saved directly to persistent Firestore database.
              {!isAdmin && ' Member submissions are saved to your personal library as drafts until published by an admin.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close song editor"
            className="p-2 rounded-lg border border-[var(--gc-border)] hover:bg-[var(--gc-surface-alt)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg border border-red-400 bg-red-500/10 text-sm text-red-700 dark:text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Song Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Yabo Ga Sarki Yesu"
                className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Artist / Tradition *</label>
              <input
                type="text"
                required
                value={artistOrTradition}
                onChange={(e) => setArtistOrTradition(e.target.value)}
                placeholder="e.g. Original Hausa Worship / Artist Name"
                className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Library Category</label>
              <select
                value={libraryCategory}
                onChange={(e) => setLibraryCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)]"
              >
                {allCats.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Musical Style</label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)]"
              >
                {STYLES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Practice Key</label>
              <select
                value={practiceKey}
                onChange={(e) => setPracticeKey(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)]"
              >
                {PRACTICE_KEYS.map((k) => (
                  <option key={k.label} value={k.label}>
                    {k.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">BPM</label>
                <input
                  type="number"
                  min={30}
                  max={240}
                  value={bpm}
                  onChange={(e) => setBpm(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Time Sig</label>
                <input
                  type="text"
                  value={timeSignature}
                  onChange={(e) => setTimeSignature(e.target.value)}
                  placeholder="4/4"
                  className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Original Key Status</label>
              <input
                type="text"
                value={originalKeyStatus}
                onChange={(e) => setOriginalKeyStatus(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                Audio Reference URL (Optional)
              </label>
              <input
                type="url"
                value={audioReferenceUrl}
                onChange={(e) => setAudioReferenceUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">Arrangement Feel Note</label>
            <input
              type="text"
              value={feelNote}
              onChange={(e) => setFeelNote(e.target.value)}
              placeholder="Groove, voicing tips, or tempo feel..."
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold">
                Nashville Number System Chord Sheet
              </label>
              <label className="inline-flex items-center gap-1.5 text-xs text-[var(--gc-accent)] cursor-pointer hover:underline">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Chord File (.txt/.cho)</span>
                <input
                  type="file"
                  accept=".txt,.cho,.crd,.md"
                  onChange={(e) => handleFileImport(e, 'chords')}
                  className="hidden"
                />
              </label>
            </div>
            <textarea
              rows={4}
              value={chordSheetText}
              onChange={(e) => setChordSheetText(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] font-mono text-xs"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold">Lyrics (Hausa / English / Yoruba)</label>
              <label className="inline-flex items-center gap-1.5 text-xs text-[var(--gc-accent)] cursor-pointer hover:underline">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Lyrics File (.txt)</span>
                <input
                  type="file"
                  accept=".txt,.md"
                  onChange={(e) => handleFileImport(e, 'lyrics')}
                  className="hidden"
                />
              </label>
            </div>
            <textarea
              rows={4}
              value={lyricsText}
              onChange={(e) => setLyricsText(e.target.value)}
              placeholder="Enter verse, chorus, and bridge lyrics..."
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">
                Tonic Sol-fa (Lead &amp; SATB)
              </label>
              <textarea
                rows={4}
                value={solfaText}
                onChange={(e) => setSolfaText(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Keyboard, Bass, Guitar &amp; Drum Notes
              </label>
              <textarea
                rows={4}
                value={bandNotesText}
                onChange={(e) => setBandNotesText(e.target.value)}
                placeholder="LH/RH keyboard voicings, bass pattern, guitar style, drum groove..."
                className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
              />
            </div>
          </div>

          {isAdmin && (
            <label className="flex items-center gap-2 text-xs font-medium cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="rounded accent-[var(--gc-accent)]"
              />
              <span>Publish song globally to the Gospel Song Library</span>
            </label>
          )}

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[var(--gc-border)]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-[var(--gc-border)] text-xs font-medium cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-lg bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] text-xs font-semibold hover:opacity-90 disabled:opacity-50 cursor-pointer"
            >
              {saving ? 'Saving...' : isNew ? 'Save Song to Database' : 'Update Song'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
