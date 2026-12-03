import type { ExamVariant } from '../types/exam';
import { VAR_1_META } from './parts/var_1_meta';
import { VAR_1_TA } from './parts/var_1_tasks_a';
import { VAR_1_TB } from './parts/var_1_tasks_b';
import { VAR_2_META } from './parts/var_2_meta';
import { VAR_2_TA } from './parts/var_2_tasks_a';
import { VAR_2_TB } from './parts/var_2_tasks_b';
import { VAR_3_META } from './parts/var_3_meta';
import { VAR_3_TA } from './parts/var_3_tasks_a';
import { VAR_3_TB } from './parts/var_3_tasks_b';
import { VAR_4_META } from './parts/var_4_meta';
import { VAR_4_TA } from './parts/var_4_tasks_a';
import { VAR_4_TB } from './parts/var_4_tasks_b';
import { VAR_5_META } from './parts/var_5_meta';
import { VAR_5_TA } from './parts/var_5_tasks_a';
import { VAR_5_TB } from './parts/var_5_tasks_b';

export const EXAM_VARIANTS: ExamVariant[] = [
  { ...VAR_1_META, tasks: [...VAR_1_TA, ...VAR_1_TB] },
  { ...VAR_2_META, tasks: [...VAR_2_TA, ...VAR_2_TB] },
  { ...VAR_3_META, tasks: [...VAR_3_TA, ...VAR_3_TB] },
  { ...VAR_4_META, tasks: [...VAR_4_TA, ...VAR_4_TB] },
  { ...VAR_5_META, tasks: [...VAR_5_TA, ...VAR_5_TB] },
];
