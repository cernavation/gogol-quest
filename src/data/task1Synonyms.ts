import type { ImportanceTier, SynonymContextQuestion, SynonymEntry, SynonymPair, SynonymTopic } from '../types/exam';
import { SYNONYM_FLASHCARDS_P1 } from './parts/t1_flash_1';
import { SYNONYM_FLASHCARDS_P2 } from './parts/t1_flash_2';
import { SYNONYM_FLASHCARDS_P3 } from './parts/t1_flash_3';
import { SYNONYM_CONTEXT_QUESTIONS_P1 } from './parts/t1_ctx_1';
import { SYNONYM_CONTEXT_QUESTIONS_P2 } from './parts/t1_ctx_2';
import { SYNONYM_CONTEXT_QUESTIONS_P3 } from './parts/t1_ctx_3';
import { SYNONYM_CONTEXT_QUESTIONS_P4 } from './parts/t1_ctx_4';
import { SYNONYM_MATCH_ROUNDS_P1 } from './parts/t1_match_1';

export const TOPIC_LABELS: Record<SynonymTopic, string> = {"Blaga":"Блага (стр. 14–34)","Dragoste":"Любовь (стр. 41–60)","Lectura":"Книги (стр. 62–68)","Baza":"База (стр. 6–10)"};

export const IMPORTANCE_LABELS: Record<ImportanceTier, string> = {"critical":"🔥 Критично","important":"⚡ Важно","extra":"📚 Доп."};

export const SYNONYM_FLASHCARDS: SynonymEntry[] = [...SYNONYM_FLASHCARDS_P1, ...SYNONYM_FLASHCARDS_P2, ...SYNONYM_FLASHCARDS_P3];

export const SYNONYM_CONTEXT_QUESTIONS: SynonymContextQuestion[] = [...SYNONYM_CONTEXT_QUESTIONS_P1, ...SYNONYM_CONTEXT_QUESTIONS_P2, ...SYNONYM_CONTEXT_QUESTIONS_P3, ...SYNONYM_CONTEXT_QUESTIONS_P4];

export const SYNONYM_MATCH_ROUNDS: { roundTitle: string; topicLabel: string; pairs: SynonymPair[] }[] = [...SYNONYM_MATCH_ROUNDS_P1];
