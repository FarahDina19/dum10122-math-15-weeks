export type UnitId = 'U1' | 'U2' | 'U3' | 'U4' | 'U5';

export type StageKey = 'nota' | 'contoh' | 'latihan' | 'ujian';

export type AppTab = 'world' | 'learn' | 'quiz' | 'record' | 'lecturer';

export type SimType =
  | 'algebra_blocks'
  | 'area_expansion'
  | 'balance_scale'
  | 'parabola_3d'
  | 'simultaneous_planes'
  | 'poly_blocks'
  | 'pythagoras_squares'
  | 'plane_shapes'
  | 'solids_3d'
  | 'sector_3d'
  | 'trig_triangle'
  | 'unit_circle_3d'
  | 'trig_wave_3d'
  | 'astc_quadrants'
  | 'triangle_solver'
  | 'index_towers'
  | 'log_curve_3d'
  | 'index_log_bridge'
  | 'exp_intersection'
  | 'log_scale_3d'
  | 'i_cycle_wheel'
  | 'complex_ops_3d'
  | 'argand_polar'
  | 'demoivre_spiral';

export interface UnitMeta {
  id: UnitId;
  code: string;
  titleMs: string;
  titleEn: string;
  color: string;
  accentBg: string;
  hours: number;
  weeksLabel: string;
  pageStart: number;
  pageEnd: number;
  summaryMs: string;
}

export interface WorkedExample {
  id: string;
  titleMs: string;
  problem: string;
  steps: string[];
  finalAnswer: string;
  unlockCheck?: {
    promptMs: string;
    acceptedAnswers: string[];
    hintMs: string;
  };
}

export interface KeypadPractice {
  id: string;
  kind: 'keypad';
  promptMs: string;
  promptEn: string;
  acceptedAnswers: string[];
  canonicalAnswer: string;
  hintMs: string;
}

export interface MatchPair {
  id: string;
  left: string;
  right: string;
}

export interface MatchingPractice {
  id: string;
  kind: 'matching';
  promptMs: string;
  promptEn: string;
  pairs: MatchPair[];
  hintMs: string;
}

export type PracticeItem = KeypadPractice | MatchingPractice;

export interface QuickCheckQuestion {
  promptMs: string;
  options: string[];
  correctIndex: number;
  explainMs: string;
}

export interface UjianQuestion {
  id: string;
  promptMs: string;
  acceptedAnswers: string[];
  canonicalAnswer: string;
  hintMs: string;
}

export interface SubtopicData {
  id: string; // e.g., "1.1"
  unitId: UnitId;
  week: number;
  hours: number;
  page: number;
  titleMs: string;
  titleEn: string;
  simType: SimType;
  simLabelMs: string;
  noteMs: string;
  noteEn: string;
  formula: string;
  formulaCaptionMs: string;
  trapWrong: string;
  trapRight: string;
  memoryTipMs: string;
  quickCheck: QuickCheckQuestion;
  examples: [WorkedExample, WorkedExample, WorkedExample];
  practices: [PracticeItem, PracticeItem, PracticeItem, PracticeItem];
  ujianS1: UjianQuestion;
  ujianS2: UjianQuestion;
  ujianS3: {
    promptMs: string;
    minLength: number;
    sampleAnswerMs: string;
  };
}

export interface QuizQuestion {
  id: string;
  subtopicId: string;
  promptMs: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explainMs: string;
}

export interface UnitQuiz {
  unitId: UnitId;
  titleMs: string;
  questions: QuizQuestion[];
}

export interface HomeworkWeek {
  week: number;
  unitId: UnitId;
  subtopics: string;
  titleMs: string;
  taskMs: string;
  page: number;
}

export interface FormulaItem {
  label: string;
  formula: string;
  note?: string;
}

export interface GlossaryItem {
  termMs: string;
  termEn: string;
  defMs: string;
  unitId: UnitId;
  page: number;
}

export interface CalcKeyDef {
  id: string;
  label: string;
  sub?: string;
  kind?: 'shift' | 'num' | 'op' | 'fn' | 'eq' | 'mode';
}

export interface CalcStep {
  keyId: string;
  promptMs: string;
  lcdTop: string;
  lcdBottom: string;
}

export interface CalcLesson {
  id: string;
  titleMs: string;
  trapMs: string;
  expectedNoteMs: string;
  steps: CalcStep[];
}

export interface StageState {
  nota: boolean;
  contoh: boolean;
  latihan: boolean;
  ujian: boolean;
}

export interface StudentRecord {
  uid: string;
  email: string;
  displayName: string;
  fullName?: string;
  icNumber?: string;
  matricNo?: string;
  className?: string;
  program?: string;
  semester?: string;
  phone?: string;
  spmResult?: string;
  address?: string;
  guardianName?: string;
  guardianPhone?: string;
  extraNotes?: string;
  xp: number;
  goldStars: number;
  comebacks: number;
  streak: number;
  lastActiveDate?: string;
  correctCount: number;
  stageProgress: Record<string, StageState>;
  quickCheckAwarded: Record<string, boolean>;
  practiceSolved: Record<string, boolean>;
  s3Answers: Record<string, string>;
  homeworkDone: Record<string, boolean>;
  quizScores: Record<string, { score: number; total: number; updatedAtIso: string }>;
}

export interface HelpNoteDoc {
  id: string;
  ownerUid: string;
  studentName: string;
  className?: string;
  subtopicId: string;
  text: string;
  resolved: boolean;
  lecturerReply?: string;
  createdAtIso?: string;
}

export interface LegacyStudentReport {
  id: string;
  name: string;
  t1: string;
  t2: string;
  final: string;
  trend: string;
  strengths: string[];
  mistakes: string[];
}

export interface LegacyErrorPattern {
  topic: string;
  mistake: string;
  students: string[];
  weeks: string;
}
