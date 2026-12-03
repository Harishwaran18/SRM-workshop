import { Router } from 'express';
import { getDb, parseJsonColumn } from '../db/index.js';

const router = Router();

router.get('/content', (_req, res) => {
  const db = getDb();

  const programs = db
    .prepare('SELECT * FROM programs ORDER BY display_order ASC, id ASC')
    .all()
    .map((row) => ({
      slug: row.slug,
      title: row.title,
      level: row.level,
      category: row.category,
      durationYears: row.duration_years,
      seats: row.seats,
      summary: row.summary,
      specializations: parseJsonColumn(row.specializations),
      entranceExams: parseJsonColumn(row.entrance_exams),
      imageUrl: `https://picsum.photos/seed/${row.image_seed || row.slug}/800/450.jpg`,
      badge: row.badge
    }));

  res.json({
    success: true,
    data: {
      stats: db.prepare('SELECT key, label, value, suffix FROM stats ORDER BY display_order ASC').all(),
      programs,
      placements: {
        recruiters: db
          .prepare('SELECT name, sector, hires FROM recruiters ORDER BY hires DESC')
          .all(),
        topOffers: db
          .prepare(
            `SELECT student_label AS studentLabel, company, role, package_lpa AS packageLpa, year
             FROM placement_offers ORDER BY package_lpa DESC`
          )
          .all()
      },
      research: {
        centers: db
          .prepare('SELECT name, focus, established FROM research_centers ORDER BY established ASC')
          .all(),
        projects: db
          .prepare(
            `SELECT title, funding_agency AS fundingAgency, amount_lakh AS amountLakh, year, status
             FROM research_projects ORDER BY year DESC`
          )
          .all()
      },
      news: db
        .prepare(
          'SELECT id, title, icon, published_at AS publishedAt, is_featured AS isFeatured FROM news ORDER BY published_at DESC'
        )
        .all(),
      events: db
        .prepare(
          'SELECT id, title, category, event_date AS eventDate, location, description FROM events ORDER BY event_date ASC'
        )
        .all(),
      admissions: {
        dates: db
          .prepare(
            'SELECT event, start_date AS startDate, end_date AS endDate, status FROM admission_dates ORDER BY display_order ASC'
          )
          .all(),
        fees: db
          .prepare('SELECT program, per_year AS perYear, total FROM fees ORDER BY display_order ASC')
          .all()
      },
      facilities: db
        .prepare(
          `SELECT name, category, description,
                  'https://picsum.photos/seed/' || image_seed || '/800/500.jpg' AS imageUrl
           FROM facilities ORDER BY display_order ASC`
        )
        .all(),
      faculty: db
        .prepare(
          'SELECT name, designation, department, specialization, email FROM faculty ORDER BY display_order ASC'
        )
        .all(),
      testimonials: db
        .prepare('SELECT author, role, quote, rating FROM testimonials ORDER BY display_order ASC')
        .all(),
      milestones: db
        .prepare('SELECT year, title, description FROM milestones ORDER BY year ASC')
        .all(),
      curriculum: db
        .prepare('SELECT component, percentage, description FROM curriculum ORDER BY display_order ASC')
        .all()
    }
  });
});

export default router;
