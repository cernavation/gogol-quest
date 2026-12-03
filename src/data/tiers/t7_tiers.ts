import type { VocabLevel } from '../../types/vocab';
import type { ProverbTierOverride } from './t7_tiers_p1';
import { PROVERB_TIERS_P1 } from './t7_tiers_p1';
import { PROVERB_TIERS_P2 } from './t7_tiers_p2';

export const PROVERB_TIERS: Record<string, Partial<Record<VocabLevel, ProverbTierOverride>>> = {
  ...PROVERB_TIERS_P1,
  ...PROVERB_TIERS_P2,
};
