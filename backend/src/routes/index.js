import { Router } from 'express';
import health from './health.js';
import stats from './stats.js';
import programs from './programs.js';
import placements from './placements.js';
import research from './research.js';
import news from './news.js';
import events from './events.js';
import admissions from './admissions.js';
import contact from './contact.js';
import about from './about.js';
import campus from './campus.js';
import faculty from './faculty.js';
import curriculum from './curriculum.js';
import content from './content.js';

const router = Router();

router.get('/', (_req, res) => {
  res.json({
    success: true,
    data: {
      name: 'SRM IST Vadapalani Campus API',
      version: '1.0.0',
      endpoints: [
        'GET /api/health',
        'GET /api/stats',
        'GET /api/programs',
        'GET /api/programs/:slug',
        'GET /api/placements',
        'GET /api/research',
        'GET /api/news',
        'GET /api/events',
        'GET /api/admissions',
        'GET /api/admissions/dates',
        'GET /api/admissions/fees',
        'POST /api/admissions/enquiry',
        'POST /api/contact',
        'GET /api/contact (admin)',
        'GET /api/about',
        'GET /api/campus',
        'GET /api/faculty',
        'GET /api/curriculum',
        'GET /api/content'
      ]
    }
  });
});

router.use(health);
router.use(stats);
router.use(programs);
router.use(placements);
router.use(research);
router.use(news);
router.use(events);
router.use(admissions);
router.use(contact);
router.use(about);
router.use(campus);
router.use(faculty);
router.use(curriculum);
router.use(content);

export default router;
