import { Router } from 'express';
import { z } from 'zod';
import { getDb } from '../db/index.js';
import { validate } from '../middleware/validate.js';
import { formLimiter } from '../middleware/rateLimit.js';

const router = Router();

const enquiryBody = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[0-9+()\-\s]*$/, 'Phone may only contain digits, spaces and + ( ) -')
    .optional()
    .or(z.literal('')),
  program: z.string().trim().max(120).optional().or(z.literal('')),
  qualification: z.string().trim().max(120).optional().or(z.literal('')),
  message: z.string().trim().max(1000).optional().or(z.literal(''))
});

function getDates() {
  return getDb()
    .prepare(
      `SELECT event, start_date AS startDate, end_date AS endDate, status
       FROM admission_dates ORDER BY display_order ASC`
    )
    .all();
}

function getFees() {
  return getDb()
    .prepare(
      'SELECT program, per_year AS perYear, total FROM fees ORDER BY display_order ASC'
    )
    .all();
}

router.get('/admissions', (_req, res) => {
  res.json({ success: true, data: { dates: getDates(), fees: getFees() } });
});

router.get('/admissions/dates', (_req, res) => {
  res.json({ success: true, data: getDates() });
});

router.get('/admissions/fees', (_req, res) => {
  res.json({ success: true, data: getFees() });
});

router.post('/admissions/enquiry', formLimiter, validate({ body: enquiryBody }), (req, res) => {
  const body = req.validated.body;
  const result = getDb()
    .prepare(
      `INSERT INTO admission_enquiries (name, email, phone, program, qualification, message, ip)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      body.name,
      body.email,
      body.phone || null,
      body.program || null,
      body.qualification || null,
      body.message || null,
      req.ip
    );

  res.status(201).json({
    success: true,
    data: {
      id: Number(result.lastInsertRowid),
      message: 'Enquiry received. Our admissions team will contact you within two working days.'
    }
  });
});

export default router;
