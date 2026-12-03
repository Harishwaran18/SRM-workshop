import { Router } from 'express';
import { z } from 'zod';
import { getDb } from '../db/index.js';
import { validate } from '../middleware/validate.js';
import { formLimiter } from '../middleware/rateLimit.js';
import { requireAdmin } from '../middleware/adminAuth.js';

const router = Router();

const contactBody = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[0-9+()\-\s]*$/, 'Phone may only contain digits, spaces and + ( ) -')
    .optional()
    .or(z.literal('')),
  interest: z
    .enum(['Admissions', 'Programs', 'Placements', 'Research', 'Other'])
    .optional(),
  message: z.string().trim().min(5).max(2000)
});

const listQuery = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(50),
  offset: z.coerce.number().int().min(0).default(0)
});

router.post('/contact', formLimiter, validate({ body: contactBody }), (req, res) => {
  const body = req.validated.body;
  const result = getDb()
    .prepare(
      `INSERT INTO contact_messages (name, email, phone, interest, message, ip, user_agent)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      body.name,
      body.email,
      body.phone || null,
      body.interest || 'Other',
      body.message,
      req.ip,
      req.get('user-agent') || null
    );

  res.status(201).json({
    success: true,
    data: {
      id: Number(result.lastInsertRowid),
      message: 'Message sent. We will respond within 48 hours.'
    }
  });
});

router.get('/contact', requireAdmin, validate({ query: listQuery }), (req, res) => {
  const { limit, offset } = req.validated.query;
  const db = getDb();
  const total = db.prepare('SELECT COUNT(*) AS count FROM contact_messages').get().count;
  const rows = db
    .prepare(
      `SELECT id, name, email, phone, interest, message, created_at AS createdAt
       FROM contact_messages ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?`
    )
    .all(limit, offset);

  res.json({ success: true, data: rows, meta: { total, limit, offset } });
});

export default router;
