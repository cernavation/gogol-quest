import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  extractBearerToken,
  getRedisClient,
  readJsonBody,
  redisUserKey,
  sanitizeCompactProgress,
  sendJson,
  verifySessionToken,
  type StoredUserRecord,
} from './_shared.js';

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  const redis = getRedisClient();
  if (!redis) {
    sendJson(res, 200, {
      ok: false,
      fallback: true,
      code: 'REDIS_NOT_CONFIGURED',
    });
    return;
  }

  const token = extractBearerToken(req);
  const payload = verifySessionToken(token);
  if (!payload) {
    sendJson(res, 401, { ok: false, error: 'Требуется авторизация.' });
    return;
  }

  const key = redisUserKey(payload.uid);

  try {
    const existing = await redis.get<StoredUserRecord>(key);
    if (!existing) {
      sendJson(res, 404, { ok: false, error: 'Аккаунт не найден.' });
      return;
    }

    if (req.method === 'GET') {
      sendJson(res, 200, {
        ok: true,
        mode: 'cloud',
        progress: sanitizeCompactProgress(existing.p),
      });
      return;
    }

    if (req.method === 'POST' || req.method === 'PUT') {
      const body = readJsonBody(req);
      const nextProgress = sanitizeCompactProgress(body.progress ?? body);
      nextProgress.u = Date.now();

      const updated: StoredUserRecord = {
        ...existing,
        p: nextProgress,
      };
      await redis.set(key, updated);

      sendJson(res, 200, {
        ok: true,
        mode: 'cloud',
        updatedAt: nextProgress.u,
      });
      return;
    }

    sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  } catch {
    sendJson(res, 200, {
      ok: false,
      fallback: true,
      code: 'REDIS_ERROR',
    });
  }
}
