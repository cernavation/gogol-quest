import type { VocabLevel } from '../../types/vocab';
import type { CharacterTierOverride, HeroTierOverride } from './t3_tiers_p1';
import { CHARACTER_TIERS_P1 } from './t3_tiers_p1';
import { CHARACTER_TIERS_P2, HERO_TIERS } from './t3_tiers_p2';

export const CHARACTER_TIERS: Record<string, Partial<Record<VocabLevel, CharacterTierOverride>>> = {
  ...CHARACTER_TIERS_P1,
  ...CHARACTER_TIERS_P2,
};

export { HERO_TIERS };
export type { CharacterTierOverride, HeroTierOverride };
