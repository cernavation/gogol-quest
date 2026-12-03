import type { VocabLevel } from '../../types/vocab';
import type { DialogTierOverride } from './t8_tiers_p1';
import { DIALOG_TIERS_P1 } from './t8_tiers_p1';
import { DIALOG_TIERS_P2 } from './t8_tiers_p2';

export const DIALOG_TIERS: Record<string, Partial<Record<VocabLevel, DialogTierOverride>>> = {
  ...DIALOG_TIERS_P1,
  ...DIALOG_TIERS_P2,
};
