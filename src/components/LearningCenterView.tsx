import React, { useMemo, useState } from 'react';
import { BookOpenCheck, CheckCircle2, Circle, Play, Search, Square } from 'lucide-react';
import { BUILT_IN_LEARNING_MATERIALS } from '../data/learningAndBooks';
import { LEARNING_CATEGORIES, LearningMaterialRecord } from '../types/songbook';

interface LearningCenterViewProps {
  practiceKeyLabel: string;
  cmsLessons: LearningMaterialRecord[];
  extraCategories?: string[];
  completedLessonIds: string[];
  activePlaybackId: string | null;
  activeChordIndex: number | null;
  onToggleLessonComplete: (lessonId: string) => void;
  onPlayChords: (id: string, chords: string[], bpm: number) => void;
  onStopPlayback: () => void;
  onPlaySingleChord: (token: string) => void;
}

export const LearningCenterView: React.FC<LearningCenterViewProps> = ({
  practiceKeyLabel,
  cmsLessons,
  extraCategories = [],
  completedLessonIds,
  activePlaybackId,
  activeChordIndex,
  onToggleLessonComplete,
  onPlayChords,
  onStopPlayback,
  onPlaySingleChord,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [search, setSearch] = useState('');

  const categories = useMemo(
    () => Array.from(new Set([...LEARNING_CATEGORIES, ...extraCategories])),
    [extraCategories]
  );

  const allLessons = useMemo(
    () => [...cmsLessons, ...BUILT_IN_LEARNING_MATERIALS],
    [cmsLessons]
  );

  const filteredLessons = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allLessons.filter((lesson) => {
      if (selectedCategory !== 'All' && lesson.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        lesson.title.toLowerCase().includes(q) ||
        lesson.summary.toLowerCase().includes(q) ||
        lesson.lessonContent.toLowerCase().includes(q) ||
        String(lesson.category).toLowerCase().includes(q)
      );
    });
  }, [allLessons, selectedCategory, search]);

  const completedCount = allLessons.filter((l) => completedLessonIds.includes(l.id)).length;

  return (
    <section className="py-10">
      <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-[var(--gc-text-muted)] mb-2">
            Music Learning Center · Structured Training Curriculum
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[var(--gc-text)] text-balance">
            Gospel Theory, Keys, Solfa, Guitar, Bass &amp; Choir Academy
          </h2>
          <p className="mt-2 text-base text-[var(--gc-text-secondary)] max-w-2xl leading-relaxed">
            Interactive lessons with live chord demonstrations in{' '}
            <strong className="font-semibold text-[var(--gc-accent)]">{practiceKeyLabel}</strong>.{' '}
            <span className="tabular-nums font-medium">
              Progress: {completedCount} of {allLessons.length} lessons completed.
            </span>
          </p>
        </div>

        <div className="w-full lg:w-80 no-print">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--gc-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search lessons, Solfa, NNS, drums..."
              className="w-full pl-10 pr-4 py-2.5 bg-[var(--gc-surface)] border border-[var(--gc-border-strong)] rounded-lg text-sm text-[var(--gc-text)] focus:outline-none focus:border-[var(--gc-accent)]"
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
          All Modules ({allLessons.length})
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

      <div className="space-y-6">
        {filteredLessons.map((lesson) => {
          const isCompleted = completedLessonIds.includes(lesson.id);
          const playbackKey = `lesson-${lesson.id}`;
          const isPlaying = activePlaybackId === playbackKey;

          return (
            <article
              key={lesson.id}
              className="bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-6 md:p-8 print-avoid-break"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                <div>
                  <div className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)] flex flex-wrap items-center gap-2 mb-1.5">
                    <span>{lesson.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lesson.level}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{lesson.durationMinutes} min study</span>
                  </div>
                  <h3 className="text-2xl font-serif font-semibold text-[var(--gc-text)]">
                    {lesson.title}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2 no-print">
                  <button
                    type="button"
                    onClick={() => onToggleLessonComplete(lesson.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                      isCompleted
                        ? 'bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] border-[var(--gc-accent)]'
                        : 'bg-[var(--gc-surface-muted)] border-[var(--gc-border-strong)] text-[var(--gc-text)] hover:border-[var(--gc-accent)]'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <Circle className="w-3.5 h-3.5" />
                    )}
                    <span>{isCompleted ? 'Completed' : 'Mark Completed'}</span>
                  </button>

                  {lesson.practiceChords.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        isPlaying
                          ? onStopPlayback()
                          : onPlayChords(playbackKey, lesson.practiceChords, 76)
                      }
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                        isPlaying
                          ? 'bg-[var(--gc-secondary)] text-white'
                          : 'bg-[var(--gc-surface-alt)] text-[var(--gc-text)] hover:bg-[var(--gc-accent)] hover:text-[var(--gc-accent-fg)]'
                      }`}
                    >
                      {isPlaying ? (
                        <>
                          <Square className="w-3.5 h-3.5 fill-current" />
                          <span>Stop Example</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Hear Exercise</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              <p className="text-sm font-medium text-[var(--gc-text-secondary)] mb-3">
                {lesson.summary}
              </p>
              <p className="text-sm text-[var(--gc-text-secondary)] leading-relaxed whitespace-pre-line mb-5">
                {lesson.lessonContent}
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-4 border-t border-[var(--gc-border)]">
                <div>
                  <span className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)] block mb-2">
                    Interactive Practice Chords ({practiceKeyLabel})
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {lesson.practiceChords.map((ch, idx) => (
                      <button
                        key={`${ch}-${idx}`}
                        type="button"
                        onClick={() => onPlaySingleChord(ch)}
                        className={`px-2.5 py-1 rounded text-xs font-mono cursor-pointer ${
                          isPlaying && activeChordIndex === idx
                            ? 'bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] font-semibold'
                            : 'bg-[var(--gc-surface-alt)] text-[var(--gc-text)] hover:bg-[var(--gc-accent)] hover:text-[var(--gc-accent-fg)]'
                        }`}
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                </div>

                {lesson.solfaExample && (
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)] flex items-center gap-1.5 mb-2">
                      <BookOpenCheck className="w-3.5 h-3.5 text-[var(--gc-accent)]" />
                      <span>Solfa / Rhythm Drill</span>
                    </span>
                    <div className="font-mono text-xs md:text-sm bg-[var(--gc-surface-muted)] border border-[var(--gc-border)] rounded px-3 py-2 text-[var(--gc-text)] overflow-x-auto whitespace-nowrap">
                      {lesson.solfaExample}
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
