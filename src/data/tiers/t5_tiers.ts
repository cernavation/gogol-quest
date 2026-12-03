import type { VocabLevel } from '../../types/vocab';
import type { ReactionTierOverride } from './t5_tiers_p1';
import { REACTION_TIERS_P1 } from './t5_tiers_p1';
import { REACTION_TIERS_P2 } from './t5_tiers_p2';

export const REACTION_TIERS: Record<string, Partial<Record<VocabLevel, ReactionTierOverride>>> = {
  ...REACTION_TIERS_P1,
  ...REACTION_TIERS_P2,
};
