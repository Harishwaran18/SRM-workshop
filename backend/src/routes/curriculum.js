import { Router } from 'express';
import { getDb } from '../db/index.js';

const router = Router();

router.get('/curriculum', (_req, res) => {
  const rows = getDb()
    .prepare(
      'SELECT component, percentage, description FROM curriculum ORDER BY display_order ASC'
    )
    .all();
  res.json({ success: true, data: rows });
});

export default router;
