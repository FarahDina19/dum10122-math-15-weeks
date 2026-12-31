import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { AppTab, HelpNoteDoc, StageKey, StudentRecord } from '../types/course';
import { auth, googleProvider, testConnection } from '../lib/firebase';
import {
  checkIsVerifiedAdmin,
  createEmptyStudentRecord,
  createHelpNote,
  deleteHelpNote,
  fetchHelpNotesForUser,
  loadOrCreateStudentRecord,
  saveStudentRecord,
} from '../lib/studentStore';
import { computeNextStreak } from '../lib/utils';

const GUEST_STORAGE_KEY = 'langkah-kecil-dum10122-guest-v1';
const THEME_KEY = 'langkah-kecil-theme';
const LARGE_TEXT_KEY = 'langkah-kecil-large-text';
const SOUND_KEY = 'langkah-kecil-sound';

interface AppContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  isPreviewMode: boolean;
  record: StudentRecord;
  helpNotes: HelpNoteDoc[];
  syncStatus: 'idle' | 'saving' | 'saved' | 'error';
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  selectedSubtopicId: string;
  openSubtopic: (id: string) => void;
  selectedUnitQuiz: string;
  setSelectedUnitQuiz: (unitId: string) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  largeText: boolean;
  toggleLargeText: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  rumusOpen: boolean;
  setRumusOpen: (open: boolean) => void;
  panduanOpen: boolean;
  setPanduanOpen: (open: boolean) => void;
  toast: string | null;
  showToast: (msg: string) => void;
  signInGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  updateRecord: (updater: (prev: StudentRecord) => StudentRecord) => void;
  markStageDone: (subtopicId: string, stage: StageKey, xpBonus?: number, extraCorrect?: number) => void;
  awardQuickCheckOnce: (subtopicId: string, xpAmount: number) => boolean;
  markPracticeSolved: (practiceId: string, xpAmount: number) => boolean;
  saveS3Answer: (subtopicId: string, text: string) => void;
  toggleHomeworkWeek: (week: number) => void;
  saveQuizScore: (unitId: string, score: number, total: number) => void;
  addHelpNote: (subtopicId: string, text: string) => Promise<void>;
  removeHelpNote: (noteId: string) => Promise<void>;
  refreshHelpNotes: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

function loadGuestRecord(): StudentRecord {
  try {
    const raw = localStorage.getItem(GUEST_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StudentRecord>;
      return {
        ...createEmptyStudentRecord('guest', '', 'Tetamu (Pratonton)'),
        ...parsed,
        uid: 'guest',
      };
    }
  } catch {
    // ignore storage errors
  }
  return createEmptyStudentRecord('guest', '', 'Tetamu (Pratonton)');
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [record, setRecord] = useState<StudentRecord>(() => loadGuestRecord());
  const [helpNotes, setHelpNotes] = useState<HelpNoteDoc[]>([]);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [activeTab, setActiveTabState] = useState<AppTab>('world');
  const [selectedSubtopicId, setSelectedSubtopicId] = useState('1.1');
  const [selectedUnitQuiz, setSelectedUnitQuiz] = useState('U1');
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });
  const [largeText, setLargeText] = useState(() => {
    try {
      return localStorage.getItem(LARGE_TEXT_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      return localStorage.getItem(SOUND_KEY) !== '0';
    } catch {
      return true;
    }
  });
  const [rumusOpen, setRumusOpen] = useState(false);
  const [panduanOpen, setPanduanOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const saveTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const userRef = useRef<User | null>(null);
  userRef.current = user;

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.classList.toggle('large-text', largeText);
    try {
      localStorage.setItem(LARGE_TEXT_KEY, largeText ? '1' : '0');
    } catch {
      // ignore
    }
  }, [largeText]);

  useEffect(() => {
    try {
      localStorage.setItem(SOUND_KEY, soundEnabled ? '1' : '0');
    } catch {
      // ignore
    }
  }, [soundEnabled]);

  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      setUser(fbUser);
      if (!fbUser) {
        setIsAdmin(false);
        setRecord(loadGuestRecord());
        setHelpNotes([]);
        setActiveTabState((prev) => (prev === 'lecturer' ? 'world' : prev));
        setAuthReady(true);
        return;
      }

      try {
        const [adminFlag, studentDoc] = await Promise.all([
          checkIsVerifiedAdmin(fbUser.uid, fbUser.email, fbUser.emailVerified),
          loadOrCreateStudentRecord(
            fbUser.uid,
            fbUser.email || '',
            fbUser.displayName || 'Pelajar'
          ),
        ]);
        setIsAdmin(adminFlag);
        setRecord(studentDoc);
        const notes = await fetchHelpNotesForUser(fbUser.uid, adminFlag);
        setHelpNotes(notes);
        if (!adminFlag) {
          setActiveTabState((prev) => (prev === 'lecturer' ? 'world' : prev));
        }
      } catch (err) {
        console.error('Failed to hydrate user record:', err);
        setSyncStatus('error');
        showToast('Tidak dapat memuatkan data akaun buat masa ini.');
      } finally {
        setAuthReady(true);
      }
    });
    return () => unsub();
  }, [showToast]);

  const schedulePersist = useCallback((nextRecord: StudentRecord) => {
    const activeUser = userRef.current;
    if (!activeUser) {
      try {
        localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(nextRecord));
      } catch {
        // ignore
      }
      return;
    }

    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    setSyncStatus('saving');
    saveTimerRef.current = window.setTimeout(async () => {
      try {
        await saveStudentRecord(nextRecord);
        setSyncStatus('saved');
      } catch {
        setSyncStatus('error');
      }
    }, 1000);
  }, []);

  const updateRecord = useCallback(
    (updater: (prev: StudentRecord) => StudentRecord) => {
      setRecord((prev) => {
        const next = updater(prev);
        schedulePersist(next);
        return next;
      });
    },
    [schedulePersist]
  );

  const setActiveTab = useCallback(
    (tab: AppTab) => {
      if (tab === 'lecturer' && !isAdmin) return;
      setActiveTabState(tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [isAdmin]
  );

  const openSubtopic = useCallback((id: string) => {
    setSelectedSubtopicId(id);
    setActiveTabState('learn');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const signInGoogle = useCallback(async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      showToast('Berjaya log masuk dengan Google!');
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('popup-closed-by-user')) return;
      showToast('Log masuk Google gagal. Sila cuba semula dalam Safari/Chrome.');
    }
  }, [showToast]);

  const signOutUser = useCallback(async () => {
    try {
      await signOut(auth);
      setActiveTabState('world');
      showToast('Anda telah log keluar dengan selamat.');
    } catch {
      showToast('Gagal log keluar.');
    }
  }, [showToast]);

  const markStageDone = useCallback(
    (subtopicId: string, stage: StageKey, xpBonus = 0, extraCorrect = 0) => {
      updateRecord((prev) => {
        const current = prev.stageProgress[subtopicId] || {
          nota: false,
          contoh: false,
          latihan: false,
          ujian: false,
        };
        const alreadyDone = current[stage];
        const nextStage = { ...current, [stage]: true };
        const streakInfo = computeNextStreak(prev.lastActiveDate, prev.streak);
        const completingSubtopic = stage === 'ujian' && !current.ujian;
        return {
          ...prev,
          xp: prev.xp + (alreadyDone ? 0 : xpBonus),
          correctCount: prev.correctCount + extraCorrect,
          goldStars: prev.goldStars + (completingSubtopic ? 1 : 0),
          streak: streakInfo.streak,
          lastActiveDate: streakInfo.lastActiveDate,
          stageProgress: {
            ...prev.stageProgress,
            [subtopicId]: nextStage,
          },
        };
      });
    },
    [updateRecord]
  );

  const awardQuickCheckOnce = useCallback(
    (subtopicId: string, xpAmount: number) => {
      let awarded = false;
      updateRecord((prev) => {
        if (prev.quickCheckAwarded[subtopicId]) return prev;
        awarded = true;
        const current = prev.stageProgress[subtopicId] || {
          nota: false,
          contoh: false,
          latihan: false,
          ujian: false,
        };
        const streakInfo = computeNextStreak(prev.lastActiveDate, prev.streak);
        return {
          ...prev,
          xp: prev.xp + xpAmount,
          correctCount: prev.correctCount + 1,
          streak: streakInfo.streak,
          lastActiveDate: streakInfo.lastActiveDate,
          quickCheckAwarded: { ...prev.quickCheckAwarded, [subtopicId]: true },
          stageProgress: {
            ...prev.stageProgress,
            [subtopicId]: { ...current, nota: true },
          },
        };
      });
      return awarded;
    },
    [updateRecord]
  );

  const markPracticeSolved = useCallback(
    (practiceId: string, xpAmount: number) => {
      let awarded = false;
      updateRecord((prev) => {
        if (prev.practiceSolved[practiceId]) return prev;
        awarded = true;
        const streakInfo = computeNextStreak(prev.lastActiveDate, prev.streak);
        return {
          ...prev,
          xp: prev.xp + xpAmount,
          correctCount: prev.correctCount + 1,
          streak: streakInfo.streak,
          lastActiveDate: streakInfo.lastActiveDate,
          practiceSolved: { ...prev.practiceSolved, [practiceId]: true },
        };
      });
      return awarded;
    },
    [updateRecord]
  );

  const saveS3Answer = useCallback(
    (subtopicId: string, text: string) => {
      updateRecord((prev) => ({
        ...prev,
        s3Answers: { ...prev.s3Answers, [subtopicId]: text.slice(0, 600) },
      }));
    },
    [updateRecord]
  );

  const toggleHomeworkWeek = useCallback(
    (week: number) => {
      const key = `W${week}`;
      updateRecord((prev) => ({
        ...prev,
        homeworkDone: { ...prev.homeworkDone, [key]: !prev.homeworkDone[key] },
      }));
    },
    [updateRecord]
  );

  const saveQuizScore = useCallback(
    (unitId: string, score: number, total: number) => {
      updateRecord((prev) => {
        const previous = prev.quizScores[unitId]?.score ?? -1;
        const improved = previous >= 0 && score > previous;
        const streakInfo = computeNextStreak(prev.lastActiveDate, prev.streak);
        return {
          ...prev,
          xp: prev.xp + (score > previous ? 25 : 5),
          comebacks: prev.comebacks + (improved ? 1 : 0),
          streak: streakInfo.streak,
          lastActiveDate: streakInfo.lastActiveDate,
          quizScores: {
            ...prev.quizScores,
            [unitId]: {
              score,
              total,
              updatedAtIso: new Date().toISOString(),
            },
          },
        };
      });
    },
    [updateRecord]
  );

  const addHelpNote = useCallback(
    async (subtopicId: string, text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      if (!userRef.current) {
        const localNote: HelpNoteDoc = {
          id: `local_${Date.now()}`,
          ownerUid: 'guest',
          studentName: record.fullName || record.displayName || 'Tetamu',
          className: record.className || '',
          subtopicId,
          text: trimmed.slice(0, 600),
          resolved: false,
          createdAtIso: new Date().toISOString(),
        };
        setHelpNotes((prev) => [localNote, ...prev]);
        showToast('Nota disimpan secara tempatan. Log masuk Google untuk hantar kepada pensyarah.');
        return;
      }

      try {
        const created = await createHelpNote(
          userRef.current.uid,
          record.fullName || record.displayName || 'Pelajar',
          record.className || '',
          subtopicId,
          trimmed
        );
        setHelpNotes((prev) => [created, ...prev]);
        showToast('Soalan dihantar ke senarai Tanya Pensyarah.');
      } catch {
        showToast('Gagal menyimpan soalan. Sila cuba semula.');
      }
    },
    [record.className, record.displayName, record.fullName, showToast]
  );

  const removeHelpNote = useCallback(
    async (noteId: string) => {
      if (!userRef.current || noteId.startsWith('local_')) {
        setHelpNotes((prev) => prev.filter((n) => n.id !== noteId));
        return;
      }
      try {
        await deleteHelpNote(noteId);
        setHelpNotes((prev) => prev.filter((n) => n.id !== noteId));
        showToast('Nota dipadam.');
      } catch {
        showToast('Gagal memadam nota.');
      }
    },
    [showToast]
  );

  const refreshHelpNotes = useCallback(async () => {
    if (!userRef.current) return;
    try {
      const notes = await fetchHelpNotesForUser(userRef.current.uid, isAdmin);
      setHelpNotes(notes);
    } catch {
      // ignore
    }
  }, [isAdmin]);

  return (
    <AppContext.Provider
      value={{
        user,
        authReady,
        isAdmin,
        isPreviewMode: !user,
        record,
        helpNotes,
        syncStatus,
        activeTab,
        setActiveTab,
        selectedSubtopicId,
        openSubtopic,
        selectedUnitQuiz,
        setSelectedUnitQuiz,
        darkMode,
        toggleDarkMode: () => setDarkMode((d) => !d),
        largeText,
        toggleLargeText: () => setLargeText((l) => !l),
        soundEnabled,
        toggleSound: () => setSoundEnabled((s) => !s),
        rumusOpen,
        setRumusOpen,
        panduanOpen,
        setPanduanOpen,
        toast,
        showToast,
        signInGoogle,
        signOutUser,
        updateRecord,
        markStageDone,
        awardQuickCheckOnce,
        markPracticeSolved,
        saveS3Answer,
        toggleHomeworkWeek,
        saveQuizScore,
        addHelpNote,
        removeHelpNote,
        refreshHelpNotes,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
