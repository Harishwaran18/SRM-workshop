import { Router } from 'express';
import { getDb } from '../db/index.js';

const router = Router();

router.get('/stats', (_req, res) => {
  const rows = getDb()
    .prepare('SELECT key, label, value, suffix FROM stats ORDER BY display_order ASC')
    .all();
  res.json({ success: true, data: rows });
});

export default router;
