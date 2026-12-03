import type { HeroProfile, TaskGuideData, TaskNumber } from '../types/exam';
import { HERO_PROFILES_P1 } from './parts/guides_heroes_1';
import { GUIDE_T1 } from './parts/guides_t1';
import { GUIDE_T2 } from './parts/guides_t2';
import { GUIDE_T3 } from './parts/guides_t3';
import { GUIDE_T4 } from './parts/guides_t4';
import { GUIDE_T5 } from './parts/guides_t5';
import { GUIDE_T6 } from './parts/guides_t6';
import { GUIDE_T7 } from './parts/guides_t7';
import { GUIDE_T8 } from './parts/guides_t8';

export const HERO_PROFILES: HeroProfile[] = [...HERO_PROFILES_P1];

export const TASK_GUIDES: Record<TaskNumber, TaskGuideData> = {
  1: GUIDE_T1,
  2: GUIDE_T2,
  3: GUIDE_T3,
  4: GUIDE_T4,
  5: GUIDE_T5,
  6: GUIDE_T6,
  7: GUIDE_T7,
  8: GUIDE_T8,
};
