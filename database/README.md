# Database

This folder ships a complete, pre-seeded SQLite database so the project works
immediately after download.

| File | Purpose |
| --- | --- |
| `srm.db` | Ready-to-use SQLite database with the full schema and seeded content |
| `srm.sql` | Portable SQL dump (schema + `INSERT` statements) for other tools |

The backend copies `srm.db` to `backend/data/srm.db` on first start when no
runtime database exists. If you change the seed data, regenerate the snapshot.

## Tables

| Table | Rows | Content |
| --- | ---: | --- |
| `stats` | 8 | Hero counters |
| `programs` | 12 | Degree programmes |
| `recruiters` | 15 | Placement recruiters |
| `placement_offers` | 6 | Top placement offers |
| `research_centers` | 8 | Research centres |
| `research_projects` | 6 | Funded projects |
| `news` | 6 | News ticker items |
| `events` | 5 | Upcoming events |
| `admission_dates` | 5 | Admission timeline |
| `fees` | 7 | Programme fees |
| `facilities` | 8 | Campus facilities |
| `faculty` | 6 | Faculty directory |
| `testimonials` | 4 | Student testimonials |
| `milestones` | 6 | Campus history |
| `curriculum` | 4 | Curriculum mix |
| `contact_messages` | 0 | Contact form submissions |
| `admission_enquiries` | 0 | Admission enquiries |

## Commands

```bash
# Rebuild database/srm.db and database/srm.sql from seed-data.js
npm run db:snapshot

# Dump the current runtime database to database/srm.sql
npm run db:dump

# Copy the shipped snapshot over the runtime database (destructive)
npm run db:restore -- --force
```

## Inspect without sqlite3

```bash
node -e "const {DatabaseSync}=require('node:sqlite');const db=new DatabaseSync('database/srm.db');console.log(db.prepare('SELECT name FROM sqlite_master WHERE type=\'table\' ORDER BY name').all());db.close()"
```

## Portability

The SQL dump can be loaded into PostgreSQL or MySQL after adapting the
`INTEGER PRIMARY KEY AUTOINCREMENT` and `TEXT` column types. The runtime uses
Node's built-in `node:sqlite`, so no native compilation is required.
