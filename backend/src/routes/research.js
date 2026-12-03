import { Router } from 'express';
import { getDb } from '../db/index.js';

const router = Router();

router.get('/research', (_req, res) => {
  const db = getDb();
  const centers = db
    .prepare('SELECT name, focus, established FROM research_centers ORDER BY established ASC')
    .all();
  const projects = db
    .prepare(
      `SELECT title, funding_agency AS fundingAgency, amount_lakh AS amountLakh, year, status
       FROM research_projects ORDER BY year DESC, id ASC`
    )
    .all();
  const totals = db
    .prepare(
      `SELECT COUNT(*) AS projects, COALESCE(SUM(amount_lakh), 0) AS fundingLakh
       FROM research_projects`
    )
    .get();

  res.json({
    success: true,
    data: { centers, projects, totals }
  });
});

export default router;
