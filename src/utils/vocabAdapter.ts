import type {
  ArgumentExercise,
  CharacterExercise,
  DialogExercise,
  ExamVariant,
  GrammarExercise,
  HeroProfile,
  ProverbExercise,
  ReactionExercise,
  SynonymContextQuestion,
  SynonymEntry,
  TaskGuideData,
  TaskNumber,
  VerbExercise,
} from '../types/exam';
import type { VocabLevel } from '../types/vocab';
import { CONTEXT_TIERS, FLASH_TIERS } from '../data/tiers/t1_tiers';
import { VERB_TIERS } from '../data/tiers/t2_tiers';
import { CHARACTER_TIERS, HERO_TIERS } from '../data/tiers/t3_tiers';
import { ARGUMENT_TIERS } from '../data/tiers/t4_tiers';
import { REACTION_TIERS } from '../data/tiers/t5_tiers';
import { GRAMMAR_TIERS } from '../data/tiers/t6_tiers';
import { PROVERB_TIERS } from '../data/tiers/t7_tiers';
import { DIALOG_TIERS } from '../data/tiers/t8_tiers';
import { VARIANT_TIERS } from '../data/tiers/variants_tiers';
import { GUIDE_TIERS } from '../data/tiers/guides_tiers';

export function adaptSynonymFlashcard(item: SynonymEntry, level: VocabLevel): SynonymEntry {
  const ov = FLASH_TIERS[item.id]?.[level];
  if (!ov) return item;
  return { ...item, ...ov };
}

export function adaptSynonymContext(
  item: SynonymContextQuestion,
  level: VocabLevel
): SynonymContextQuestion {
  const ov = CONTEXT_TIERS[item.id]?.[level];
  if (!ov) return item;
  return { ...item, ...ov };
}

export function adaptVerbExercise(item: VerbExercise, level: VocabLevel): VerbExercise {
  const ov = VERB_TIERS[item.id]?.[level];
  if (!ov) return item;
  return { ...item, ...ov };
}

export function adaptCharacterExercise(
  item: CharacterExercise,
  level: VocabLevel
): CharacterExercise {
  const ov = CHARACTER_TIERS[item.id]?.[level];
  if (!ov) return item;
  return { ...item, ...ov };
}

export function adaptHeroProfile(item: HeroProfile, level: VocabLevel): HeroProfile {
  const ov = HERO_TIERS[item.id]?.[level];
  if (!ov) return item;
  return { ...item, ...ov };
}

export function adaptArgumentExercise(
  item: ArgumentExercise,
  level: VocabLevel
): ArgumentExercise {
  const ov = ARGUMENT_TIERS[item.id]?.[level];
  if (!ov) return item;
  return { ...item, ...ov };
}

export function adaptReactionExercise(
  item: ReactionExercise,
  level: VocabLevel
): ReactionExercise {
  const ov = REACTION_TIERS[item.id]?.[level];
  if (!ov) return item;
  return { ...item, ...ov };
}

export function adaptGrammarExercise(item: GrammarExercise, level: VocabLevel): GrammarExercise {
  const ov = GRAMMAR_TIERS[item.id]?.[level];
  if (!ov) return item;
  return { ...item, ...ov };
}

export function adaptProverbExercise(item: ProverbExercise, level: VocabLevel): ProverbExercise {
  const ov = PROVERB_TIERS[item.id]?.[level];
  if (!ov) return item;
  return { ...item, ...ov };
}

export function adaptDialogExercise(item: DialogExercise, level: VocabLevel): DialogExercise {
  const ov = DIALOG_TIERS[item.id]?.[level];
  if (!ov) return item;
  return { ...item, ...ov };
}

export function adaptExamVariant(variant: ExamVariant, level: VocabLevel): ExamVariant {
  const bundle = VARIANT_TIERS[variant.id]?.[level];
  if (!bundle) return variant;
  return {
    ...variant,
    tasks: variant.tasks.map((t) => {
      const ov = bundle[t.taskNumber];
      return ov ? { ...t, ...ov } : t;
    }),
  };
}

export function adaptTaskGuide(guide: TaskGuideData, level: VocabLevel): TaskGuideData {
  const ov = GUIDE_TIERS[guide.taskNumber as TaskNumber]?.[level];
  if (!ov) return guide;
  return {
    ...guide,
    templates: ov.templates ?? guide.templates,
    examples: ov.examples
      ? guide.examples.map((ex, idx) => ({ ...ex, ...(ov.examples?.[idx] ?? {}) }))
      : guide.examples,
  };
}
