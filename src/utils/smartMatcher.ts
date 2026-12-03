import type { InputMode } from '../types/exam';

export interface MatchResult {
  isCorrect: boolean;
  matchType: 'exact' | 'normalized' | 'fuzzy' | 'ru_meaning' | 'ru_translit' | 'wrong';
  matchedCanonical: string;
  feedbackRu: string;
}

export interface MatchCandidate {
  acceptedRo: string[];
  ruMeanings?: string[];
  strictHyphen?: boolean;
}

/**
 * Canonicalize legacy cedilla letters (ş/ţ -> ș/ț) and NFC Unicode form
 * so phones using either comma-below or cedilla Romanian keyboards match seamlessly.
 */
export function normalizeCedilla(text: string): string {
  return text
    .normalize('NFC')
    .replace(/ş/g, 'ș')
    .replace(/Ş/g, 'Ș')
    .replace(/ţ/g, 'ț')
    .replace(/Ţ/g, 'Ț');
}

/**
 * Normalize strict Romanian text while keeping diacritics (ă, â, î, ș, ț),
 * harmonizing cedillas (ş -> ș, ţ -> ț), lowercasing, and cleaning punctuation.
 */
export function normalizeRomanianStrict(text: string, keepHyphen = true): string {
  const unified = normalizeCedilla(text).toLowerCase();
  const punctRegex = keepHyphen ? /[.,!?;:"„”«»'’()[\]{}—–…]/g : /[.,!?;:"„”«»'’()[\]{}—–…-]/g;
  return unified
    .replace(punctRegex, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Strip Romanian diacritics to plain ASCII Latin letters.
 */
export function stripDiacritics(text: string): string {
  return normalizeCedilla(text)
    .replace(/[ăâĂÂ]/g, (ch) => (ch === ch.toLowerCase() ? 'a' : 'A'))
    .replace(/[îÎ]/g, (ch) => (ch === ch.toLowerCase() ? 'i' : 'I'))
    .replace(/[șşȘŞ]/g, (ch) => (ch === ch.toLowerCase() ? 's' : 'S'))
    .replace(/[țţȚŢ]/g, (ch) => (ch === ch.toLowerCase() ? 't' : 'T'))
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * Normalize Latin/Romanian input: lowercase, no diacritics, clean punctuation & spaces.
 */
export function normalizeLatin(text: string, keepHyphen = true): string {
  const noDiac = stripDiacritics(text).toLowerCase();
  const punctRegex = keepHyphen ? /[.,!?;:"„”«»'’()[\]{}—–…]/g : /[.,!?;:"„”«»'’()[\]{}—–…-]/g;
  return noDiac
    .replace(punctRegex, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Normalize Russian input: lowercase, ё -> е, strip punctuation.
 */
export function normalizeRussian(text: string): string {
  return text
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[.,!?;:"„”«»'’()[\]{}—–…-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Transliterate Russian Cyrillic phonetic spelling into an approximate Latin skeleton
 * to compare against Romanian words (e.g. "сперанца" -> "sperantsa", "зымбет" -> "zymbet",
 * "ышь апарэ" -> "yshi apare").
 */
export function cyrillicToPhonetic(input: string): string {
  let s = input.toLowerCase().trim();
  s = s.replace(/[.,!?;:"„”«»'’()[\]{}—–…-]/g, ' ');

  // Multi-letter patterns first
  s = s
    .replace(/дж/g, 'dj')
    .replace(/дз/g, 'dz')
    .replace(/тс/g, 'ts')
    .replace(/щ/g, 'sh')
    .replace(/ш/g, 'sh')
    .replace(/ч/g, 'ch')
    .replace(/ц/g, 'ts')
    .replace(/ж/g, 'j')
    .replace(/я/g, 'ia')
    .replace(/ю/g, 'iu')
    .replace(/ё/g, 'io')
    .replace(/ь/g, '')
    .replace(/ъ/g, '');

  const map: Record<string, string> = {
    а: 'a',
    б: 'b',
    в: 'v',
    г: 'g',
    д: 'd',
    е: 'e',
    з: 'z',
    и: 'i',
    й: 'i',
    к: 'k',
    л: 'l',
    м: 'm',
    н: 'n',
    о: 'o',
    п: 'p',
    р: 'r',
    с: 's',
    т: 't',
    у: 'u',
    ф: 'f',
    х: 'h',
    ы: 'y',
    э: 'e',
  };

  let out = '';
  for (const ch of s) {
    out += map[ch] ?? ch;
  }
  return out.replace(/\s+/g, ' ').trim();
}

/**
 * Convert canonical Romanian text into a comparable phonetic skeleton
 * aligned with cyrillicToPhonetic output.
 */
export function romanianToPhonetic(ro: string): string {
  let s = ro.toLowerCase().trim();
  s = s.replace(/[.,!?;:"„”«»'’()[\]{}—–…-]/g, ' ');

  // Normalize Romanian digraphs & diacritics to phonetic equivalents
  s = s
    .replace(/che/g, 'ke')
    .replace(/chi/g, 'ki')
    .replace(/ghe/g, 'ge')
    .replace(/ghi/g, 'gi')
    .replace(/ce/g, 'che')
    .replace(/ci/g, 'chi')
    .replace(/ge/g, 'dje')
    .replace(/gi/g, 'dji')
    .replace(/c/g, 'k')
    .replace(/qu/g, 'ku')
    .replace(/[șş]/g, 'sh')
    .replace(/[țţ]/g, 'ts')
    .replace(/[ă]/g, 'e')
    .replace(/[âî]/g, 'y')
    .replace(/ea/g, 'ia')
    .replace(/oa/g, 'oa');

  return s.replace(/\s+/g, ' ').trim();
}

/**
 * Second relaxed phonetic key that collapses ambiguous unstressed vowels
 * (e.g. a/e/ă, i/y/î, ts/t) so "сперанца" matches "speranță", "зымбет" matches "zâmbet",
 * and "ышь апарэ" matches "își apară".
 */
function collapsePhoneticAmbiguities(skeleton: string): string {
  return skeleton
    .replace(/sh/g, 'S')
    .replace(/ch/g, 'C')
    .replace(/dj/g, 'J')
    .replace(/ts/g, 'T')
    .replace(/ia/g, 'A')
    .replace(/iu/g, 'U')
    .replace(/[ayei]/g, (m) => (m === 'y' || m === 'i' ? 'i' : 'a'))
    .replace(/ii+/g, 'i')
    .replace(/aa+/g, 'a')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Standard Levenshtein edit distance.
 */
export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);

  for (let j = 0; j <= b.length; j++) prev[j] = j;

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

/**
 * Check if every token or whole phrase matches with Levenshtein <= 1 for words > 4 chars.
 */
function fuzzyMatchNormalized(userNorm: string, targetNorm: string): boolean {
  if (!userNorm || !targetNorm) return false;
  if (userNorm === targetNorm) return true;

  const userWords = userNorm.split(' ');
  const targetWords = targetNorm.split(' ');

  if (userWords.length !== targetWords.length) {
    // Allow 1 typo on full phrase if total length > 6 and difference is just a space or 1 char
    return targetNorm.length > 6 && levenshtein(userNorm, targetNorm) <= 1;
  }

  let fuzzyTyposUsed = 0;
  for (let i = 0; i < targetWords.length; i++) {
    const u = userWords[i];
    const t = targetWords[i];
    if (u === t) continue;
    if (t.length > 4 && levenshtein(u, t) <= 1 && fuzzyTyposUsed < 1) {
      fuzzyTyposUsed++;
      continue;
    }
    return false;
  }
  return true;
}

/**
 * Universal answer evaluator supporting:
 * - 'ro_strict': Romanian orthography WITH diacritics (normalizing ş/ţ -> ș/ț, NFC)
 * - 'ro_en': Latin input without diacritics (still accepts diacritics) + Levenshtein <= 1 for words > 4 chars
 * - 'ru_translit': Russian translation OR Cyrillic phonetic transliteration of Romanian
 * - 'puzzle': exact normalized match of assembled blocks/choices
 */
export function matchAnswer(
  rawInput: string,
  candidate: MatchCandidate,
  mode: InputMode
): MatchResult {
  const canonical = candidate.acceptedRo[0] ?? '';
  const trimmed = rawInput.trim();

  if (!trimmed) {
    return {
      isCorrect: false,
      matchType: 'wrong',
      matchedCanonical: canonical,
      feedbackRu: 'Введите или выберите ответ.',
    };
  }

  // 1. Check exact match with diacritics first (handling ş/ţ -> ș/ț)
  const trimmedCedilla = normalizeCedilla(trimmed).toLowerCase();
  for (const acc of candidate.acceptedRo) {
    if (trimmedCedilla === normalizeCedilla(acc).toLowerCase()) {
      return {
        isCorrect: true,
        matchType: 'exact',
        matchedCanonical: acc,
        feedbackRu: `Точное попадание! Эталон: «${acc}».`,
      };
    }
  }

  // 1b. Strict Romanian mode WITH diacritics
  if (mode === 'ro_strict') {
    const keepHyphen = Boolean(candidate.strictHyphen);
    const userStrict = normalizeRomanianStrict(trimmed, keepHyphen);
    const userStrictNoHyphen = normalizeRomanianStrict(trimmed, false);

    for (const acc of candidate.acceptedRo) {
      const targetStrict = normalizeRomanianStrict(acc, keepHyphen);
      const targetStrictNoHyphen = normalizeRomanianStrict(acc, false);

      if (
        userStrict === targetStrict ||
        (!keepHyphen && userStrictNoHyphen === targetStrictNoHyphen)
      ) {
        return {
          isCorrect: true,
          matchType: 'exact',
          matchedCanonical: acc,
          feedbackRu: `Верно с диакритикой! Эталон: «${acc}».`,
        };
      }
    }

    // Check if letters match when stripping diacritics -> helpful diacritic hint
    const userNoDiac = normalizeLatin(trimmed, keepHyphen);
    const userNoDiacLoose = normalizeLatin(trimmed, false);
    for (const acc of candidate.acceptedRo) {
      const targetNoDiac = normalizeLatin(acc, keepHyphen);
      const targetNoDiacLoose = normalizeLatin(acc, false);
      if (
        userNoDiac === targetNoDiac ||
        (!keepHyphen && userNoDiacLoose === targetNoDiacLoose)
      ) {
        return {
          isCorrect: false,
          matchType: 'wrong',
          matchedCanonical: acc,
          feedbackRu: `Почти! Нужна диакритика: «${trimmed}» → «${acc}». Используй ă, â, î, ș, ț или вкладку «Латиница (EN)».`,
        };
      }
    }

    return {
      isCorrect: false,
      matchType: 'wrong',
      matchedCanonical: canonical,
      feedbackRu: `Неверно. Точное написание с диакритикой: «${canonical}».`,
    };
  }

  // 2. Latin (EN without diacritics, also tolerating RO diacritics) or Puzzle mode
  if (mode === 'ro_en' || mode === 'puzzle') {
    const keepHyphen = Boolean(candidate.strictHyphen);
    const userLat = normalizeLatin(trimmed, keepHyphen);
    const userLatNoHyphen = normalizeLatin(trimmed, false);

    for (const acc of candidate.acceptedRo) {
      const targetLat = normalizeLatin(acc, keepHyphen);
      const targetLatNoHyphen = normalizeLatin(acc, false);

      if (userLat === targetLat || (!keepHyphen && userLatNoHyphen === targetLatNoHyphen)) {
        return {
          isCorrect: true,
          matchType: 'normalized',
          matchedCanonical: acc,
          feedbackRu: `Верно! На экзамене пиши с диакритикой: «${acc}».`,
        };
      }

      if (mode === 'ro_en' && fuzzyMatchNormalized(userLat, targetLat)) {
        return {
          isCorrect: true,
          matchType: 'fuzzy',
          matchedCanonical: acc,
          feedbackRu: `Засчитано (небольшая опечатка)! Правильное написание: «${acc}».`,
        };
      }
    }

    // Also tolerate Russian if user accidentally typed Cyrillic in ro_en mode? No, keep modes distinct, unless exact Latin failed.
    return {
      isCorrect: false,
      matchType: 'wrong',
      matchedCanonical: canonical,
      feedbackRu: `Неверно. Правильный вариант на румынском: «${canonical}».`,
    };
  }

  // 3. Russian (meaning OR phonetic transliteration)
  const hasCyrillic = /[а-яёА-ЯЁ]/.test(trimmed);

  // Even in ru_translit mode, if the user typed valid Latin RO/EN, accept it gracefully
  if (!hasCyrillic) {
    const fallback = matchAnswer(trimmed, candidate, 'ro_en');
    if (fallback.isCorrect) return fallback;
  }

  // 3a. Check Russian meaning translations
  const userRu = normalizeRussian(trimmed);
  for (const meaning of candidate.ruMeanings ?? []) {
    const targetRu = normalizeRussian(meaning);
    if (userRu === targetRu || fuzzyMatchNormalized(userRu, targetRu)) {
      return {
        isCorrect: true,
        matchType: 'ru_meaning',
        matchedCanonical: canonical,
        feedbackRu: `Верный перевод («${meaning}»)! На бланке экзамена нужно написать по-румынски: «${canonical}».`,
      };
    }
  }

  // 3b. Check Russian phonetic transliteration against accepted Romanian answers
  const userPhon = cyrillicToPhonetic(trimmed);
  const userPhonCollapsed = collapsePhoneticAmbiguities(userPhon);

  for (const acc of candidate.acceptedRo) {
    const targetPhon = romanianToPhonetic(acc);
    const targetPhonCollapsed = collapsePhoneticAmbiguities(targetPhon);

    if (
      userPhon === targetPhon ||
      userPhonCollapsed === targetPhonCollapsed ||
      fuzzyMatchNormalized(userPhon, targetPhon) ||
      (targetPhonCollapsed.length > 4 && levenshtein(userPhonCollapsed, targetPhonCollapsed) <= 1)
    ) {
      return {
        isCorrect: true,
        matchType: 'ru_translit',
        matchedCanonical: acc,
        feedbackRu: `Отлично! Транслитерация распознана как «${acc}» (запомни написание с диакритикой для бланка).`,
      };
    }
  }

  const meaningsHint =
    candidate.ruMeanings && candidate.ruMeanings.length > 0
      ? ` (значение: ${candidate.ruMeanings[0]})`
      : '';

  return {
    isCorrect: false,
    matchType: 'wrong',
    matchedCanonical: canonical,
    feedbackRu: `Неверно. Эталон по-румынски: «${canonical}»${meaningsHint}.`,
  };
}
