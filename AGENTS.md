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
- `backend/data/` and `.env` files are gitignored. Never commit the database.
- Tests set `DATABASE_PATH=:memory:` before importing the app, so config must be read at
  import time.
