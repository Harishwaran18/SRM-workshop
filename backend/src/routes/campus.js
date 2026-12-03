import { Router } from 'express';
import { getDb } from '../db/index.js';

const router = Router();

router.get('/campus', (_req, res) => {
  const facilities = getDb()
    .prepare(
      `SELECT name, category, description,
              'https://picsum.photos/seed/' || image_seed || '/800/500.jpg' AS imageUrl
       FROM facilities ORDER BY display_order ASC`
    )
    .all();

  res.json({ success: true, data: { facilities } });
});

export default router;
