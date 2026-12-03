import type { VocabLevel } from '../../types/vocab';
import type { ContextTierOverride } from './t1_tiers_ctx';
import type { FlashTierOverride } from './t1_tiers_flash';
import { SYNONYM_CTX_TIERS } from './t1_tiers_ctx';
import { SYNONYM_FLASH_TIERS } from './t1_tiers_flash';

export const CONTEXT_TIERS: Record<string, Partial<Record<VocabLevel, ContextTierOverride>>> = SYNONYM_CTX_TIERS;
export const FLASH_TIERS: Record<string, Partial<Record<VocabLevel, FlashTierOverride>>> = SYNONYM_FLASH_TIERS;
export type { ContextTierOverride, FlashTierOverride };
