import React, { useMemo, useState } from 'react';
import { Play, Square, Search } from 'lucide-react';
import { ALL_PROGRESSIONS, PROGRESSION_CATEGORIES } from '../data/progressions';
import { CmsProgressionRecord } from '../types/songbook';

interface ProgressionLibraryViewProps {
  practiceKeyLabel: string;
  activePlaybackId: string | null;
  activeChordIndex: number | null;
  cmsProgressions?: CmsProgressionRecord[];
  extraCategories?: string[];
  onPlayProgression: (id: string, chords: string[], bpm: number) => void;
  onStopPlayback: () => void;
  onPlaySingleChord: (token: string) => void;
}

export const ProgressionLibraryView: React.FC<ProgressionLibraryViewProps> = ({
  practiceKeyLabel,
  activePlaybackId,
  activeChordIndex,
  cmsProgressions = [],
  extraCategories = [],
  onPlayProgression,
  onStopPlayback,
  onPlaySingleChord,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(
    () => Array.from(new Set([...PROGRESSION_CATEGORIES, ...extraCategories])),
    [extraCategories]
  );

  const combinedProgressions = useMemo(() => {
    const mappedCms = cmsProgressions.map((p, idx) => ({
      id: 1000 + idx + 1,
      cmsId: p.id,
      category: p.category,
      title: p.title,
      nnsChart: p.nnsChart,
      playbackChords: p.playbackChords,
      suggestedBpm: p.suggestedBpm,
      timeSignature: p.timeSignature,
      usageGuide: p.usageGuide,
      isCustom: true,
    }));
    const builtIn = ALL_PROGRESSIONS.map((p) => ({ ...p, isCustom: false, cmsId: '' }));
    return [...mappedCms, ...builtIn];
  }, [cmsProgressions]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return combinedProgressions.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.nnsChart.toLowerCase().includes(q) ||
        item.usageGuide.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [combinedProgressions, selectedCategory, searchQuery]);

  return (
    <section id="progressions" className="py-10">
      <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-[var(--gc-text-muted)] mb-2">
            Gospel Progression Library · Nashville Number System
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[var(--gc-text)] text-balance">
            Gospel Chord Progressions Library ({combinedProgressions.length})
          </h2>
          <p className="mt-2 text-base text-[var(--gc-text-secondary)] max-w-2xl leading-relaxed">
            Includes all 100 core Gospel progressions plus Advanced Jazz Gospel Chords and
            administrator-published progressions—playable live in{' '}
            <strong className="font-semibold text-[var(--gc-accent)]">{practiceKeyLabel}</strong>.
          </p>
        </div>

        <div className="w-full lg:w-80 no-print">
          <label htmlFor="progression-search" className="sr-only">
            Search progressions
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--gc-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="progression-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by title, chord (6m9), or use..."
              className="w-full pl-10 pr-4 py-2.5 bg-[var(--gc-surface)] border border-[var(--gc-border-strong)] rounded-lg text-sm text-[var(--gc-text)] placeholder:text-[var(--gc-text-muted)] focus:outline-none focus:border-[var(--gc-accent)]"
            />
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="mb-8 flex flex-wrap gap-1.5 p-1.5 bg-[var(--gc-surface-alt)] border border-[var(--gc-border)] rounded-lg no-print">
        <button
          type="button"
          onClick={() => setSelectedCategory('All')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            selectedCategory === 'All'
              ? 'bg-[var(--gc-surface)] text-[var(--gc-text)] shadow-sm'
              : 'text-[var(--gc-text-muted)] hover:text-[var(--gc-text)]'
          }`}
        >
          All ({combinedProgressions.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[var(--gc-surface)] text-[var(--gc-accent)] shadow-sm font-semibold'
                : 'text-[var(--gc-text-muted)] hover:text-[var(--gc-text)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mb-4 text-xs text-[var(--gc-text-muted)] tabular-nums">
        Showing {filtered.length} of {combinedProgressions.length} progressions
        {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
      </div>

      {filtered.length === 0 ? (
        <div className="p-10 bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl text-center">
          <p className="text-base font-medium text-[var(--gc-text)]">
            No progressions match your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="mt-3 px-4 py-2 text-xs font-medium bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] rounded-md cursor-pointer"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((prog) => {
            const playbackKey = prog.isCustom ? `cms-prog-${prog.cmsId}` : `prog-${prog.id}`;
            const isPlayingThis = activePlaybackId === playbackKey;

            return (
              <div
                key={playbackKey}
                className="bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-5 flex flex-col justify-between print-avoid-break"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="text-xs text-[var(--gc-text-muted)] flex flex-wrap items-center gap-2">
                      <span className="font-mono tabular-nums font-semibold text-[var(--gc-text)]">
                        {prog.isCustom ? 'CMS' : `#${String(prog.id).padStart(3, '0')}`}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{prog.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {prog.suggestedBpm} BPM ({prog.timeSignature})
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        isPlayingThis
                          ? onStopPlayback()
                          : onPlayProgression(playbackKey, prog.playbackChords, prog.suggestedBpm)
                      }
                      className={`no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isPlayingThis
                          ? 'bg-[var(--gc-secondary)] text-white'
                          : 'bg-[var(--gc-surface-muted)] border border-[var(--gc-border-strong)] text-[var(--gc-text)] hover:border-[var(--gc-accent)] hover:text-[var(--gc-accent)]'
                      }`}
                    >
                      {isPlayingThis ? (
                        <>
                          <Square className="w-3 h-3 fill-current" />
                          <span>Stop</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3 h-3 fill-current" />
                          <span>Play</span>
                        </>
                      )}
                    </button>
                  </div>

                  <h3 className="text-lg font-serif font-semibold text-[var(--gc-text)] mb-3">
                    {prog.title}
                  </h3>

                  <div className="font-mono text-sm text-[var(--gc-text)] bg-[var(--gc-surface-muted)] border border-[var(--gc-border)] rounded-md px-3.5 py-2.5 mb-3 overflow-x-auto whitespace-nowrap tabular-nums">
                    {prog.nnsChart}
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-3 no-print">
                    {prog.playbackChords.map((ch, idx) => {
                      const active = isPlayingThis && activeChordIndex === idx;
                      return (
                        <button
                          key={`${ch}-${idx}`}
                          type="button"
                          onClick={() => onPlaySingleChord(ch)}
                          className={`px-2 py-0.5 rounded text-xs font-mono transition-colors cursor-pointer ${
                            active
                              ? 'bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] font-semibold'
                              : 'bg-[var(--gc-surface-alt)] text-[var(--gc-text-secondary)] hover:bg-[var(--gc-accent)] hover:text-[var(--gc-accent-fg)]'
                          }`}
                        >
                          {ch}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <p className="text-xs text-[var(--gc-text-muted)] leading-relaxed pt-2.5 border-t border-[var(--gc-border)]">
                  <strong className="font-semibold text-[var(--gc-text)]">How to use:</strong>{' '}
                  {prog.usageGuide}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
