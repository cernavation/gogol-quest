import type { ReactionExercise } from '../types/exam';
import { REACTION_EXERCISES_P1 } from './parts/t5_1';
import { REACTION_EXERCISES_P2 } from './parts/t5_2';
import { REACTION_EXERCISES_P3 } from './parts/t5_3';
import { REACTION_EXERCISES_P4 } from './parts/t5_4';
import { REACTION_EXERCISES_P5 } from './parts/t5_5';
import { REACTION_EXERCISES_P6 } from './parts/t5_6';

export const REACTION_EXERCISES: ReactionExercise[] = [...REACTION_EXERCISES_P1, ...REACTION_EXERCISES_P2, ...REACTION_EXERCISES_P3, ...REACTION_EXERCISES_P4, ...REACTION_EXERCISES_P5, ...REACTION_EXERCISES_P6];
