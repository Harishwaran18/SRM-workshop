import { Router } from 'express';
import { getDb } from '../db/index.js';

const router = Router();

router.get('/placements', (_req, res) => {
  const db = getDb();
  const stats = db
    .prepare(
      `SELECT key, label, value, suffix FROM stats
       WHERE key IN ('placement_rate','recruiters','highest_package') ORDER BY display_order ASC`
    )
    .all();
  const recruiters = db
    .prepare('SELECT name, sector, hires FROM recruiters ORDER BY hires DESC, name ASC')
    .all();
  const topOffers = db
    .prepare(
      `SELECT student_label AS studentLabel, company, role, package_lpa AS packageLpa, year
       FROM placement_offers ORDER BY package_lpa DESC LIMIT 10`
    )
    .all();

  res.json({ success: true, data: { stats, recruiters, topOffers } });
});

export default router;
