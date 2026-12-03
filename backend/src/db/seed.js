import { pathToFileURL } from 'node:url';
import { getDb, closeDb } from './index.js';
import {
  stats,
  programs,
  recruiters,
  placementOffers,
  researchCenters,
  researchProjects,
  news,
  events,
  admissionDates,
  fees,
  facilities,
  faculty,
  testimonials,
  milestones,
  curriculum
} from '../data/seed-data.js';

const TABLES = [
  'stats',
  'programs',
  'recruiters',
  'placement_offers',
  'research_centers',
  'research_projects',
  'news',
  'events',
  'admission_dates',
  'fees',
  'facilities',
  'faculty',
  'testimonials',
  'milestones',
  'curriculum'
];

export function seedDatabase(db, { force = false } = {}) {
  if (force) {
    for (const table of TABLES) db.exec(`DELETE FROM ${table}`);
  }

  const insertStat = db.prepare(
    'INSERT OR REPLACE INTO stats (key, label, value, suffix, display_order) VALUES (?, ?, ?, ?, ?)'
  );
  for (const row of stats) {
    insertStat.run(row.key, row.label, row.value, row.suffix, row.displayOrder);
  }

  const insertProgram = db.prepare(
    `INSERT OR IGNORE INTO programs
      (slug, title, level, category, duration_years, seats, summary, specializations, entrance_exams, image_seed, badge, display_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  programs.forEach((row, index) => {
    insertProgram.run(
      row.slug,
      row.title,
      row.level,
      row.category,
      row.durationYears,
      row.seats,
      row.summary,
      JSON.stringify(row.specializations || []),
      JSON.stringify(row.entranceExams || []),
      row.imageSeed,
      row.badge || null,
      index + 1
    );
  });

  const insertRecruiter = db.prepare(
    'INSERT INTO recruiters (name, sector, hires) VALUES (?, ?, ?)'
  );
  for (const row of recruiters) insertRecruiter.run(row.name, row.sector, row.hires);

  const insertOffer = db.prepare(
    'INSERT INTO placement_offers (student_label, company, role, package_lpa, year) VALUES (?, ?, ?, ?, ?)'
  );
  for (const row of placementOffers) {
    insertOffer.run(row.studentLabel, row.company, row.role, row.packageLpa, row.year);
  }

  const insertCenter = db.prepare(
    'INSERT INTO research_centers (name, focus, established) VALUES (?, ?, ?)'
  );
  for (const row of researchCenters) insertCenter.run(row.name, row.focus, row.established);

  const insertProject = db.prepare(
    'INSERT INTO research_projects (title, funding_agency, amount_lakh, year, status) VALUES (?, ?, ?, ?, ?)'
  );
  for (const row of researchProjects) {
    insertProject.run(row.title, row.fundingAgency, row.amountLakh, row.year, row.status);
  }

  const insertNews = db.prepare(
    'INSERT INTO news (title, icon, published_at, is_featured) VALUES (?, ?, ?, ?)'
  );
  for (const row of news) insertNews.run(row.title, row.icon, row.publishedAt, row.isFeatured);

  const insertEvent = db.prepare(
    'INSERT INTO events (title, category, event_date, location, description) VALUES (?, ?, ?, ?, ?)'
  );
  for (const row of events) {
    insertEvent.run(row.title, row.category, row.eventDate, row.location, row.description);
  }

  const insertDate = db.prepare(
    'INSERT INTO admission_dates (event, start_date, end_date, status, display_order) VALUES (?, ?, ?, ?, ?)'
  );
  for (const row of admissionDates) {
    insertDate.run(row.event, row.startDate, row.endDate, row.status, row.displayOrder);
  }

  const insertFee = db.prepare(
    'INSERT INTO fees (program, per_year, total, display_order) VALUES (?, ?, ?, ?)'
  );
  for (const row of fees) insertFee.run(row.program, row.perYear, row.total, row.displayOrder);

  const insertFacility = db.prepare(
    'INSERT INTO facilities (name, category, description, image_seed, display_order) VALUES (?, ?, ?, ?, ?)'
  );
  for (const row of facilities) {
    insertFacility.run(row.name, row.category, row.description, row.imageSeed, row.displayOrder);
  }

  const insertFaculty = db.prepare(
    'INSERT INTO faculty (name, designation, department, specialization, email, display_order) VALUES (?, ?, ?, ?, ?, ?)'
  );
  for (const row of faculty) {
    insertFaculty.run(
      row.name,
      row.designation,
      row.department,
      row.specialization,
      row.email,
      row.displayOrder
    );
  }

  const insertTestimonial = db.prepare(
    'INSERT INTO testimonials (author, role, quote, rating, display_order) VALUES (?, ?, ?, ?, ?)'
  );
  for (const row of testimonials) {
    insertTestimonial.run(row.author, row.role, row.quote, row.rating, row.displayOrder);
  }

  const insertMilestone = db.prepare(
    'INSERT INTO milestones (year, title, description, display_order) VALUES (?, ?, ?, ?)'
  );
  for (const row of milestones) {
    insertMilestone.run(row.year, row.title, row.description, row.displayOrder);
  }

  const insertCurriculum = db.prepare(
    'INSERT INTO curriculum (component, percentage, description, display_order) VALUES (?, ?, ?, ?)'
  );
  for (const row of curriculum) {
    insertCurriculum.run(row.component, row.percentage, row.description, row.displayOrder);
  }
}

export function seedIfEmpty(db) {
  const row = db.prepare('SELECT COUNT(*) AS count FROM programs').get();
  if (row.count === 0) seedDatabase(db, { force: true });
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  const db = getDb();
  seedDatabase(db, { force: true });
  const count = db.prepare('SELECT COUNT(*) AS count FROM programs').get();
  console.log(`Seed complete. ${count.count} programs loaded.`);
  closeDb();
}
