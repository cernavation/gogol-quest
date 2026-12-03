export type VocabLevel = 'basic' | 'medium' | 'advanced';

export interface VocabLevelMeta {
  id: VocabLevel;
  label: string;
  shortLabel: string;
  cefrBadge: string;
  tagline: string;
  description: string;
  hintPolicyRu: string;
  accentLight: string;
  accentDark: string;
}

export interface GlossaryEntry {
  /** Base lemma displayed in hint chip */
  lemma: string;
  /** Case-insensitive inflected forms or stems to match inside Romanian text */
  forms: string[];
  /** Concise Russian translation */
  ru: string;
  /** 'core' = everyday B1 words glossed on Basic; 'literary' = textbook B1+/B2 words glossed on Basic & Medium */
  tier: 'core' | 'literary';
}
