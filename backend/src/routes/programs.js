import { Router } from 'express';
import { z } from 'zod';
import { getDb, parseJsonColumn } from '../db/index.js';
import { validate } from '../middleware/validate.js';
import { ApiError } from '../utils/errors.js';

const router = Router();

const listQuery = z.object({
  category: z.enum(['eng', 'mgt', 'des', 'sci']).optional(),
  level: z.string().trim().min(1).max(30).optional(),
  q: z.string().trim().max(80).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  offset: z.coerce.number().int().min(0).default(0)
});

const slugParams = z.object({
  slug: z.string().trim().min(1).max(120)
});

function mapProgram(row) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    level: row.level,
    category: row.category,
    durationYears: row.duration_years,
    seats: row.seats,
    summary: row.summary,
    specializations: parseJsonColumn(row.specializations),
    entranceExams: parseJsonColumn(row.entrance_exams),
    imageUrl: `https://picsum.photos/seed/${row.image_seed || row.slug}/800/450.jpg`,
    badge: row.badge
  };
}

router.get('/programs', validate({ query: listQuery }), (req, res) => {
  const { category, level, q, limit, offset } = req.validated.query;
  const where = [];
  const params = [];

  if (category) {
    where.push('category = ?');
    params.push(category);
  }
  if (level) {
    where.push('lower(level) = lower(?)');
    params.push(level);
  }
  if (q) {
    where.push('(lower(title) LIKE ? OR lower(summary) LIKE ?)');
    params.push(`%${q.toLowerCase()}%`, `%${q.toLowerCase()}%`);
  }

  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const db = getDb();
  const total = db.prepare(`SELECT COUNT(*) AS count FROM programs ${whereSql}`).get(...params).count;
  const rows = db
    .prepare(
      `SELECT * FROM programs ${whereSql} ORDER BY display_order ASC, id ASC LIMIT ? OFFSET ?`
    )
    .all(...params, limit, offset);

  res.json({
    success: true,
    data: rows.map(mapProgram),
    meta: { total, limit, offset, count: rows.length }
  });
});

router.get('/programs/:slug', validate({ params: slugParams }), (req, res) => {
  const row = getDb()
    .prepare('SELECT * FROM programs WHERE slug = ?')
    .get(req.validated.params.slug);

  if (!row) throw ApiError.notFound('Program not found');
  res.json({ success: true, data: mapProgram(row) });
});

export default router;
