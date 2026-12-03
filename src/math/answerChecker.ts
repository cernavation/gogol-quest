import type { AnswerSlotTemplate } from './types';

/**
 * Normalizes a single student math expression into a canonical string
 * and attempts safe numeric evaluation (fractions, decimals, simple powers/roots).
 */
export function normalizeMathToken(raw: string): string {
  let s = raw.trim();
  // Replace unicode minus / dashes
  s = s.replace(/[−–—]/g, '-');
  // Replace comma decimal separator
  s = s.replace(/,/g, '.');
  // Remove spaces
  s = s.replace(/\s+/g, '');
  // Superscripts
  s = s.replace(/²/g, '^2').replace(/³/g, '^3');
  // Infinity aliases
  s = s.replace(/^\+?inf(inity)?$/i, '∞').replace(/^\+∞$/, '∞');
  s = s.replace(/^-inf(inity)?$/i, '-∞');
  // Empty set aliases
  s = s.replace(/^(emptyset|\\varnothing|\\emptyset)$/i, '∅');
  // LaTeX frac -> a/b
  s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)');
  // sqrt symbol -> sqrt(...)
  s = s.replace(/\\sqrt\{([^{}]+)\}/g, 'sqrt($1)');
  s = s.replace(/√\(([^()]+)\)/g, 'sqrt($1)');
  s = s.replace(/√([0-9]+(?:\.[0-9]+)?)/g, 'sqrt($1)');
  // Strip outer redundant parens if simple like (3)/(2) -> keep for eval
  return s.toLowerCase();
}

function tryEvalNumeric(expr: string): number | null {
  const s = normalizeMathToken(expr);
  if (!s || s === '∞' || s === '-∞' || s === '∅') return null;

  // Allow strictly safe math chars: digits, ., +, -, *, /, ^, (, ), sqrt
  const withoutSqrt = s.replace(/sqrt/g, '');
  if (!/^[0-9.+\-*/^()]+$/.test(withoutSqrt)) {
    return null;
  }

  // Recursive-descent parser for +, -, *, /, ^, sqrt(...)
  let pos = 0;

  const peek = () => s[pos] ?? '';
  const consume = () => s[pos++] ?? '';

  const parseExpr = (): number => {
    let val = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const op = consume();
      const rhs = parseTerm();
      val = op === '+' ? val + rhs : val - rhs;
    }
    return val;
  };

  const parseTerm = (): number => {
    let val = parsePower();
    while (peek() === '*' || peek() === '/') {
      const op = consume();
      const rhs = parsePower();
      if (op === '/') {
        if (Math.abs(rhs) < 1e-12) return NaN;
        val = val / rhs;
      } else {
        val = val * rhs;
      }
    }
    return val;
  };

  const parsePower = (): number => {
    const base = parseUnary();
    if (peek() === '^') {
      consume();
      const exp = parsePower();
      return Math.pow(base, exp);
    }
    return base;
  };

  const parseUnary = (): number => {
    if (peek() === '-') {
      consume();
      return -parseUnary();
    }
    if (peek() === '+') {
      consume();
      return parseUnary();
    }
    return parsePrimary();
  };

  const parsePrimary = (): number => {
    if (s.slice(pos, pos + 4) === 'sqrt') {
      pos += 4;
      if (peek() !== '(') return NaN;
      consume();
      const inner = parseExpr();
      if (peek() !== ')') return NaN;
      consume();
      return Math.sqrt(inner);
    }
    if (peek() === '(') {
      consume();
      const inner = parseExpr();
      if (peek() !== ')') return NaN;
      consume();
      return inner;
    }
    const start = pos;
    let dots = 0;
    while (pos < s.length && (/[0-9]/.test(s[pos]) || s[pos] === '.')) {
      if (s[pos] === '.') dots++;
      pos++;
    }
    if (pos === start || dots > 1) return NaN;
    return Number(s.slice(start, pos));
  };

  const result = parseExpr();
  if (pos !== s.length || !Number.isFinite(result)) return null;
  return result;
}

export function mathTokensEqual(userInput: string, expectedCandidates: string[]): boolean {
  const normUser = normalizeMathToken(userInput);
  if (!normUser) return false;
  const userNum = tryEvalNumeric(normUser);

  for (const cand of expectedCandidates) {
    const normCand = normalizeMathToken(cand);
    if (normUser === normCand) return true;
    const candNum = tryEvalNumeric(normCand);
    if (userNum !== null && candNum !== null && Math.abs(userNum - candNum) < 1e-6) {
      return true;
    }
  }
  return false;
}

export function checkStructuredAnswer(
  template: AnswerSlotTemplate,
  slotValues: string[]
): boolean {
  if (template.kind === 'single') {
    return mathTokensEqual(slotValues[0] ?? '', template.expected);
  }

  if (template.kind === 'interval') {
    const leftOk = mathTokensEqual(slotValues[0] ?? '', template.leftExpected);
    const rightOk = mathTokensEqual(slotValues[1] ?? '', template.rightExpected);
    return leftOk && rightOk;
  }

  // Order-insensitive set matching (bipartite match across expected slots)
  const expectedSlots = template.slots;
  if (slotValues.length < expectedSlots.length) return false;

  const used = new Array<boolean>(expectedSlots.length).fill(false);

  const backtrack = (idx: number): boolean => {
    if (idx === expectedSlots.length) return true;
    const val = slotValues[idx] ?? '';
    if (!val.trim()) return false;

    for (let j = 0; j < expectedSlots.length; j++) {
      if (!used[j] && mathTokensEqual(val, expectedSlots[j].expected)) {
        used[j] = true;
        if (backtrack(idx + 1)) return true;
        used[j] = false;
      }
    }
    return false;
  };

  return backtrack(0);
}
