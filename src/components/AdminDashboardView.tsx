import React, { useState } from 'react';
import {
  BookPlus,
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  LogIn,
  Plus,
  Shield,
  Trash2,
} from 'lucide-react';
import { PROGRESSION_CATEGORIES } from '../data/progressions';
import {
  BOOK_TYPES,
  BookChapter,
  CategoryRecord,
  CmsProgressionRecord,
  CmsSongRecord,
  CustomBookRecord,
  LEARNING_CATEGORIES,
  LearningMaterialRecord,
  UserAdminRow,
} from '../types/songbook';

interface AdminDashboardViewProps {
  isSignedIn: boolean;
  isAdmin: boolean;
  userEmail: string | null;
  cmsSongs: CmsSongRecord[];
  cmsProgressions: CmsProgressionRecord[];
  cmsLessons: LearningMaterialRecord[];
  cmsBooks: CustomBookRecord[];
  cmsCategories: CategoryRecord[];
  adminUsers: UserAdminRow[];
  onSignIn: () => Promise<void>;
  onOpenAddSongModal: () => void;
  onOpenEditSongModal: (song: CmsSongRecord) => void;
  onDeleteSong: (songId: string) => Promise<void>;
  onToggleSongPublished: (song: CmsSongRecord) => Promise<void>;
  onSaveProgression: (
    prog: Omit<CmsProgressionRecord, 'authorUid' | 'createdAt' | 'updatedAt'>,
    isNew: boolean
  ) => Promise<void>;
  onDeleteProgression: (progId: string) => Promise<void>;
  onToggleProgressionPublished: (prog: CmsProgressionRecord) => Promise<void>;
  onSaveLesson: (mat: Omit<LearningMaterialRecord, 'authorUid'>, isNew: boolean) => Promise<void>;
  onDeleteLesson: (matId: string) => Promise<void>;
  onSaveBook: (book: Omit<CustomBookRecord, 'authorUid'>, isNew: boolean) => Promise<void>;
  onDeleteBook: (bookId: string) => Promise<void>;
  onSaveCategory: (cat: CategoryRecord, isNew: boolean) => Promise<void>;
  onDeleteCategory: (catId: string) => Promise<void>;
  onUpdateUserRole: (uid: string, role: 'member' | 'editor' | 'admin') => Promise<void>;
}

type AdminTab = 'songs' | 'progressions' | 'learning' | 'books' | 'categories' | 'users';

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  isSignedIn,
  isAdmin,
  userEmail,
  cmsSongs,
  cmsProgressions,
  cmsLessons,
  cmsBooks,
  cmsCategories,
  adminUsers,
  onSignIn,
  onOpenAddSongModal,
  onOpenEditSongModal,
  onDeleteSong,
  onToggleSongPublished,
  onSaveProgression,
  onDeleteProgression,
  onToggleProgressionPublished,
  onSaveLesson,
  onDeleteLesson,
  onSaveBook,
  onDeleteBook,
  onSaveCategory,
  onDeleteCategory,
  onUpdateUserRole,
}) => {
  const [tab, setTab] = useState<AdminTab>('songs');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // Progression Form State
  const [progCat, setProgCat] = useState<string>(PROGRESSION_CATEGORIES[0]);
  const [progTitle, setProgTitle] = useState('');
  const [progChart, setProgChart] = useState('| 1add9 | 5/7 | 6m9 | 4maj7 5sus4 |');
  const [progChordsStr, setProgChordsStr] = useState('1add9, 5/7, 6m9, 4maj7, 5sus4');
  const [progBpm, setProgBpm] = useState(84);
  const [progTime, setProgTime] = useState('4/4');
  const [progUsage, setProgUsage] = useState('');

  // Learning Material Form State
  const [lessonCat, setLessonCat] = useState<string>(LEARNING_CATEGORIES[0]);
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonLevel, setLessonLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [lessonSummary, setLessonSummary] = useState('');
  const [lessonContent, setLessonContent] = useState('');
  const [lessonChordsStr, setLessonChordsStr] = useState('1add9, 5/7, 6m7, 4maj7');
  const [lessonSolfa, setLessonSolfa] = useState('| d : m | s : t |');
  const [lessonMins, setLessonMins] = useState(25);

  // Custom Book Form State
  const [bookType, setBookType] = useState<string>(BOOK_TYPES[0]);
  const [bookTitle, setBookTitle] = useState('');
  const [bookSubtitle, setBookSubtitle] = useState('');
  const [bookAuthor, setBookAuthor] = useState('G-Creative / G-Best Sound');
  const [chapters, setChapters] = useState<BookChapter[]>([
    {
      chapterNumber: 1,
      title: 'Chapter 1: Opening Foundations',
      content: '',
      chordProgression: '| 1add9 | 4maj7 | 5sus4 | 1add9 |',
      solfaNotes: '| d : m | s : d\' |',
    },
  ]);

  // Category Form State
  const [catSection, setCatSection] = useState<'song' | 'progression' | 'learning' | 'book'>('song');
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');

  if (!isSignedIn) {
    return (
      <section className="py-12">
        <div className="max-w-xl mx-auto bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-8 text-center">
          <Shield className="w-10 h-10 text-[var(--gc-accent)] mx-auto mb-3" />
          <h2 className="text-2xl font-serif font-semibold mb-2">Administrator Console</h2>
          <p className="text-sm text-[var(--gc-text-secondary)] mb-5">
            Sign in with your verified administrator Google account to manage songs, progressions,
            learning materials, custom books, categories, and user permissions.
          </p>
          <button
            type="button"
            onClick={() => void onSignIn()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] text-xs font-semibold cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In with Google</span>
          </button>
        </div>
      </section>
    );
  }

  if (!isAdmin) {
    return (
      <section className="py-12">
        <div className="max-w-xl mx-auto bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-8 text-center">
          <Shield className="w-10 h-10 text-[var(--gc-secondary)] mx-auto mb-3" />
          <h2 className="text-2xl font-serif font-semibold mb-2">Restricted Admin Area</h2>
          <p className="text-sm text-[var(--gc-text-secondary)] mb-2">
            Signed in as <strong>{userEmail}</strong> (Member access).
          </p>
          <p className="text-xs text-[var(--gc-text-muted)]">
            Administrator privileges are enforced by Firestore security rules. You can still add and
            manage your own draft songs, favourites, playlists, and practice sessions from the Song
            Library and User Dashboard.
          </p>
        </div>
      </section>
    );
  }

  const handleAddProgression = async (e: React.FormEvent) => {
    e.preventDefault();
    const playbackChords = progChordsStr
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    await onSaveProgression(
      {
        id: '',
        category: progCat,
        title: progTitle,
        nnsChart: progChart,
        playbackChords: playbackChords.length ? playbackChords : ['1add9', '4maj7', '5sus4'],
        suggestedBpm: progBpm,
        timeSignature: progTime,
        usageGuide: progUsage || 'Custom Gospel progression added via Admin Console.',
        published: true,
      },
      true
    );
    setProgTitle('');
    setProgUsage('');
    setStatusMsg('Progression published to Firestore.');
  };

  const handleAddLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    const practiceChords = lessonChordsStr
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    await onSaveLesson(
      {
        id: '',
        category: lessonCat,
        title: lessonTitle,
        level: lessonLevel,
        summary: lessonSummary,
        lessonContent,
        practiceChords: practiceChords.length ? practiceChords : ['1', '4', '5'],
        solfaExample: lessonSolfa,
        durationMinutes: lessonMins,
        published: true,
      },
      true
    );
    setLessonTitle('');
    setLessonSummary('');
    setLessonContent('');
    setStatusMsg('Learning material published to Music Learning Center.');
  };

  const handleAddBook = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSaveBook(
      {
        id: '',
        bookType,
        title: bookTitle,
        subtitle: bookSubtitle,
        authorName: bookAuthor,
        chapters,
        published: true,
      },
      true
    );
    setBookTitle('');
    setBookSubtitle('');
    setChapters([
      {
        chapterNumber: 1,
        title: 'Chapter 1',
        content: '',
        chordProgression: '| 1add9 | 4maj7 | 5sus4 | 1add9 |',
        solfaNotes: '| d : m | s : d\' |',
      },
    ]);
    setStatusMsg('Custom book published to Custom Publications.');
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSaveCategory(
      {
        id: '',
        section: catSection,
        name: catName,
        description: catDesc,
        published: true,
      },
      true
    );
    setCatName('');
    setCatDesc('');
    setStatusMsg('Category saved to Firestore.');
  };

  return (
    <section className="py-10 space-y-6">
      <div className="border-b border-[var(--gc-border)] pb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-[var(--gc-accent)] font-semibold mb-1">
            Verified Administrator · {userEmail}
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold">
            G-Creative Admin Content &amp; Permission Console
          </h2>
        </div>
        {statusMsg && (
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--gc-accent)]">
            <CheckCircle2 className="w-4 h-4" />
            <span>{statusMsg}</span>
          </div>
        )}
      </div>

      {/* Admin Section Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1.5 bg-[var(--gc-surface-alt)] border border-[var(--gc-border)] rounded-lg">
        {(
          [
            { id: 'songs', label: `Songs (${cmsSongs.length})` },
            { id: 'progressions', label: `Progressions (${cmsProgressions.length})` },
            { id: 'learning', label: `Learning Materials (${cmsLessons.length})` },
            { id: 'books', label: `Custom Books (${cmsBooks.length})` },
            { id: 'categories', label: `Categories (${cmsCategories.length})` },
            { id: 'users', label: `Users & Permissions (${adminUsers.length})` },
          ] as { id: AdminTab; label: string }[]
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`px-3.5 py-2 text-xs font-medium rounded-md cursor-pointer ${
              tab === item.id
                ? 'bg-[var(--gc-surface)] text-[var(--gc-accent)] font-semibold shadow-sm'
                : 'text-[var(--gc-text-muted)] hover:text-[var(--gc-text)]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* TAB 1: MANAGE SONGS */}
      {tab === 'songs' && (
        <div className="bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-xl font-serif font-semibold">CMS Songs Management</h3>
            <button
              type="button"
              onClick={onOpenAddSongModal}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Song</span>
            </button>
          </div>
          {cmsSongs.length === 0 ? (
            <p className="text-sm text-[var(--gc-text-muted)]">
              No custom CMS songs in Firestore yet. Click "Add New Song" to publish one.
            </p>
          ) : (
            <div className="divide-y divide-[var(--gc-border)]">
              {cmsSongs.map((s) => (
                <div key={s.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-semibold text-sm">{s.title}</div>
                    <div className="text-xs text-[var(--gc-text-muted)]">
                      {s.libraryCategory} · {s.style} · {s.bpm} BPM ·{' '}
                      <strong>{s.published ? 'Published' : 'Unpublished Draft'}</strong>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void onToggleSongPublished(s)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[var(--gc-border)] text-xs cursor-pointer"
                    >
                      {s.published ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{s.published ? 'Unpublish' : 'Publish'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenEditSongModal(s)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[var(--gc-border)] text-xs cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    {confirmDeleteId === s.id ? (
                      <button
                        type="button"
                        onClick={() => {
                          void onDeleteSong(s.id);
                          setConfirmDeleteId(null);
                        }}
                        className="px-2.5 py-1.5 rounded bg-red-700 text-white text-xs font-semibold cursor-pointer"
                      >
                        Confirm Delete
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(s.id)}
                        className="p-1.5 rounded border border-red-400/50 text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: MANAGE PROGRESSIONS */}
      {tab === 'progressions' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddProgression}
            className="lg:col-span-5 bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-6 space-y-3 text-sm"
          >
            <h3 className="text-lg font-serif font-semibold">Add Gospel Progression</h3>
            <select
              value={progCat}
              onChange={(e) => setProgCat(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
            >
              {PROGRESSION_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              type="text"
              required
              value={progTitle}
              onChange={(e) => setProgTitle(e.target.value)}
              placeholder="Progression Title"
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
            />
            <input
              type="text"
              required
              value={progChart}
              onChange={(e) => setProgChart(e.target.value)}
              placeholder="NNS Chart e.g. | 1add9 | 5/7 | 6m9 | 4maj7 |"
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] font-mono text-xs"
            />
            <input
              type="text"
              required
              value={progChordsStr}
              onChange={(e) => setProgChordsStr(e.target.value)}
              placeholder="Comma-separated chords for player"
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] font-mono text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                value={progBpm}
                onChange={(e) => setProgBpm(Number(e.target.value))}
                className="px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
              />
              <input
                type="text"
                value={progTime}
                onChange={(e) => setProgTime(e.target.value)}
                className="px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
              />
            </div>
            <textarea
              rows={3}
              required
              value={progUsage}
              onChange={(e) => setProgUsage(e.target.value)}
              placeholder="How to use this progression in worship or praise..."
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] text-xs font-semibold cursor-pointer"
            >
              Publish Progression
            </button>
          </form>

          <div className="lg:col-span-7 bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-6">
            <h3 className="text-lg font-serif font-semibold mb-4">
              Custom Published Progressions
            </h3>
            {cmsProgressions.length === 0 ? (
              <p className="text-sm text-[var(--gc-text-muted)]">
                No custom progressions added yet (all 110 built-in progressions are live in the
                Progression Library).
              </p>
            ) : (
              <div className="divide-y divide-[var(--gc-border)]">
                {cmsProgressions.map((p) => (
                  <div key={p.id} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-sm">{p.title}</div>
                      <div className="text-xs font-mono text-[var(--gc-text-muted)]">
                        {p.nnsChart} · {p.published ? 'Published' : 'Hidden'}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void onToggleProgressionPublished(p)}
                        className="px-2.5 py-1 rounded border border-[var(--gc-border)] text-xs cursor-pointer"
                      >
                        {p.published ? 'Unpublish' : 'Publish'}
                      </button>
                      <button
                        type="button"
                        onClick={() => void onDeleteProgression(p.id)}
                        className="p-1.5 rounded border border-red-400/50 text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: LEARNING MATERIALS */}
      {tab === 'learning' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddLesson}
            className="lg:col-span-5 bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-6 space-y-3 text-sm"
          >
            <h3 className="text-lg font-serif font-semibold">Upload Learning Material</h3>
            <select
              value={lessonCat}
              onChange={(e) => setLessonCat(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
            >
              {LEARNING_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              type="text"
              required
              value={lessonTitle}
              onChange={(e) => setLessonTitle(e.target.value)}
              placeholder="Lesson Title"
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={lessonLevel}
                onChange={(e) =>
                  setLessonLevel(e.target.value as 'Beginner' | 'Intermediate' | 'Advanced')
                }
                className="px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
              <input
                type="number"
                value={lessonMins}
                onChange={(e) => setLessonMins(Number(e.target.value))}
                placeholder="Minutes"
                className="px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
              />
            </div>
            <input
              type="text"
              required
              value={lessonSummary}
              onChange={(e) => setLessonSummary(e.target.value)}
              placeholder="Short lesson summary"
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
            />
            <textarea
              rows={4}
              required
              value={lessonContent}
              onChange={(e) => setLessonContent(e.target.value)}
              placeholder="Full teaching notes, chord explanations, or rhythmic drills..."
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
            />
            <input
              type="text"
              value={lessonChordsStr}
              onChange={(e) => setLessonChordsStr(e.target.value)}
              placeholder="Practice chords (comma separated)"
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] font-mono text-xs"
            />
            <input
              type="text"
              value={lessonSolfa}
              onChange={(e) => setLessonSolfa(e.target.value)}
              placeholder="Solfa example"
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] font-mono text-xs"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] text-xs font-semibold cursor-pointer"
            >
              Publish Lesson Module
            </button>
          </form>

          <div className="lg:col-span-7 bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-6">
            <h3 className="text-lg font-serif font-semibold mb-4">Uploaded Learning Modules</h3>
            {cmsLessons.length === 0 ? (
              <p className="text-sm text-[var(--gc-text-muted)]">
                No custom uploaded lessons yet (11 built-in academy modules are active).
              </p>
            ) : (
              <div className="divide-y divide-[var(--gc-border)]">
                {cmsLessons.map((l) => (
                  <div key={l.id} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-sm">{l.title}</div>
                      <div className="text-xs text-[var(--gc-text-muted)]">
                        {l.category} · {l.level} · {l.published ? 'Published' : 'Draft'}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void onSaveLesson({ ...l, published: !l.published }, false)}
                        className="px-2.5 py-1 rounded border border-[var(--gc-border)] text-xs cursor-pointer"
                      >
                        {l.published ? 'Unpublish' : 'Publish'}
                      </button>
                      <button
                        type="button"
                        onClick={() => void onDeleteLesson(l.id)}
                        className="p-1.5 rounded border border-red-400/50 text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: CUSTOM BOOKS */}
      {tab === 'books' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddBook}
            className="lg:col-span-6 bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-6 space-y-3 text-sm"
          >
            <h3 className="text-lg font-serif font-semibold flex items-center gap-2">
              <BookPlus className="w-4 h-4 text-[var(--gc-accent)]" />
              <span>Create &amp; Publish Custom Book</span>
            </h3>
            <select
              value={bookType}
              onChange={(e) => setBookType(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
            >
              {BOOK_TYPES.map((bt) => (
                <option key={bt} value={bt}>
                  {bt}
                </option>
              ))}
            </select>
            <input
              type="text"
              required
              value={bookTitle}
              onChange={(e) => setBookTitle(e.target.value)}
              placeholder="Book Title"
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
            />
            <input
              type="text"
              value={bookSubtitle}
              onChange={(e) => setBookSubtitle(e.target.value)}
              placeholder="Subtitle"
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
            />
            <input
              type="text"
              required
              value={bookAuthor}
              onChange={(e) => setBookAuthor(e.target.value)}
              placeholder="Author / Ministry Name"
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
            />

            <div className="space-y-3 pt-2 border-t border-[var(--gc-border)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--gc-text-muted)]">
                  Chapters ({chapters.length})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setChapters((prev) => [
                      ...prev,
                      {
                        chapterNumber: prev.length + 1,
                        title: `Chapter ${prev.length + 1}`,
                        content: '',
                        chordProgression: '',
                        solfaNotes: '',
                      },
                    ])
                  }
                  className="text-xs text-[var(--gc-accent)] font-semibold hover:underline cursor-pointer"
                >
                  + Add Chapter
                </button>
              </div>
              {chapters.map((ch, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg border border-[var(--gc-border)] bg-[var(--gc-surface-muted)] space-y-2"
                >
                  <input
                    type="text"
                    required
                    value={ch.title}
                    onChange={(e) =>
                      setChapters((prev) =>
                        prev.map((item, i) => (i === idx ? { ...item, title: e.target.value } : item))
                      )
                    }
                    placeholder="Chapter title"
                    className="w-full px-2.5 py-1.5 rounded border border-[var(--gc-border-strong)] bg-[var(--gc-surface)] text-xs"
                  />
                  <textarea
                    rows={3}
                    required
                    value={ch.content}
                    onChange={(e) =>
                      setChapters((prev) =>
                        prev.map((item, i) => (i === idx ? { ...item, content: e.target.value } : item))
                      )
                    }
                    placeholder="Chapter text..."
                    className="w-full px-2.5 py-1.5 rounded border border-[var(--gc-border-strong)] bg-[var(--gc-surface)] text-xs"
                  />
                  <input
                    type="text"
                    value={ch.chordProgression || ''}
                    onChange={(e) =>
                      setChapters((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, chordProgression: e.target.value } : item
                        )
                      )
                    }
                    placeholder="Optional NNS progression"
                    className="w-full px-2.5 py-1.5 rounded border border-[var(--gc-border-strong)] bg-[var(--gc-surface)] font-mono text-xs"
                  />
                </div>
              ))}
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] text-xs font-semibold cursor-pointer"
            >
              Publish Custom Book
            </button>
          </form>

          <div className="lg:col-span-6 bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-6">
            <h3 className="text-lg font-serif font-semibold mb-4">Published Custom Books</h3>
            {cmsBooks.length === 0 ? (
              <p className="text-sm text-[var(--gc-text-muted)]">
                No custom admin books created yet (6 built-in G-Creative publications are live).
              </p>
            ) : (
              <div className="divide-y divide-[var(--gc-border)]">
                {cmsBooks.map((b) => (
                  <div key={b.id} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-sm">{b.title}</div>
                      <div className="text-xs text-[var(--gc-text-muted)]">
                        {b.bookType} · {b.chapters.length} chapters ·{' '}
                        {b.published ? 'Published' : 'Unpublished'}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void onSaveBook({ ...b, published: !b.published }, false)}
                        className="px-2.5 py-1 rounded border border-[var(--gc-border)] text-xs cursor-pointer"
                      >
                        {b.published ? 'Unpublish' : 'Publish'}
                      </button>
                      <button
                        type="button"
                        onClick={() => void onDeleteBook(b.id)}
                        className="p-1.5 rounded border border-red-400/50 text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 5: CATEGORIES */}
      {tab === 'categories' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddCategory}
            className="lg:col-span-5 bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-6 space-y-3 text-sm"
          >
            <h3 className="text-lg font-serif font-semibold">Add Custom Category</h3>
            <select
              value={catSection}
              onChange={(e) =>
                setCatSection(e.target.value as 'song' | 'progression' | 'learning' | 'book')
              }
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
            >
              <option value="song">Gospel Song Library</option>
              <option value="progression">Progression Library</option>
              <option value="learning">Music Learning Center</option>
              <option value="book">Custom Publications</option>
            </select>
            <input
              type="text"
              required
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              placeholder="Category Name (e.g. Igbo Highlife Praise)"
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
            />
            <input
              type="text"
              value={catDesc}
              onChange={(e) => setCatDesc(e.target.value)}
              placeholder="Description (optional)"
              className="w-full px-3 py-2 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] text-xs font-semibold cursor-pointer"
            >
              Save Category
            </button>
          </form>

          <div className="lg:col-span-7 bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-6">
            <h3 className="text-lg font-serif font-semibold mb-4">Custom Categories</h3>
            {cmsCategories.length === 0 ? (
              <p className="text-sm text-[var(--gc-text-muted)]">No custom categories added yet.</p>
            ) : (
              <div className="divide-y divide-[var(--gc-border)]">
                {cmsCategories.map((c) => (
                  <div key={c.id} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-sm">{c.name}</div>
                      <div className="text-xs text-[var(--gc-text-muted)]">
                        Section: {c.section} · {c.published ? 'Active' : 'Hidden'}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void onSaveCategory({ ...c, published: !c.published }, false)}
                        className="px-2.5 py-1 rounded border border-[var(--gc-border)] text-xs cursor-pointer"
                      >
                        {c.published ? 'Hide' : 'Show'}
                      </button>
                      <button
                        type="button"
                        onClick={() => void onDeleteCategory(c.id)}
                        className="p-1.5 rounded border border-red-400/50 text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 6: USERS & PERMISSIONS */}
      {tab === 'users' && (
        <div className="bg-[var(--gc-surface)] border border-[var(--gc-border)] rounded-xl p-6">
          <h3 className="text-xl font-serif font-semibold mb-4">User Directory &amp; Permissions</h3>
          {adminUsers.length === 0 ? (
            <p className="text-sm text-[var(--gc-text-muted)]">No registered users loaded yet.</p>
          ) : (
            <div className="divide-y divide-[var(--gc-border)]">
              {adminUsers.map((u) => (
                <div key={u.uid} className="py-3 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-semibold text-sm">{u.displayName}</div>
                    <div className="text-xs font-mono text-[var(--gc-text-muted)]">
                      UID: {u.uid} · Role: {u.role}
                    </div>
                  </div>
                  <select
                    value={u.role}
                    onChange={(e) =>
                      void onUpdateUserRole(u.uid, e.target.value as 'member' | 'editor' | 'admin')
                    }
                    className="px-3 py-1.5 rounded-lg border border-[var(--gc-border-strong)] bg-[var(--gc-bg)] text-xs font-medium cursor-pointer"
                  >
                    <option value="member">Member</option>
                    <option value="editor">Editor</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
