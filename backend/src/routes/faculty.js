import { Router } from 'express';
import { z } from 'zod';
import { getDb } from '../db/index.js';
import { validate } from '../middleware/validate.js';

const router = Router();

const query = z.object({
  department: z.string().trim().max(80).optional()
});

router.get('/faculty', validate({ query }), (req, res) => {
  const { department } = req.validated.query;
  const where = department ? 'WHERE lower(department) = lower(?)' : '';
  const params = department ? [department] : [];
  const rows = getDb()
    .prepare(
      `SELECT name, designation, department, specialization, email
       FROM faculty ${where} ORDER BY display_order ASC`
    )
    .all(...params);

  res.json({ success: true, data: rows });
});

export default router;
