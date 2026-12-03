import type { VocabLevel } from '../../types/vocab';
import type { ArgumentTierOverride } from './t4_tiers_p1';
import { ARGUMENT_TIERS_P1 } from './t4_tiers_p1';
import { ARGUMENT_TIERS_P2 } from './t4_tiers_p2';

export const ARGUMENT_TIERS: Record<string, Partial<Record<VocabLevel, ArgumentTierOverride>>> = {
  ...ARGUMENT_TIERS_P1,
  ...ARGUMENT_TIERS_P2,
};
