import type { VocabLevel } from '../../types/vocab';
import type { VariantTierBundle } from './variants_tiers_123';
import { VARIANT_TIERS_123 } from './variants_tiers_123';
import { VARIANT_TIERS_45 } from './variants_tiers_45';

export const VARIANT_TIERS: Record<string, VariantTierBundle> = {
  ...VARIANT_TIERS_123,
  ...VARIANT_TIERS_45,
};

export type { VocabLevel };
