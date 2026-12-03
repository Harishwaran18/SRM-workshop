import { Router } from 'express';
import { z } from 'zod';
import { getDb } from '../db/index.js';
import { validate } from '../middleware/validate.js';

const router = Router();

const query = z.object({
  limit: z.coerce.number().int().min(1).max(50).default(20),
  upcoming: z.enum(['true', 'false']).optional()
});

router.get('/events', validate({ query }), (req, res) => {
  const { limit, upcoming } = req.validated.query;
  const where = upcoming === 'true' ? 'WHERE event_date >= date(?)' : '';
  const params = upcoming === 'true' ? [new Date().toISOString().slice(0, 10)] : [];

  const rows = getDb()
    .prepare(
      `SELECT id, title, category, event_date AS eventDate, location, description
       FROM events ${where} ORDER BY event_date ASC LIMIT ?`
    )
    .all(...params, limit);

  res.json({ success: true, data: rows });
});

export default router;
