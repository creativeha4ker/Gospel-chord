import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { OperationType, auth, db, googleProvider, handleFirestoreError } from '../firebase';
import {
  CategoryRecord,
  CmsProgressionRecord,
  CmsSongRecord,
  CustomBookRecord,
  LearningMaterialRecord,
  PracticeSession,
  ThemePreferences,
  UserAdminRow,
  UserPlaylist,
  UserSettings,
} from '../types/songbook';
import { DEFAULT_THEME_PREFS, applyThemeToDocument } from '../utils/themes';

const BOOTSTRAP_ADMIN_EMAIL = 'geecreative246@gmail.com';
const LOCAL_SETTINGS_KEY = 'gcreative_user_settings_v2';

function makeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now()}-${rand}`;
}

function defaultSettings(uid: string): UserSettings {
  return {
    ownerId: uid || 'guest',
    ...DEFAULT_THEME_PREFS,
    practiceKey: 'G Major',
    recentThemes: [DEFAULT_THEME_PREFS.themeId],
    favoriteSongIds: [],
    recentSongIds: ['builtin-1'],
    recentChords: ['1add9', '5/7', '6m9', '4maj7'],
    completedLessonIds: [],
    bookmarkedChapters: [],
  };
}

interface FirebaseContextValue {
  authReady: boolean;
  user: User | null;
  userRole: 'member' | 'editor' | 'admin';
  isAdmin: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;

  settings: UserSettings;
  updateThemePreferences: (prefs: ThemePreferences) => Promise<void>;
  setPracticeKeyPref: (keyLabel: string) => Promise<void>;
  toggleFavoriteSong: (songKey: string) => Promise<void>;
  recordRecentSong: (songKey: string) => Promise<void>;
  recordRecentChord: (chordToken: string) => Promise<void>;
  toggleLessonComplete: (lessonId: string) => Promise<void>;
  toggleBookmarkChapter: (bookmarkKey: string) => Promise<void>;

  playlists: UserPlaylist[];
  createPlaylist: (name: string, description: string, initialSongKey?: string) => Promise<void>;
  toggleSongInPlaylist: (playlistId: string, songKey: string) => Promise<void>;
  deletePlaylist: (playlistId: string) => Promise<void>;

  practiceSessions: PracticeSession[];
  logPracticeSession: (
    songTitle: string,
    practiceKey: string,
    bpm: number,
    durationMinutes: number,
    notes: string
  ) => Promise<void>;
  deletePracticeSession: (sessionId: string) => Promise<void>;

  cmsSongs: CmsSongRecord[];
  cmsProgressions: CmsProgressionRecord[];
  cmsLessons: LearningMaterialRecord[];
  cmsBooks: CustomBookRecord[];
  cmsCategories: CategoryRecord[];
  adminUsers: UserAdminRow[];

  saveSong: (song: Omit<CmsSongRecord, 'authorUid' | 'createdAt' | 'updatedAt'>, isNew: boolean) => Promise<void>;
  deleteSong: (songId: string) => Promise<void>;
  toggleSongPublished: (song: CmsSongRecord) => Promise<void>;

  saveProgression: (
    prog: Omit<CmsProgressionRecord, 'authorUid' | 'createdAt' | 'updatedAt'>,
    isNew: boolean
  ) => Promise<void>;
  deleteProgression: (progId: string) => Promise<void>;
  toggleProgressionPublished: (prog: CmsProgressionRecord) => Promise<void>;

  saveLearningMaterial: (
    mat: Omit<LearningMaterialRecord, 'authorUid'>,
    isNew: boolean
  ) => Promise<void>;
  deleteLearningMaterial: (matId: string) => Promise<void>;

  saveCustomBook: (book: Omit<CustomBookRecord, 'authorUid'>, isNew: boolean) => Promise<void>;
  deleteCustomBook: (bookId: string) => Promise<void>;

  saveCategory: (cat: CategoryRecord, isNew: boolean) => Promise<void>;
  deleteCategory: (catId: string) => Promise<void>;

  updateUserRole: (targetUid: string, newRole: 'member' | 'editor' | 'admin') => Promise<void>;
  refreshPublicAndUserData: () => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextValue | null>(null);

export const FirebaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [userRole, setUserRole] = useState<'member' | 'editor' | 'admin'>('member');
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [settings, setSettings] = useState<UserSettings>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_SETTINGS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<UserSettings>;
        return { ...defaultSettings('guest'), ...parsed };
      }
    } catch {
      // ignore
    }
    return defaultSettings('guest');
  });

  const [playlists, setPlaylists] = useState<UserPlaylist[]>([]);
  const [practiceSessions, setPracticeSessions] = useState<PracticeSession[]>([]);
  const [cmsSongs, setCmsSongs] = useState<CmsSongRecord[]>([]);
  const [cmsProgressions, setCmsProgressions] = useState<CmsProgressionRecord[]>([]);
  const [cmsLessons, setCmsLessons] = useState<LearningMaterialRecord[]>([]);
  const [cmsBooks, setCmsBooks] = useState<CustomBookRecord[]>([]);
  const [cmsCategories, setCmsCategories] = useState<CategoryRecord[]>([]);
  const [adminUsers, setAdminUsers] = useState<UserAdminRow[]>([]);

  // Apply theme CSS vars whenever settings change
  useEffect(() => {
    applyThemeToDocument({
      themeId: settings.themeId,
      mode: settings.mode,
      accentColor: settings.accentColor,
      fontSize: settings.fontSize,
      fontFamily: settings.fontFamily,
    });
    try {
      localStorage.setItem(LOCAL_SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // ignore
    }
  }, [settings]);

  const loadContentCollections = useCallback(
    async (currentUser: User | null, adminFlag: boolean) => {
      // Load published songs + user's own draft songs (or all if admin)
      try {
        const songsMap = new Map<string, CmsSongRecord>();
        if (adminFlag) {
          const snap = await getDocs(query(collection(db, 'songs'), limit(150)));
          snap.forEach((d) => songsMap.set(d.id, d.data() as CmsSongRecord));
        } else {
          const pubSnap = await getDocs(
            query(collection(db, 'songs'), where('published', '==', true), limit(100))
          );
          pubSnap.forEach((d) => songsMap.set(d.id, d.data() as CmsSongRecord));
          if (currentUser) {
            const ownSnap = await getDocs(
              query(collection(db, 'songs'), where('authorUid', '==', currentUser.uid), limit(50))
            );
            ownSnap.forEach((d) => songsMap.set(d.id, d.data() as CmsSongRecord));
          }
        }
        setCmsSongs(Array.from(songsMap.values()));
      } catch (err) {
        console.warn('Songs load warning:', err);
      }

      // Load progressions
      try {
        const progMap = new Map<string, CmsProgressionRecord>();
        if (adminFlag) {
          const snap = await getDocs(query(collection(db, 'progressions'), limit(150)));
          snap.forEach((d) => progMap.set(d.id, d.data() as CmsProgressionRecord));
        } else {
          const pubSnap = await getDocs(
            query(collection(db, 'progressions'), where('published', '==', true), limit(100))
          );
          pubSnap.forEach((d) => progMap.set(d.id, d.data() as CmsProgressionRecord));
          if (currentUser) {
            const ownSnap = await getDocs(
              query(
                collection(db, 'progressions'),
                where('authorUid', '==', currentUser.uid),
                limit(50)
              )
            );
            ownSnap.forEach((d) => progMap.set(d.id, d.data() as CmsProgressionRecord));
          }
        }
        setCmsProgressions(Array.from(progMap.values()));
      } catch (err) {
        console.warn('Progressions load warning:', err);
      }

      // Load learningMaterials
      try {
        const q = adminFlag
          ? query(collection(db, 'learningMaterials'), limit(100))
          : query(collection(db, 'learningMaterials'), where('published', '==', true), limit(100));
        const snap = await getDocs(q);
        setCmsLessons(snap.docs.map((d) => d.data() as LearningMaterialRecord));
      } catch (err) {
        console.warn('Learning materials load warning:', err);
      }

      // Load customBooks
      try {
        const q = adminFlag
          ? query(collection(db, 'customBooks'), limit(50))
          : query(collection(db, 'customBooks'), where('published', '==', true), limit(50));
        const snap = await getDocs(q);
        setCmsBooks(snap.docs.map((d) => d.data() as CustomBookRecord));
      } catch (err) {
        console.warn('Custom books load warning:', err);
      }

      // Load categories
      try {
        const q = adminFlag
          ? query(collection(db, 'categories'), limit(80))
          : query(collection(db, 'categories'), where('published', '==', true), limit(80));
        const snap = await getDocs(q);
        setCmsCategories(snap.docs.map((d) => d.data() as CategoryRecord));
      } catch (err) {
        console.warn('Categories load warning:', err);
      }

      // Load Admin User Directory if Admin
      if (adminFlag) {
        try {
          const usersSnap = await getDocs(query(collection(db, 'users'), limit(100)));
          const rows: UserAdminRow[] = usersSnap.docs.map((d) => {
            const data = d.data() as {
              uid: string;
              displayName: string;
              photoUrl?: string;
              role: 'member' | 'editor' | 'admin';
            };
            return {
              uid: data.uid,
              displayName: data.displayName,
              photoUrl: data.photoUrl,
              role: data.role,
            };
          });
          setAdminUsers(rows);
        } catch (err) {
          console.warn('Admin user list load warning:', err);
        }
      } else {
        setAdminUsers([]);
      }
    },
    []
  );

  const loadUserWorkspace = useCallback(async (u: User) => {
    try {
      const settingsRef = doc(db, 'users', u.uid, 'preferences', 'settings');
      const snap = await getDoc(settingsRef);
      if (snap.exists()) {
        const data = snap.data() as UserSettings;
        setSettings((prev) => ({
          ...prev,
          ...data,
          ownerId: u.uid,
        }));
      } else {
        const initial: UserSettings = {
          ...defaultSettings(u.uid),
          themeId: settings.themeId,
          mode: settings.mode,
          accentColor: settings.accentColor,
          fontSize: settings.fontSize,
          fontFamily: settings.fontFamily,
          practiceKey: settings.practiceKey,
        };
        await setDoc(settingsRef, { ...initial, updatedAt: serverTimestamp() });
        setSettings(initial);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.GET, `users/${u.uid}/preferences/settings`);
    }

    try {
      const plSnap = await getDocs(
        query(collection(db, 'users', u.uid, 'playlists'), orderBy('updatedAt', 'desc'), limit(50))
      );
      setPlaylists(plSnap.docs.map((d) => d.data() as UserPlaylist));
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, `users/${u.uid}/playlists`);
    }

    try {
      const sesSnap = await getDocs(
        query(
          collection(db, 'users', u.uid, 'practiceSessions'),
          orderBy('createdAt', 'desc'),
          limit(50)
        )
      );
      setPracticeSessions(sesSnap.docs.map((d) => d.data() as PracticeSession));
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, `users/${u.uid}/practiceSessions`);
    }
  }, [settings.accentColor, settings.fontFamily, settings.fontSize, settings.mode, settings.practiceKey, settings.themeId]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      setAuthError(null);

      if (!u) {
        setIsAdmin(false);
        setUserRole('member');
        setPlaylists([]);
        setPracticeSessions([]);
        await loadContentCollections(null, false);
        setAuthReady(true);
        return;
      }

      try {
        // Bootstrap user public & private records if first sign-in
        const userRef = doc(db, 'users', u.uid);
        const userSnap = await getDoc(userRef);
        const displayName = (u.displayName || 'Gospel Musician').slice(0, 100);
        const photoUrl = (u.photoURL || '').slice(0, 500);

        if (!userSnap.exists()) {
          await setDoc(userRef, {
            uid: u.uid,
            displayName,
            photoUrl,
            role: 'member',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else {
          await updateDoc(userRef, {
            displayName,
            photoUrl,
            updatedAt: serverTimestamp(),
          });
        }

        if (u.email) {
          const privateRef = doc(db, 'users', u.uid, 'private', 'info');
          await setDoc(
            privateRef,
            {
              uid: u.uid,
              email: u.email.slice(0, 200),
              updatedAt: serverTimestamp(),
            },
            { merge: true }
          );
        }

        // Check Admin privileges
        const isBootstrapped =
          Boolean(u.emailVerified) && u.email?.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL;
        let hasAdminDoc = false;
        if (!isBootstrapped) {
          try {
            const adminSnap = await getDoc(doc(db, 'admins', u.uid));
            hasAdminDoc = adminSnap.exists();
          } catch {
            hasAdminDoc = false;
          }
        }
        const computedAdmin = isBootstrapped || hasAdminDoc;
        setIsAdmin(computedAdmin);
        const storedRole = userSnap.exists()
          ? (userSnap.data().role as 'member' | 'editor' | 'admin')
          : 'member';
        setUserRole(computedAdmin ? 'admin' : storedRole || 'member');

        await loadUserWorkspace(u);
        await loadContentCollections(u, computedAdmin);
      } catch (err) {
        console.error('Auth initialization warning:', err);
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const persistSettings = useCallback(
    async (next: UserSettings) => {
      setSettings(next);
      if (!user) return;
      const path = `users/${user.uid}/preferences/settings`;
      try {
        await setDoc(doc(db, 'users', user.uid, 'preferences', 'settings'), {
          ownerId: user.uid,
          themeId: next.themeId,
          mode: next.mode,
          accentColor: next.accentColor,
          fontSize: next.fontSize,
          fontFamily: next.fontFamily,
          practiceKey: next.practiceKey,
          recentThemes: next.recentThemes.slice(0, 7),
          favoriteSongIds: next.favoriteSongIds.slice(0, 200),
          recentSongIds: next.recentSongIds.slice(0, 20),
          recentChords: next.recentChords.slice(0, 25),
          completedLessonIds: next.completedLessonIds.slice(0, 100),
          bookmarkedChapters: next.bookmarkedChapters.slice(0, 100),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    },
    [user]
  );

  const signInWithGoogle = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Google sign-in failed.');
    }
  };

  const signOut = async () => {
    setAuthError(null);
    await firebaseSignOut(auth);
  };

  const updateThemePreferences = async (prefs: ThemePreferences) => {
    const recentThemes = [
      prefs.themeId,
      ...settings.recentThemes.filter((t) => t !== prefs.themeId),
    ].slice(0, 7);
    await persistSettings({
      ...settings,
      ...prefs,
      recentThemes,
    });
  };

  const setPracticeKeyPref = async (keyLabel: string) => {
    await persistSettings({ ...settings, practiceKey: keyLabel });
  };

  const toggleFavoriteSong = async (songKey: string) => {
    const exists = settings.favoriteSongIds.includes(songKey);
    const favoriteSongIds = exists
      ? settings.favoriteSongIds.filter((id) => id !== songKey)
      : [songKey, ...settings.favoriteSongIds].slice(0, 200);
    await persistSettings({ ...settings, favoriteSongIds });
  };

  const recordRecentSong = async (songKey: string) => {
    const recentSongIds = [
      songKey,
      ...settings.recentSongIds.filter((id) => id !== songKey),
    ].slice(0, 20);
    await persistSettings({ ...settings, recentSongIds });
  };

  const recordRecentChord = async (chordToken: string) => {
    const recentChords = [
      chordToken,
      ...settings.recentChords.filter((c) => c !== chordToken),
    ].slice(0, 25);
    await persistSettings({ ...settings, recentChords });
  };

  const toggleLessonComplete = async (lessonId: string) => {
    const exists = settings.completedLessonIds.includes(lessonId);
    const completedLessonIds = exists
      ? settings.completedLessonIds.filter((id) => id !== lessonId)
      : [...settings.completedLessonIds, lessonId].slice(0, 100);
    await persistSettings({ ...settings, completedLessonIds });
  };

  const toggleBookmarkChapter = async (bookmarkKey: string) => {
    const exists = settings.bookmarkedChapters.includes(bookmarkKey);
    const bookmarkedChapters = exists
      ? settings.bookmarkedChapters.filter((id) => id !== bookmarkKey)
      : [bookmarkKey, ...settings.bookmarkedChapters].slice(0, 100);
    await persistSettings({ ...settings, bookmarkedChapters });
  };

  // --- Playlists ---
  const createPlaylist = async (
    name: string,
    description: string,
    initialSongKey?: string
  ) => {
    if (!user) throw new Error('Sign in with Google to save personal playlists.');
    const id = makeId('pl');
    const songKeys = initialSongKey ? [initialSongKey] : [];
    const payload = {
      id,
      ownerId: user.uid,
      name: name.trim().slice(0, 100),
      description: description.trim().slice(0, 300),
      songKeys,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    const path = `users/${user.uid}/playlists/${id}`;
    try {
      await setDoc(doc(db, 'users', user.uid, 'playlists', id), payload);
      setPlaylists((prev) => [{ ...payload, createdAt: new Date(), updatedAt: new Date() }, ...prev]);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  };

  const toggleSongInPlaylist = async (playlistId: string, songKey: string) => {
    if (!user) throw new Error('Sign in to edit playlists.');
    const target = playlists.find((p) => p.id === playlistId);
    if (!target) return;
    const exists = target.songKeys.includes(songKey);
    const songKeys = exists
      ? target.songKeys.filter((k) => k !== songKey)
      : [...target.songKeys, songKey].slice(0, 100);
    const path = `users/${user.uid}/playlists/${playlistId}`;
    try {
      await updateDoc(doc(db, 'users', user.uid, 'playlists', playlistId), {
        songKeys,
        updatedAt: serverTimestamp(),
      });
      setPlaylists((prev) =>
        prev.map((p) => (p.id === playlistId ? { ...p, songKeys } : p))
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  const deletePlaylist = async (playlistId: string) => {
    if (!user) return;
    const path = `users/${user.uid}/playlists/${playlistId}`;
    try {
      await deleteDoc(doc(db, 'users', user.uid, 'playlists', playlistId));
      setPlaylists((prev) => prev.filter((p) => p.id !== playlistId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  // --- Practice Sessions ---
  const logPracticeSession = async (
    songTitle: string,
    practiceKey: string,
    bpm: number,
    durationMinutes: number,
    notes: string
  ) => {
    if (!user) throw new Error('Sign in with Google to save practice sessions.');
    const id = makeId('ses');
    const payload = {
      id,
      ownerId: user.uid,
      songTitle: songTitle.trim().slice(0, 140),
      practiceKey: practiceKey.slice(0, 30),
      bpm: Math.max(30, Math.min(240, Math.round(bpm))),
      durationMinutes: Math.max(1, Math.min(600, Math.round(durationMinutes))),
      notes: notes.trim().slice(0, 600),
      createdAt: serverTimestamp(),
    };
    const path = `users/${user.uid}/practiceSessions/${id}`;
    try {
      await setDoc(doc(db, 'users', user.uid, 'practiceSessions', id), payload);
      setPracticeSessions((prev) => [{ ...payload, createdAt: new Date() }, ...prev]);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  };

  const deletePracticeSession = async (sessionId: string) => {
    if (!user) return;
    const path = `users/${user.uid}/practiceSessions/${sessionId}`;
    try {
      await deleteDoc(doc(db, 'users', user.uid, 'practiceSessions', sessionId));
      setPracticeSessions((prev) => prev.filter((s) => s.id !== sessionId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  // --- CMS Songs ---
  const saveSong = async (
    songInput: Omit<CmsSongRecord, 'authorUid' | 'createdAt' | 'updatedAt'>,
    isNew: boolean
  ) => {
    if (!user) throw new Error('Sign in with Google to save songs.');
    const songId = songInput.id || makeId('song');
    const path = `songs/${songId}`;
    const publishedVal = isAdmin ? Boolean(songInput.published) : false;

    const cleanPayload = {
      id: songId,
      title: songInput.title.trim().slice(0, 140),
      artistOrTradition: songInput.artistOrTradition.trim().slice(0, 200),
      libraryCategory: songInput.libraryCategory.slice(0, 80),
      style: songInput.style.slice(0, 80),
      practiceKey: songInput.practiceKey.slice(0, 40),
      originalKeyStatus: (songInput.originalKeyStatus || 'Practice Arrangement').slice(0, 200),
      bpm: Math.max(30, Math.min(240, Number(songInput.bpm) || 80)),
      timeSignature: (songInput.timeSignature || '4/4').slice(0, 16),
      feelNote: (songInput.feelNote || '').slice(0, 500),
      attributionNote: (songInput.attributionNote || '').slice(0, 1000),
      audioReferenceUrl: (songInput.audioReferenceUrl || '').slice(0, 500),
      published: publishedVal,
      lyricsText: (songInput.lyricsText || '').slice(0, 8000),
      chordSheetText: (songInput.chordSheetText || '').slice(0, 6000),
      solfaText: (songInput.solfaText || '').slice(0, 4000),
      bandNotesText: (songInput.bandNotesText || '').slice(0, 4000),
    };

    try {
      if (isNew) {
        await setDoc(doc(db, 'songs', songId), {
          ...cleanPayload,
          authorUid: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(doc(db, 'songs', songId), {
          ...cleanPayload,
          updatedAt: serverTimestamp(),
        });
      }
      await loadContentCollections(user, isAdmin);
    } catch (err) {
      handleFirestoreError(err, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
    }
  };

  const deleteSong = async (songId: string) => {
    if (!user) return;
    const path = `songs/${songId}`;
    try {
      await deleteDoc(doc(db, 'songs', songId));
      setCmsSongs((prev) => prev.filter((s) => s.id !== songId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const toggleSongPublished = async (song: CmsSongRecord) => {
    if (!isAdmin) return;
    const path = `songs/${song.id}`;
    try {
      await updateDoc(doc(db, 'songs', song.id), {
        published: !song.published,
        updatedAt: serverTimestamp(),
      });
      setCmsSongs((prev) =>
        prev.map((s) => (s.id === song.id ? { ...s, published: !song.published } : s))
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  // --- CMS Progressions ---
  const saveProgression = async (
    progInput: Omit<CmsProgressionRecord, 'authorUid' | 'createdAt' | 'updatedAt'>,
    isNew: boolean
  ) => {
    if (!user) throw new Error('Sign in with Google to save progressions.');
    const progId = progInput.id || makeId('prog');
    const path = `progressions/${progId}`;
    const publishedVal = isAdmin ? Boolean(progInput.published) : false;

    const cleanPayload = {
      id: progId,
      category: progInput.category.slice(0, 80),
      title: progInput.title.trim().slice(0, 120),
      nnsChart: progInput.nnsChart.trim().slice(0, 300),
      playbackChords: progInput.playbackChords.slice(0, 32),
      suggestedBpm: Math.max(30, Math.min(240, Number(progInput.suggestedBpm) || 84)),
      timeSignature: (progInput.timeSignature || '4/4').slice(0, 16),
      usageGuide: progInput.usageGuide.trim().slice(0, 600),
      published: publishedVal,
    };

    try {
      if (isNew) {
        await setDoc(doc(db, 'progressions', progId), {
          ...cleanPayload,
          authorUid: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(doc(db, 'progressions', progId), {
          ...cleanPayload,
          updatedAt: serverTimestamp(),
        });
      }
      await loadContentCollections(user, isAdmin);
    } catch (err) {
      handleFirestoreError(err, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
    }
  };

  const deleteProgression = async (progId: string) => {
    if (!user) return;
    const path = `progressions/${progId}`;
    try {
      await deleteDoc(doc(db, 'progressions', progId));
      setCmsProgressions((prev) => prev.filter((p) => p.id !== progId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const toggleProgressionPublished = async (prog: CmsProgressionRecord) => {
    if (!isAdmin) return;
    const path = `progressions/${prog.id}`;
    try {
      await updateDoc(doc(db, 'progressions', prog.id), {
        published: !prog.published,
        updatedAt: serverTimestamp(),
      });
      setCmsProgressions((prev) =>
        prev.map((p) => (p.id === prog.id ? { ...p, published: !prog.published } : p))
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  // --- Learning Materials (Admin) ---
  const saveLearningMaterial = async (
    matInput: Omit<LearningMaterialRecord, 'authorUid'>,
    isNew: boolean
  ) => {
    if (!user || !isAdmin) throw new Error('Administrator privileges required.');
    const matId = matInput.id || makeId('lesson');
    const path = `learningMaterials/${matId}`;

    const cleanPayload = {
      id: matId,
      category: String(matInput.category).slice(0, 80),
      title: matInput.title.trim().slice(0, 140),
      level: matInput.level,
      summary: matInput.summary.trim().slice(0, 400),
      lessonContent: matInput.lessonContent.trim().slice(0, 8000),
      practiceChords: matInput.practiceChords.slice(0, 16),
      solfaExample: (matInput.solfaExample || '').slice(0, 400),
      durationMinutes: Math.max(1, Math.min(300, Number(matInput.durationMinutes) || 20)),
      published: Boolean(matInput.published),
    };

    try {
      if (isNew) {
        await setDoc(doc(db, 'learningMaterials', matId), {
          ...cleanPayload,
          authorUid: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(doc(db, 'learningMaterials', matId), {
          ...cleanPayload,
          updatedAt: serverTimestamp(),
        });
      }
      await loadContentCollections(user, isAdmin);
    } catch (err) {
      handleFirestoreError(err, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
    }
  };

  const deleteLearningMaterial = async (matId: string) => {
    if (!user || !isAdmin) return;
    const path = `learningMaterials/${matId}`;
    try {
      await deleteDoc(doc(db, 'learningMaterials', matId));
      setCmsLessons((prev) => prev.filter((l) => l.id !== matId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  // --- Custom Books (Admin) ---
  const saveCustomBook = async (
    bookInput: Omit<CustomBookRecord, 'authorUid'>,
    isNew: boolean
  ) => {
    if (!user || !isAdmin) throw new Error('Administrator privileges required.');
    const bookId = bookInput.id || makeId('book');
    const path = `customBooks/${bookId}`;

    const cleanPayload = {
      id: bookId,
      bookType: String(bookInput.bookType).slice(0, 80),
      title: bookInput.title.trim().slice(0, 140),
      subtitle: (bookInput.subtitle || '').slice(0, 240),
      authorName: bookInput.authorName.trim().slice(0, 100),
      chapters: bookInput.chapters.slice(0, 30),
      published: Boolean(bookInput.published),
    };

    try {
      if (isNew) {
        await setDoc(doc(db, 'customBooks', bookId), {
          ...cleanPayload,
          authorUid: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(doc(db, 'customBooks', bookId), {
          ...cleanPayload,
          updatedAt: serverTimestamp(),
        });
      }
      await loadContentCollections(user, isAdmin);
    } catch (err) {
      handleFirestoreError(err, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
    }
  };

  const deleteCustomBook = async (bookId: string) => {
    if (!user || !isAdmin) return;
    const path = `customBooks/${bookId}`;
    try {
      await deleteDoc(doc(db, 'customBooks', bookId));
      setCmsBooks((prev) => prev.filter((b) => b.id !== bookId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  // --- Categories (Admin) ---
  const saveCategory = async (cat: CategoryRecord, isNew: boolean) => {
    if (!user || !isAdmin) throw new Error('Administrator privileges required.');
    const catId = cat.id || makeId('cat');
    const path = `categories/${catId}`;

    const cleanPayload = {
      id: catId,
      section: cat.section,
      name: cat.name.trim().slice(0, 80),
      description: (cat.description || '').slice(0, 300),
      published: Boolean(cat.published),
    };

    try {
      if (isNew) {
        await setDoc(doc(db, 'categories', catId), {
          ...cleanPayload,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(doc(db, 'categories', catId), {
          ...cleanPayload,
          updatedAt: serverTimestamp(),
        });
      }
      await loadContentCollections(user, isAdmin);
    } catch (err) {
      handleFirestoreError(err, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
    }
  };

  const deleteCategory = async (catId: string) => {
    if (!user || !isAdmin) return;
    const path = `categories/${catId}`;
    try {
      await deleteDoc(doc(db, 'categories', catId));
      setCmsCategories((prev) => prev.filter((c) => c.id !== catId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  // --- Admin User Role Management ---
  const updateUserRole = async (targetUid: string, newRole: 'member' | 'editor' | 'admin') => {
    if (!user || !isAdmin) throw new Error('Administrator privileges required.');
    const userPath = `users/${targetUid}`;
    try {
      await updateDoc(doc(db, 'users', targetUid), {
        role: newRole,
        updatedAt: serverTimestamp(),
      });
      if (newRole === 'admin') {
        await setDoc(doc(db, 'admins', targetUid), {
          uid: targetUid,
          grantedBy: user.uid,
          createdAt: serverTimestamp(),
        });
      } else {
        try {
          await deleteDoc(doc(db, 'admins', targetUid));
        } catch {
          // ignore if admin doc didn't exist
        }
      }
      setAdminUsers((prev) =>
        prev.map((row) => (row.uid === targetUid ? { ...row, role: newRole } : row))
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, userPath);
    }
  };

  const refreshPublicAndUserData = async () => {
    await loadContentCollections(user, isAdmin);
    if (user) {
      await loadUserWorkspace(user);
    }
  };

  return (
    <FirebaseContext.Provider
      value={{
        authReady,
        user,
        userRole,
        isAdmin,
        authError,
        signInWithGoogle,
        signOut,
        settings,
        updateThemePreferences,
        setPracticeKeyPref,
        toggleFavoriteSong,
        recordRecentSong,
        recordRecentChord,
        toggleLessonComplete,
        toggleBookmarkChapter,
        playlists,
        createPlaylist,
        toggleSongInPlaylist,
        deletePlaylist,
        practiceSessions,
        logPracticeSession,
        deletePracticeSession,
        cmsSongs,
        cmsProgressions,
        cmsLessons,
        cmsBooks,
        cmsCategories,
        adminUsers,
        saveSong,
        deleteSong,
        toggleSongPublished,
        saveProgression,
        deleteProgression,
        toggleProgressionPublished,
        saveLearningMaterial,
        deleteLearningMaterial,
        saveCustomBook,
        deleteCustomBook,
        saveCategory,
        deleteCategory,
        updateUserRole,
        refreshPublicAndUserData,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
};

export function useFirebase(): FirebaseContextValue {
  const ctx = useContext(FirebaseContext);
  if (!ctx) throw new Error('useFirebase must be used inside FirebaseProvider.');
  return ctx;
}
