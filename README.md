# SRM IST Vadapalani — Full-Stack Campus Website

A production-shaped full-stack project for the SRM Institute of Science and Technology,
Vadapalani campus. The repository contains a polished static frontend and a Node.js REST
API backed by SQLite, with validation, rate limiting, security headers, tests, Docker and CI.

The frontend keeps the original single-page experience (home, about, academics, campus,
placements, research, admissions, contact) and now loads live data from the API: campus
statistics, news ticker, programme finder, upcoming events, contact messages and admission
enquiries.

## Highlights

- **Static frontend** — semantic single-page site with Tailwind, Lucide icons and the
  original aurora/glass design system.
- **REST API** — Express 4 with a consistent `{ success, data, meta }` envelope and
  structured error responses.
- **SQLite persistence** — zero external services. Uses Node's built-in `node:sqlite`
  module, so there are no native build steps.
- **Validation** — every write endpoint is validated with Zod, with field-level error details.
- **Security** — Helmet headers, configurable CORS allow-list, request body limits,
  rate limiting on the API and stricter limits on public forms, and timing-safe admin key
  comparison for reading submissions.
- **Seeded content** — programmes, recruiters, placement offers, research centres and
  projects, news, events, admission dates and fee tables.
- **Tests** — 17 API tests using the built-in `node:test` runner against an in-memory database.
- **Docker + CI** — multi-stage image, health check and a GitHub Actions workflow that runs
  tests and builds the image.

## Architecture

```
Browser
   │
   ├── GET /                     → frontend/index.html + css/js
   ├── GET /api/*                → Express REST API
   │                                  │
   │                                  └── SQLite (backend/data/srm.db)
   └── POST /api/contact
       POST /api/admissions/enquiry
```

The API also serves the frontend in production, so a single process and a single port are
enough. The frontend is plain HTML/CSS/JS and can be hosted separately if needed; set
`window.SRM_API_BASE` before loading `js/api.js` to point it at another API origin.

## Project structure

```
.
├── backend/
│   ├── src/
│   │   ├── app.js                # Express application factory
│   │   ├── server.js             # HTTP server + graceful shutdown
│   │   ├── config/env.js         # Environment configuration
│   │   ├── data/seed-data.js     # Seed content
│   │   ├── db/
│   │   │   ├── index.js          # node:sqlite connection
│   │   │   ├── schema.sql        # Tables and indexes
│   │   │   └── seed.js           # Idempotent seeding
│   │   ├── middleware/           # Errors, validation, rate limits, admin auth
│   │   ├── routes/               # REST route modules
│   │   └── utils/errors.js       # ApiError helpers
│   ├── tests/api.test.js         # API test suite
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── index.html
│   ├── css/styles.css
│   └── js/
│       ├── app.js                # UI interactions (navigation, reveal, counters)
│       └── api.js                # API client and live-data hydration
├── .github/workflows/ci.yml
├── Dockerfile
├── docker-compose.yml
├── .env.example
└── package.json
```

## Quick start

Requirements: **Node.js 24 or newer** (for the built-in `node:sqlite` module).

```bash
# 1. Install dependencies
npm run install:all

# 2. Configure the backend (optional in development)
cp backend/.env.example backend/.env

# 3. Start the API and the site
npm start
```

Open <http://localhost:4000>. The database is created and seeded automatically on first run.

For development with automatic restart:

```bash
npm run dev
```

To reseed the database from scratch:

```bash
npm run seed
```

## API

All responses use the shape below. Errors include a stable `code` and optional `details`.

```json
{ "success": true, "data": {}, "meta": {} }
```

```json
{ "success": false, "error": { "code": "BAD_REQUEST", "message": "Validation failed", "details": [] } }
```

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/health` | Service status and uptime |
| GET | `/api/stats` | Campus counters used by the homepage |
| GET | `/api/programs` | List programmes. Filters: `category`, `level`, `q`, `limit`, `offset` |
| GET | `/api/programs/:slug` | Single programme |
| GET | `/api/placements` | Placement stats, recruiters and top offers |
| GET | `/api/research` | Research centres, projects and totals |
| GET | `/api/news` | News items. Filters: `limit`, `featured` |
| GET | `/api/events` | Events. Filters: `limit`, `upcoming` |
| GET | `/api/admissions` | Admission dates and fee table |
| GET | `/api/admissions/dates` | Admission dates only |
| GET | `/api/admissions/fees` | Fee table only |
| POST | `/api/admissions/enquiry` | Submit an admission enquiry |
| POST | `/api/contact` | Submit a contact message |
| GET | `/api/contact` | List contact messages (**requires `x-api-key`**) |

### Examples

```bash
curl http://localhost:4000/api/programs?category=eng&limit=3

curl -X POST http://localhost:4000/api/contact \
  -H 'content-type: application/json' \
  -d '{"name":"Ada Lovelace","email":"ada@example.com","message":"Please share the CSE curriculum."}'

curl http://localhost:4000/api/contact -H "x-api-key: $ADMIN_API_KEY"
```

## Environment variables

Backend (`backend/.env`):

| Variable | Default | Purpose |
| --- | --- | --- |
| `NODE_ENV` | `development` | Enables production logging and error redaction |
| `PORT` | `4000` | HTTP port |
| `DATABASE_PATH` | `backend/data/srm.db` | SQLite file; use `:memory:` for ephemeral runs |
| `CORS_ORIGINS` | localhost origins | Comma-separated allowed browser origins |
| `ADMIN_API_KEY` | empty (admin disabled) | Key for `GET /api/contact` |
| `RATE_LIMIT_WINDOW_MS` | `900000` | API rate-limit window |
| `RATE_LIMIT_MAX` | `300` | API requests per window |
| `FORM_RATE_LIMIT_WINDOW_MS` | `60000` | Form rate-limit window |
| `FORM_RATE_LIMIT_MAX` | `10` | Form submissions per window |

Root `.env` (used by Docker Compose): `ADMIN_API_KEY`, `CORS_ORIGINS`.

## Testing

```bash
npm test
```

The suite boots the Express app with an in-memory SQLite database and exercises every
endpoint, including validation failures, 404 handling and admin authentication.

## Docker

```bash
ADMIN_API_KEY=super-secret docker compose up --build
```

The API and site are available at <http://localhost:4000>. The SQLite file is stored in the
`srm-data` volume so it survives container recreation.

## Deployment notes

- Terminate TLS at a reverse proxy (Caddy, Nginx, a cloud load balancer) and forward to
  port 4000.
- Set a strong `ADMIN_API_KEY`, a production `CORS_ORIGINS` value and `NODE_ENV=production`.
- Back up the SQLite file (or the `srm-data` volume). For higher write concurrency, replace
  the database layer with PostgreSQL while keeping the route contracts unchanged.
- The frontend depends on the Tailwind CDN and Lucide CDN. For a fully offline deployment,
  vendor those assets into `frontend/assets/`.

## License

This project is provided for educational and demonstration purposes.
