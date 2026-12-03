import type { VocabLevel } from '../../types/vocab';
import type { VerbTierOverride } from './t2_tiers_p1';
import { VERB_TIERS_P1 } from './t2_tiers_p1';
import { VERB_TIERS_P2 } from './t2_tiers_p2';

export const VERB_TIERS: Record<string, Partial<Record<VocabLevel, VerbTierOverride>>> = {
  ...VERB_TIERS_P1,
  ...VERB_TIERS_P2,
};
