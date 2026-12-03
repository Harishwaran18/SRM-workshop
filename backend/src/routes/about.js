import { Router } from 'express';
import { getDb } from '../db/index.js';

const router = Router();

router.get('/about', (_req, res) => {
  const db = getDb();
  const milestones = db
    .prepare('SELECT year, title, description FROM milestones ORDER BY year ASC, display_order ASC')
    .all();
  const testimonials = db
    .prepare(
      'SELECT author, role, quote, rating FROM testimonials ORDER BY display_order ASC'
    )
    .all();
  const stats = db
    .prepare('SELECT key, label, value, suffix FROM stats ORDER BY display_order ASC')
    .all();

  res.json({ success: true, data: { milestones, testimonials, stats } });
});

export default router;
