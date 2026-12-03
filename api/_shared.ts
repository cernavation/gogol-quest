import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { Redis } from '@upstash/redis';
import type { VercelRequest, VercelResponse } from '@vercel/node';

export type TargetGradeMath = '5' | '6' | '7' | '8' | '9+';
export type NotationStyle = 'steps' | 'inline';

export interface TopicStatCompact {
  a: number; // attempts
  c: number; // correct
  s: number; // seconds spent
}

export interface CompactProgress {
  v: number;
  tg: TargetGradeMath;
  cal: boolean;
  lv: Record<string, number>;
  selfLv: Record<string, number>;
  solved: string[];
  wrong: string[];
  att: Record<string, TopicStatCompact>;
  tot: {
    a: number;
    c: number;
    s: number;
    st: number;
    bst: number;
  };
  style: NotationStyle;
  ro?: unknown;
  u: number;
}

export interface StoredUserRecord {
  id: string;
  fn: string;
  ln: string;
  pw: string;
  c: number;
  p: CompactProgress;
}

export interface SessionTokenPayload {
  uid: string;
  fn: string;
  ln: string;
  exp: number;
}

const VALID_GRADES = new Set<TargetGradeMath>(['5', '6', '7', '8', '9+']);

export function createDefaultCompactProgress(): CompactProgress {
  const lv: Record<string, number> = {};
  const selfLv: Record<string, number> = {};
  for (let i = 1; i <= 10; i++) {
    lv[String(i)] = 3;
    selfLv[String(i)] = 3;
  }
  return {
    v: 1,
    tg: '7',
    cal: false,
    lv,
    selfLv,
    solved: [],
    wrong: [],
    att: {},
    tot: { a: 0, c: 0, s: 0, st: 0, bst: 0 },
    style: 'steps',
    u: Date.now(),
  };
}

export function sanitizeCompactProgress(raw: unknown): CompactProgress {
  const base = createDefaultCompactProgress();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Record<string, unknown>;

  const tg = typeof r.tg === 'string' && VALID_GRADES.has(r.tg as TargetGradeMath)
    ? (r.tg as TargetGradeMath)
    : base.tg;

  const lv: Record<string, number> = { ...base.lv };
  if (r.lv && typeof r.lv === 'object') {
    for (let i = 1; i <= 10; i++) {
      const val = Number((r.lv as Record<string, unknown>)[String(i)]);
      if (Number.isFinite(val)) {
        lv[String(i)] = Math.max(1, Math.min(10, Math.round(val)));
      }
    }
  }

  const selfLv: Record<string, number> = { ...base.selfLv };
  if (r.selfLv && typeof r.selfLv === 'object') {
    for (let i = 1; i <= 10; i++) {
      const val = Number((r.selfLv as Record<string, unknown>)[String(i)]);
      if (Number.isFinite(val)) {
        selfLv[String(i)] = Math.max(1, Math.min(10, Math.round(val)));
      }
    }
  }

  const cleanStrArr = (arr: unknown, max = 500): string[] => {
    if (!Array.isArray(arr)) return [];
    const seen = new Set<string>();
    const out: string[] = [];
    for (const item of arr) {
      if (typeof item === 'string' && item.length > 0 && item.length <= 64 && !seen.has(item)) {
        seen.add(item);
        out.push(item);
        if (out.length >= max) break;
      }
    }
    return out;
  };

  const att: Record<string, TopicStatCompact> = {};
  if (r.att && typeof r.att === 'object') {
    for (let i = 1; i <= 10; i++) {
      const entry = (r.att as Record<string, unknown>)[String(i)];
      if (entry && typeof entry === 'object') {
        const e = entry as Record<string, unknown>;
        att[String(i)] = {
          a: Math.max(0, Math.floor(Number(e.a) || 0)),
          c: Math.max(0, Math.floor(Number(e.c) || 0)),
          s: Math.max(0, Math.floor(Number(e.s) || 0)),
        };
      }
    }
  }

  const totRaw = (r.tot && typeof r.tot === 'object' ? r.tot : {}) as Record<string, unknown>;
  const tot = {
    a: Math.max(0, Math.floor(Number(totRaw.a) || 0)),
    c: Math.max(0, Math.floor(Number(totRaw.c) || 0)),
    s: Math.max(0, Math.floor(Number(totRaw.s) || 0)),
    st: Math.max(0, Math.floor(Number(totRaw.st) || 0)),
    bst: Math.max(0, Math.floor(Number(totRaw.bst) || 0)),
  };

  return {
    v: 1,
    tg,
    cal: Boolean(r.cal),
    lv,
    selfLv,
    solved: cleanStrArr(r.solved, 800),
    wrong: cleanStrArr(r.wrong, 400),
    att,
    tot,
    style: r.style === 'inline' ? 'inline' : 'steps',
    ro: r.ro !== undefined ? r.ro : undefined,
    u: typeof r.u === 'number' && Number.isFinite(r.u) ? r.u : Date.now(),
  };
}

export function getRedisClient(): Redis | null {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}

export function normalizeNamePart(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\s+/g, ' ');
}

export function buildUserId(firstName: string, lastName: string): string {
  const canonical = `${firstName.toLowerCase()}|${lastName.toLowerCase()}`;
  return createHash('sha256').update(canonical).digest('hex').slice(0, 24);
}

export function redisUserKey(userId: string): string {
  return `gq:u:${userId}`;
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 32).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const parts = stored.split(':');
  if (parts.length !== 2) return false;
  const [salt, hexHash] = parts;
  if (!salt || !hexHash) return false;
  try {
    const derived = scryptSync(password, salt, 32);
    const expected = Buffer.from(hexHash, 'hex');
    if (derived.length !== expected.length) return false;
    return timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

function getSigningSecret(): string {
  return (
    process.env.AUTH_SECRET ||
    process.env.KV_REST_API_TOKEN ||
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    'gogol-quest-fallback-hmac-key'
  );
}

export function signSessionToken(payload: Omit<SessionTokenPayload, 'exp'>): string {
  const full: SessionTokenPayload = {
    ...payload,
    exp: Date.now() + 30 * 24 * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(full), 'utf8').toString('base64url');
  const sig = createHmac('sha256', getSigningSecret()).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined): SessionTokenPayload | null {
  if (!token || typeof token !== 'string') return null;
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return null;
  const encoded = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!encoded || !sig) return null;

  try {
    const expectedSig = createHmac('sha256', getSigningSecret()).update(encoded).digest('base64url');
    const a = Buffer.from(sig);
    const b = Buffer.from(expectedSig);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;

    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as SessionTokenPayload;
    if (!parsed || typeof parsed.uid !== 'string' || typeof parsed.exp !== 'number') return null;
    if (parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function extractBearerToken(req: VercelRequest): string | undefined {
  const auth = req.headers.authorization;
  const raw = Array.isArray(auth) ? auth[0] : auth;
  if (!raw || typeof raw !== 'string') return undefined;
  if (raw.toLowerCase().startsWith('bearer ')) {
    return raw.slice(7).trim();
  }
  return undefined;
}

export function readJsonBody(req: VercelRequest): Record<string, unknown> {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      return {};
    }
  }
  if (typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  return {};
}

export function sendJson(res: VercelResponse, status: number, data: unknown): void {
  res.status(status).setHeader('Content-Type', 'application/json; charset=utf-8').send(JSON.stringify(data));
}
