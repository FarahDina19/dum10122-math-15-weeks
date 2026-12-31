import { SubtopicData, UnitId } from '../../types/course';
import { U1_SUBTOPICS } from './u1';
import { U2_SUBTOPICS } from './u2';
import { U3_SUBTOPICS } from './u3';
import { U4_SUBTOPICS } from './u4';
import { U5_SUBTOPICS } from './u5';

export const ALL_SUBTOPICS: SubtopicData[] = [
  ...U1_SUBTOPICS,
  ...U2_SUBTOPICS,
  ...U3_SUBTOPICS,
  ...U4_SUBTOPICS,
  ...U5_SUBTOPICS,
];

export const SUBTOPIC_MAP: Record<string, SubtopicData> = Object.fromEntries(
  ALL_SUBTOPICS.map((s) => [s.id, s])
);

export function getSubtopicsByUnit(unitId: UnitId): SubtopicData[] {
  return ALL_SUBTOPICS.filter((s) => s.unitId === unitId);
}

export const TOTAL_STAGE_SLOTS = ALL_SUBTOPICS.length * 4; // 24 * 4 = 96
