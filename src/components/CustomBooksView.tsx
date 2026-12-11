import React, { useMemo, useState } from 'react';
import { Bookmark, BookOpen, Play, Printer, Search, Square } from 'lucide-react';
import { BUILT_IN_CUSTOM_BOOKS } from '../data/learningAndBooks';
import { BOOK_TYPES, CustomBookRecord } from '../types/songbook';

interface CustomBooksViewProps {
  practiceKeyLabel: string;
  cmsBooks: CustomBookRecord[];
  bookmarkedChapters: string[];
  activePlaybackId: string | null;
  onToggleBookmark: (bookmarkKey: string) => void;
  onPlayChords: (id: string, chords: string[], bpm: number) => void;
  onStopPlayback: () => void;
}

function parseNnsTokens(chart: string): string[] {
  const matches = chart.match(
    /\b[b#]?[1-7](?:maj7|maj9|add9|sus4|sus2|dim7|dim|m9|m7|m6|m|6|7|9)?(?:\/[b#]?[1-7][#]?)?\b/g
  );
  return matches ? matches.slice(0, 16) : ['1add9', '4maj7', '5sus4', '1add9'];
}

export const CustomBooksView: React.FC<CustomBooksViewProps> = ({
  practiceKeyLabel,
  cmsBooks,
  bookmarkedChapters,
  activePlaybackId,
  onToggleBookmark,
  onPlayChords,
  onStopPlayback,
}) => {
  const allBooks = useMemo(() => [...cmsBooks, ...BUILT_IN_CUSTOM_BOOKS], [cmsBooks]);
  const [selectedBookType, setSelectedBookType] = useState<string>('All');
  const [selectedBookId, setSelectedBookId] = useState<string>(allBooks[0]?.id || '');
  const [activeChapterNum, setActiveChapterNum] = useState<number>(1);
  const [chapterSearch, setChapterSearch] = useState('');

  const filteredBooks = useMemo(() => {
    const q = chapterSearch.trim().toLowerCase();
    return allBooks.filter((b) => {
      if (selectedBookType !== 'All' && b.bookType !== selectedBookType) return false;
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        (b.subtitle || '').toLowerCase().includes(q) ||
        b.chapters.some(
          (ch) =>
            ch.title.toLowerCase().includes(q) || ch.content.toLowerCase().includes(q)
        )
      );
    });
  }, [allBooks, selectedBookType, chapterSearch]);

  const activeBook = useMemo(() => {
    return (
      filteredBooks.find((b) => b.id === selectedBookId) ??
      filteredBooks[0] ??
      allBooks[0]
    );
  }, [filteredBooks, selectedBookId, allBooks]);

  const activeChapter = useMemo(() => {
    if (!activeBook) return null;
    return (
      activeBook.chapters.find((c) => c.chapterNumber === activeChapterNum) ??
      activeBook.chapters[0] ??
      null
    );
  }, [activeBook, activeChapterNum]);

  const bookmarkKey = activeBook && activeChapter ? `${activeBook.id}::ch${activeChapter.chapterNumber}` : '';
  const isBookmarked = bookmarkKey ? bookmarkedChapters.includes(bookmarkKey) : false;

  return (
    <section className="py-10">
      <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-[var(--gc-text-muted)] mb-2">
            Custom Songbook &amp; Theory Publications
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[var(--gc-text)] text-balance">
            G-Creative Published Books &amp; Training Manuals
          </h2>
          <p className="mt-2 text-base text-[var(--gc-text-secondary)] max-w-2xl leading-relaxed">
            Browse multi-chapter Gospel songbooks, music theory books, chord handbooks, keyboard workbooks, choir manuals, and Hausa-English learning books with chapter bookmarks and print support.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 no-print">
          <div className="relative w-64">
            <Search className="w-4 h-4 text-[var(--gc-text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={chapterSearch}
              onChange={(e) => setChapterSearch(e.target.value)}
              placeholder="Search books & chapters..."
              className="w-full pl-9 pr-3 py-2 bg-[var(--gc-surface)] border border-[var(--gc-border-strong)] rounded-lg text-sm text-[var(--gc-text)] focus:outline-none focus:border-[var(--gc-accent)]"
            />
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] text-xs font-medium cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Book</span>
          </button>
        </div>
      </div>

      {/* Book Type Filters */}
      <div className="mb-6 flex flex-wrap gap-1.5 p-1.5 bg-[var(--gc-surface-alt)] border border-[var(--gc-border)] rounded-lg no-print">
        <button
          type="button"
          onClick={() => setSelectedBookType('All')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
            selectedBookType === 'All'
              ? 'bg-[var(--gc-surface)] text-[var(--gc-text)] shadow-sm'
              : 'text-[var(--gc-text-muted)]'
          }`}
        >
          All Publications ({allBooks.length})
        </button>
        {BOOK_TYPES.map((bt) => (
          <button
            key={bt}
            type="button"
            onClick={() => setSelectedBookType(bt)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
              selectedBookType === bt
                ? 'bg-[var(--gc-surface)] text-[var(--gc-accent)] shadow-sm font-semibold'
                : 'text-[var(--gc-text-muted)]'
            }`}
          >
            {bt}
          </button>
        ))}
      </div>

      {filteredBooks.length === 0 || !activeBook ? (
        <div className="p-10 bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl text-center">
          <p className="text-sm text-[var(--gc-text-muted)]">No matching books found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Book Shelf + Chapter Navigation */}
          <aside className="lg:col-span-4 space-y-4 no-print">
            <div className="bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-4">
              <h3 className="text-xs uppercase tracking-wider font-semibold text-[var(--gc-text-muted)] mb-3">
                Select Publication
              </h3>
              <div className="space-y-2">
                {filteredBooks.map((book) => {
                  const selected = book.id === activeBook.id;
                  return (
                    <button
                      key={book.id}
                      type="button"
                      onClick={() => {
                        setSelectedBookId(book.id);
                        setActiveChapterNum(book.chapters[0]?.chapterNumber || 1);
                      }}
                      className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] border-[var(--gc-accent)]'
                          : 'bg-[var(--gc-surface-muted)] border-[var(--gc-border)] text-[var(--gc-text)] hover:border-[var(--gc-accent)]'
                      }`}
                    >
                      <div
                        className={`text-[11px] uppercase tracking-wider ${
                          selected ? 'opacity-80' : 'text-[var(--gc-text-muted)]'
                        }`}
                      >
                        {book.bookType}
                      </div>
                      <div className="text-sm font-serif font-semibold mt-0.5">{book.title}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-4">
              <h3 className="text-xs uppercase tracking-wider font-semibold text-[var(--gc-text-muted)] mb-3">
                Chapter Navigation
              </h3>
              <div className="space-y-1.5">
                {activeBook.chapters.map((ch) => {
                  const chKey = `${activeBook.id}::ch${ch.chapterNumber}`;
                  const marked = bookmarkedChapters.includes(chKey);
                  const current = activeChapter?.chapterNumber === ch.chapterNumber;
                  return (
                    <button
                      key={ch.chapterNumber}
                      type="button"
                      onClick={() => setActiveChapterNum(ch.chapterNumber)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between gap-2 cursor-pointer ${
                        current
                          ? 'bg-[var(--gc-surface-alt)] text-[var(--gc-text)] font-semibold border border-[var(--gc-border-strong)]'
                          : 'text-[var(--gc-text-secondary)] hover:bg-[var(--gc-surface-muted)]'
                      }`}
                    >
                      <span className="truncate">
                        Ch. {ch.chapterNumber}: {ch.title}
                      </span>
                      {marked && <Bookmark className="w-3.5 h-3.5 text-[var(--gc-accent)] fill-current shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Active Chapter Reader */}
          <div className="lg:col-span-8 bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-6 md:p-10">
            <div className="pb-5 mb-6 border-b border-[var(--gc-border)] flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-wider text-[var(--gc-text-muted)] mb-1">
                  {activeBook.bookType} · By {activeBook.authorName}
                </div>
                <h3 className="text-2xl md:text-3xl font-serif font-semibold text-[var(--gc-text)]">
                  {activeBook.title}
                </h3>
                {activeBook.subtitle && (
                  <p className="text-sm text-[var(--gc-text-secondary)] mt-1">
                    {activeBook.subtitle}
                  </p>
                )}
              </div>

              {activeChapter && (
                <button
                  type="button"
                  onClick={() => onToggleBookmark(bookmarkKey)}
                  className={`no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                    isBookmarked
                      ? 'bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] border-[var(--gc-accent)]'
                      : 'border-[var(--gc-border)] bg-[var(--gc-surface-muted)] text-[var(--gc-text)]'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                  <span>{isBookmarked ? 'Bookmarked' : 'Bookmark Chapter'}</span>
                </button>
              )}
            </div>

            {activeChapter && (
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--gc-accent)] mb-2">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Chapter {activeChapter.chapterNumber}</span>
                </div>
                <h4 className="text-xl font-serif font-semibold text-[var(--gc-text)] mb-4">
                  {activeChapter.title}
                </h4>
                <p className="text-base text-[var(--gc-text-secondary)] leading-relaxed whitespace-pre-line mb-6">
                  {activeChapter.content}
                </p>

                {activeChapter.chordProgression && (
                  <div className="p-4 rounded-lg border border-[var(--gc-border)] bg-[var(--gc-surface-muted)] mb-4">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className="text-xs uppercase tracking-wider font-semibold text-[var(--gc-text-muted)]">
                        Nashville Chord Progression ({practiceKeyLabel})
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const playId = `book-${bookmarkKey}`;
                          if (activePlaybackId === playId) onStopPlayback();
                          else
                            onPlayChords(
                              playId,
                              parseNnsTokens(activeChapter.chordProgression || ''),
                              78
                            );
                        }}
                        className="no-print inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] text-xs font-medium cursor-pointer"
                      >
                        {activePlaybackId === `book-${bookmarkKey}` ? (
                          <>
                            <Square className="w-3 h-3 fill-current" />
                            <span>Stop</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3 h-3 fill-current" />
                            <span>Play Chords</span>
                          </>
                        )}
                      </button>
                    </div>
                    <div className="font-mono text-sm text-[var(--gc-text)] overflow-x-auto whitespace-nowrap">
                      {activeChapter.chordProgression}
                    </div>
                  </div>
                )}

                {activeChapter.solfaNotes && (
                  <div className="p-4 rounded-lg border border-[var(--gc-border)] bg-[var(--gc-surface-muted)]">
                    <span className="text-xs uppercase tracking-wider font-semibold text-[var(--gc-text-muted)] block mb-1.5">
                      Tonic Sol-fa &amp; Rhythm Notes
                    </span>
                    <div className="font-mono text-sm text-[var(--gc-text)]">
                      {activeChapter.solfaNotes}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
