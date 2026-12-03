import { Router } from 'express';
import { z } from 'zod';
import { getDb } from '../db/index.js';
import { validate } from '../middleware/validate.js';

const router = Router();

const query = z.object({
  limit: z.coerce.number().int().min(1).max(50).default(20),
  featured: z.enum(['true', 'false']).optional()
});

router.get('/news', validate({ query }), (req, res) => {
  const { limit, featured } = req.validated.query;
  const where = featured ? 'WHERE is_featured = ?' : '';
  const params = featured ? [featured === 'true' ? 1 : 0] : [];

  const rows = getDb()
    .prepare(
      `SELECT id, title, icon, published_at AS publishedAt, is_featured AS isFeatured
       FROM news ${where} ORDER BY published_at DESC, id DESC LIMIT ?`
    )
    .all(...params, limit);

  res.json({ success: true, data: rows });
});

export default router;
