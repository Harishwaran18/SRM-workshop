# Repository guide

## Stack

- **Frontend**: static HTML/CSS/JS in `frontend/`. Tailwind and Lucide load from CDNs.
  `js/app.js` handles navigation, reveal animations and counters. `js/api.js` hydrates live
  data and submits forms.
- **Backend**: Express 4 (ES modules) in `backend/src`. SQLite through Node's built-in
  `node:sqlite` (`DatabaseSync`). No native modules.
- **Node**: 24+ is required because `node:sqlite` is used without flags.

## Commands

```bash
npm run install:all   # install backend dependencies
npm start             # serve API + frontend on http://localhost:4000
npm run dev           # same with --watch
npm run seed          # reset and reseed the SQLite database
npm test              # node:test API suite against an in-memory database
npm run lint          # node --check on the server entrypoint
npm run db:snapshot   # rebuild database/srm.db and database/srm.sql from seed data
npm run db:dump       # dump the runtime database to database/srm.sql
npm run db:restore -- --force  # replace the runtime database with the snapshot
npm run package       # build dist/srm-vadapalani-deploy.zip
```

## Conventions

- API responses use `{ success, data, meta }`; errors use
  `{ success: false, error: { code, message, details } }`.
- Validate request input with Zod in `backend/src/routes/*.js` and read parsed values from
  `req.validated`.
- Public writes go through `formLimiter`; all API routes go through `apiLimiter`.
- Admin reads use `requireAdmin` and the `x-api-key` header.
- Keep SQL parameterised; `node:sqlite` statements support positional `?` parameters.
- JSON-encoded columns (`programs.specializations`, `programs.entrance_exams`) are parsed
  with `parseJsonColumn`.

## Gotchas

- The backend serves `frontend/` via `express.static`, so there is no build step.
- Seeding runs automatically only when the `programs` table is empty. `npm run seed`
  force-reseeds.
- `database/srm.db` is the committed, pre-seeded snapshot. `backend/data/` is runtime
  state and is gitignored. On first start the runtime DB is copied from the snapshot.
- After changing `schema.sql` or `seed-data.js`, run `npm run db:snapshot` so the shipped
  database and SQL dump stay in sync.
- Tests set `DATABASE_PATH=:memory:` before importing the app, so config must be read at
  import time.
- `.rv-t` elements must not use a zero-area `clip-path` in their hidden state. It prevents
  `IntersectionObserver` from firing, so the reveal class is never added.
