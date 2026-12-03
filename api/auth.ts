import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  buildUserId,
  createDefaultCompactProgress,
  extractBearerToken,
  getRedisClient,
  hashPassword,
  normalizeNamePart,
  readJsonBody,
  redisUserKey,
  sanitizeCompactProgress,
  sendJson,
  signSessionToken,
  verifyPassword,
  verifySessionToken,
  type StoredUserRecord,
} from './_shared.js';

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  const redis = getRedisClient();

  if (req.method === 'GET') {
    sendJson(res, 200, {
      ok: true,
      cloud: Boolean(redis),
      mode: redis ? 'cloud' : 'local',
    });
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    return;
  }

  if (!redis) {
    sendJson(res, 200, {
      ok: false,
      fallback: true,
      code: 'REDIS_NOT_CONFIGURED',
      error: 'Upstash Redis ещё не подключён — используется локальное сохранение.',
    });
    return;
  }

  const body = readJsonBody(req);
  const action = typeof body.action === 'string' ? body.action : '';

  if (action === 'me') {
    const token = extractBearerToken(req);
    const payload = verifySessionToken(token);
    if (!payload) {
      sendJson(res, 401, { ok: false, error: 'Сессия истекла. Войдите снова.' });
      return;
    }

    try {
      const record = await redis.get<StoredUserRecord>(redisUserKey(payload.uid));
      if (!record) {
        sendJson(res, 404, { ok: false, error: 'Аккаунт не найден.' });
        return;
      }
      sendJson(res, 200, {
        ok: true,
        mode: 'cloud',
        user: { id: record.id, firstName: record.fn, lastName: record.ln },
        progress: sanitizeCompactProgress(record.p),
      });
    } catch {
      sendJson(res, 200, {
        ok: false,
        fallback: true,
        code: 'REDIS_ERROR',
        error: 'Ошибка подключения к Redis — активен локальный режим.',
      });
    }
    return;
  }

  const firstName = normalizeNamePart(body.firstName);
  const lastName = normalizeNamePart(body.lastName);
  const password = typeof body.password === 'string' ? body.password : '';

  if (firstName.length < 1 || lastName.length < 1) {
    sendJson(res, 400, { ok: false, error: 'Укажите Имя и Фамилию.' });
    return;
  }
  if (firstName.length > 40 || lastName.length > 40) {
    sendJson(res, 400, { ok: false, error: 'Имя и фамилия не должны превышать 40 символов.' });
    return;
  }
  if (password.length < 4 || password.length > 100) {
    sendJson(res, 400, { ok: false, error: 'Пароль должен содержать от 4 до 100 символов.' });
    return;
  }

  const uid = buildUserId(firstName, lastName);
  const key = redisUserKey(uid);

  try {
    const existing = await redis.get<StoredUserRecord>(key);

    if (action === 'register') {
      if (existing) {
        sendJson(res, 409, {
          ok: false,
          error: 'Аккаунт с таким именем и фамилией уже есть. Нажмите «Войти».',
        });
        return;
      }

      const initialProgress = body.localProgress
        ? sanitizeCompactProgress(body.localProgress)
        : createDefaultCompactProgress();

      const record: StoredUserRecord = {
        id: uid,
        fn: firstName,
        ln: lastName,
        pw: hashPassword(password),
        c: Date.now(),
        p: initialProgress,
      };

      await redis.set(key, record);
      const token = signSessionToken({ uid, fn: firstName, ln: lastName });

      sendJson(res, 200, {
        ok: true,
        mode: 'cloud',
        token,
        user: { id: uid, firstName, lastName },
        progress: initialProgress,
      });
      return;
    }

    if (action === 'login') {
      if (!existing) {
        sendJson(res, 401, {
          ok: false,
          error: 'Аккаунт не найден. Проверьте имя или переключитесь на «Регистрация».',
        });
        return;
      }
      if (!verifyPassword(password, existing.pw)) {
        sendJson(res, 401, { ok: false, error: 'Неверный пароль.' });
        return;
      }

      const token = signSessionToken({ uid: existing.id, fn: existing.fn, ln: existing.ln });
      sendJson(res, 200, {
        ok: true,
        mode: 'cloud',
        token,
        user: { id: existing.id, firstName: existing.fn, lastName: existing.ln },
        progress: sanitizeCompactProgress(existing.p),
      });
      return;
    }

    sendJson(res, 400, { ok: false, error: 'Неизвестное действие авторизации.' });
  } catch {
    sendJson(res, 200, {
      ok: false,
      fallback: true,
      code: 'REDIS_ERROR',
      error: 'Временный сбой Redis — переключено на локальное сохранение.',
    });
  }
}
