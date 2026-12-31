import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { HelpNoteDoc, StudentRecord } from '../types/course';
import { ALL_SUBTOPICS } from '../data/subtopics';
import { db, handleFirestoreError, OperationType, PRIMARY_ADMIN_EMAIL } from './firebase';
import { computeNextStreak, sanitizeId } from './utils';

export function createEmptyStudentRecord(
  uid: string,
  email: string,
  displayName: string
): StudentRecord {
  return {
    uid,
    email,
    displayName: displayName || email.split('@')[0] || 'Pelajar',
    fullName: '',
    icNumber: '',
    matricNo: '',
    className: '',
    program: 'Diploma Kejuruteraan',
    semester: 'Semester 1',
    phone: '',
    spmResult: '',
    address: '',
    guardianName: '',
    guardianPhone: '',
    extraNotes: '',
    xp: 0,
    goldStars: 0,
    comebacks: 0,
    streak: 0,
    lastActiveDate: '',
    correctCount: 0,
    stageProgress: {},
    quickCheckAwarded: {},
    practiceSolved: {},
    s3Answers: {},
    homeworkDone: {},
    quizScores: {},
  };
}

export function computeStudentStats(record: StudentRecord) {
  let notaDone = 0;
  let contohDone = 0;
  let latihanDone = 0;
  let ujianDone = 0;
  let completedSubtopics = 0;
  let hoursEarned = 0;

  for (const sub of ALL_SUBTOPICS) {
    const st = record.stageProgress[sub.id];
    if (st?.nota) notaDone += 1;
    if (st?.contoh) contohDone += 1;
    if (st?.latihan) latihanDone += 1;
    if (st?.ujian) {
      ujianDone += 1;
      completedSubtopics += 1;
      hoursEarned += sub.hours;
    }
  }

  const totalSlots = ALL_SUBTOPICS.length * 4;
  const filledSlots = notaDone + contohDone + latihanDone + ujianDone;
  const homeworkDoneCount = Object.values(record.homeworkDone || {}).filter(Boolean).length;

  let quizScoreSum = 0;
  let quizTotalSum = 0;
  for (const key of Object.keys(record.quizScores || {})) {
    const entry = record.quizScores[key];
    if (entry) {
      quizScoreSum += entry.score;
      quizTotalSum += entry.total;
    }
  }

  return {
    notaDone,
    contohDone,
    latihanDone,
    ujianDone,
    completedSubtopics,
    totalSubtopics: ALL_SUBTOPICS.length,
    filledSlots,
    totalSlots,
    hoursEarned: Math.round(hoursEarned * 10) / 10,
    homeworkDoneCount,
    quizScoreSum,
    quizTotalSum,
  };
}

function toFirestorePayload(record: StudentRecord) {
  return {
    uid: sanitizeId(record.uid),
    email: String(record.email || '').slice(0, 200),
    displayName: String(record.displayName || 'Pelajar').slice(0, 120),
    fullName: String(record.fullName || '').slice(0, 120),
    icNumber: String(record.icNumber || '').slice(0, 32),
    matricNo: String(record.matricNo || '').slice(0, 40),
    className: String(record.className || '').slice(0, 60),
    program: String(record.program || '').slice(0, 100),
    semester: String(record.semester || '').slice(0, 40),
    phone: String(record.phone || '').slice(0, 30),
    spmResult: String(record.spmResult || '').slice(0, 200),
    address: String(record.address || '').slice(0, 300),
    guardianName: String(record.guardianName || '').slice(0, 120),
    guardianPhone: String(record.guardianPhone || '').slice(0, 30),
    extraNotes: String(record.extraNotes || '').slice(0, 500),
    xp: Math.max(0, Math.min(1000000, Number(record.xp) || 0)),
    goldStars: Math.max(0, Math.min(10000, Number(record.goldStars) || 0)),
    comebacks: Math.max(0, Math.min(10000, Number(record.comebacks) || 0)),
    streak: Math.max(0, Math.min(3650, Number(record.streak) || 0)),
    lastActiveDate: String(record.lastActiveDate || '').slice(0, 20),
    correctCount: Math.max(0, Math.min(100000, Number(record.correctCount) || 0)),
    stageProgress: record.stageProgress || {},
    quickCheckAwarded: record.quickCheckAwarded || {},
    practiceSolved: record.practiceSolved || {},
    s3Answers: record.s3Answers || {},
    homeworkDone: record.homeworkDone || {},
    quizScores: record.quizScores || {},
  };
}

export async function checkIsVerifiedAdmin(
  uid: string,
  email: string | null,
  emailVerified: boolean
): Promise<boolean> {
  if (!emailVerified) return false;
  if (email && email.toLowerCase() === PRIMARY_ADMIN_EMAIL.toLowerCase()) {
    return true;
  }
  try {
    const adminRef = doc(db, 'admins', uid);
    const snap = await getDoc(adminRef);
    return snap.exists();
  } catch {
    return false;
  }
}

export async function loadOrCreateStudentRecord(
  uid: string,
  email: string,
  displayName: string
): Promise<StudentRecord> {
  const safeUid = sanitizeId(uid);
  const path = `students/${safeUid}`;
  const ref = doc(db, 'students', safeUid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data() as Partial<StudentRecord>;
      return {
        ...createEmptyStudentRecord(safeUid, email, displayName),
        ...data,
        uid: safeUid,
      };
    }
    const fresh = createEmptyStudentRecord(safeUid, email, displayName);
    const streakInfo = computeNextStreak('', 0);
    fresh.streak = streakInfo.streak;
    fresh.lastActiveDate = streakInfo.lastActiveDate;
    await setDoc(ref, {
      ...toFirestorePayload(fresh),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return fresh;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveStudentRecord(record: StudentRecord): Promise<void> {
  const safeUid = sanitizeId(record.uid);
  const path = `students/${safeUid}`;
  const ref = doc(db, 'students', safeUid);
  try {
    const { uid: _uid, ...mutablePayload } = toFirestorePayload(record);
    await updateDoc(ref, {
      ...mutablePayload,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchAllStudentsForAdmin(): Promise<StudentRecord[]> {
  const path = 'students';
  try {
    const q = query(collection(db, path), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as StudentRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchHelpNotesForUser(uid: string, isAdmin: boolean): Promise<HelpNoteDoc[]> {
  const path = 'helpNotes';
  try {
    const q = isAdmin
      ? query(collection(db, path), limit(150))
      : query(collection(db, path), where('ownerUid', '==', sanitizeId(uid)), limit(60));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const raw = d.data();
        const created = raw.createdAt?.toDate ? raw.createdAt.toDate().toISOString() : undefined;
        return {
          id: d.id,
          ownerUid: String(raw.ownerUid || ''),
          studentName: String(raw.studentName || 'Pelajar'),
          className: raw.className ? String(raw.className) : '',
          subtopicId: String(raw.subtopicId || 'Umum'),
          text: String(raw.text || ''),
          resolved: Boolean(raw.resolved),
          lecturerReply: raw.lecturerReply ? String(raw.lecturerReply) : '',
          createdAtIso: created,
        } as HelpNoteDoc;
      })
      .sort((a, b) => (b.createdAtIso || '').localeCompare(a.createdAtIso || ''));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createHelpNote(
  ownerUid: string,
  studentName: string,
  className: string,
  subtopicId: string,
  text: string
): Promise<HelpNoteDoc> {
  const noteId = sanitizeId(`note_${ownerUid.slice(0, 8)}_${Date.now()}`);
  const path = `helpNotes/${noteId}`;
  const cleanText = text.trim().slice(0, 600);
  try {
    await setDoc(doc(db, 'helpNotes', noteId), {
      ownerUid: sanitizeId(ownerUid),
      studentName: String(studentName || 'Pelajar').slice(0, 120),
      className: String(className || '').slice(0, 60),
      subtopicId: String(subtopicId || 'Umum').slice(0, 20),
      text: cleanText,
      resolved: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return {
      id: noteId,
      ownerUid: sanitizeId(ownerUid),
      studentName: studentName || 'Pelajar',
      className,
      subtopicId,
      text: cleanText,
      resolved: false,
      createdAtIso: new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteHelpNote(noteId: string): Promise<void> {
  const safeId = sanitizeId(noteId);
  const path = `helpNotes/${safeId}`;
  try {
    await deleteDoc(doc(db, 'helpNotes', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function replyHelpNoteAdmin(
  noteId: string,
  resolved: boolean,
  lecturerReply: string
): Promise<void> {
  const safeId = sanitizeId(noteId);
  const path = `helpNotes/${safeId}`;
  try {
    await updateDoc(doc(db, 'helpNotes', safeId), {
      resolved,
      lecturerReply: lecturerReply.trim().slice(0, 600),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
