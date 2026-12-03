process.env.NODE_ENV = 'test';
process.env.DATABASE_PATH = ':memory:';
process.env.ADMIN_API_KEY = 'test-admin-key';
process.env.RATE_LIMIT_MAX = '10000';
process.env.FORM_RATE_LIMIT_MAX = '10000';

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';

let server;
let base;

async function api(path, options) {
  const response = await fetch(`${base}${path}`, options);
  const body = await response.json();
  return { status: response.status, body };
}

before(async () => {
  const { createApp } = await import('../src/app.js');
  const app = createApp({ serveFrontend: false });
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', resolve);
  });
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => {
  server.close();
});

test('GET /api/health returns ok', async () => {
  const { status, body } = await api('/api/health');
  assert.equal(status, 200);
  assert.equal(body.success, true);
  assert.equal(body.data.status, 'ok');
});

test('GET /api/stats exposes seeded counters', async () => {
  const { status, body } = await api('/api/stats');
  assert.equal(status, 200);
  assert.ok(body.data.length >= 4);
  const students = body.data.find((row) => row.key === 'students');
  assert.equal(students.value, 15000);
});

test('GET /api/programs filters by category', async () => {
  const { status, body } = await api('/api/programs?category=eng');
  assert.equal(status, 200);
  assert.ok(body.data.length >= 5);
  assert.ok(body.data.every((program) => program.category === 'eng'));
  assert.ok(Array.isArray(body.data[0].specializations));
  assert.ok(body.meta.total >= body.data.length);
});

test('GET /api/programs supports search and pagination', async () => {
  const { status, body } = await api('/api/programs?q=computer&limit=1');
  assert.equal(status, 200);
  assert.equal(body.data.length, 1);
  assert.match(body.data[0].title, /Computer/i);
});

test('GET /api/programs/:slug returns one program', async () => {
  const { status, body } = await api('/api/programs/btech-computer-science-engineering');
  assert.equal(status, 200);
  assert.equal(body.data.level, 'B.Tech');
});

test('GET /api/programs/:slug returns 404 for unknown slug', async () => {
  const { status, body } = await api('/api/programs/does-not-exist');
  assert.equal(status, 404);
  assert.equal(body.error.code, 'NOT_FOUND');
});

test('GET /api/programs rejects an invalid category', async () => {
  const { status, body } = await api('/api/programs?category=invalid');
  assert.equal(status, 400);
  assert.equal(body.error.code, 'BAD_REQUEST');
});

test('GET /api/placements returns stats, recruiters and offers', async () => {
  const { status, body } = await api('/api/placements');
  assert.equal(status, 200);
  assert.ok(body.data.recruiters.length > 0);
  assert.ok(body.data.topOffers.length > 0);
  assert.ok(body.data.topOffers[0].packageLpa >= body.data.topOffers.at(-1).packageLpa);
});

test('GET /api/research returns centres and funded projects', async () => {
  const { status, body } = await api('/api/research');
  assert.equal(status, 200);
  assert.ok(body.data.centers.length > 0);
  assert.ok(body.data.totals.projects > 0);
  assert.ok(body.data.totals.fundingLakh > 0);
});

test('GET /api/news respects the limit', async () => {
  const { status, body } = await api('/api/news?limit=3');
  assert.equal(status, 200);
  assert.equal(body.data.length, 3);
});

test('GET /api/events returns ordered events', async () => {
  const { status, body } = await api('/api/events?limit=2');
  assert.equal(status, 200);
  assert.equal(body.data.length, 2);
});

test('GET /api/admissions returns dates and fees', async () => {
  const { status, body } = await api('/api/admissions');
  assert.equal(status, 200);
  assert.ok(body.data.dates.length > 0);
  assert.ok(body.data.fees.length > 0);
});

test('POST /api/contact stores a valid message', async () => {
  const { status, body } = await api('/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      phone: '+91 90000 00000',
      interest: 'Admissions',
      message: 'Please share the B.Tech admission process.'
    })
  });
  assert.equal(status, 201);
  assert.equal(body.success, true);
  assert.ok(body.data.id > 0);
});

test('POST /api/contact rejects invalid input', async () => {
  const { status, body } = await api('/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: 'A', email: 'not-an-email' })
  });
  assert.equal(status, 400);
  assert.equal(body.error.code, 'BAD_REQUEST');
  assert.ok(Array.isArray(body.error.details));
});

test('POST /api/admissions/enquiry stores an enquiry', async () => {
  const { status, body } = await api('/api/admissions/enquiry', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      name: 'Ravi Kumar',
      email: 'ravi@example.com',
      program: 'B.Tech CSE',
      qualification: '12th standard',
      message: 'Interested in direct admission.'
    })
  });
  assert.equal(status, 201);
  assert.ok(body.data.id > 0);
});

test('GET /api/contact requires the admin key', async () => {
  const unauthorized = await api('/api/contact');
  assert.equal(unauthorized.status, 401);

  const authorized = await api('/api/contact', {
    headers: { 'x-api-key': 'test-admin-key' }
  });
  assert.equal(authorized.status, 200);
  assert.ok(authorized.body.meta.total >= 1);
});

test('unknown API routes return a structured 404', async () => {
  const { status, body } = await api('/api/unknown');
  assert.equal(status, 404);
  assert.equal(body.success, false);
  assert.equal(body.error.code, 'NOT_FOUND');
});

test('GET /api/about returns milestones, testimonials and stats', async () => {
  const { status, body } = await api('/api/about');
  assert.equal(status, 200);
  assert.ok(body.data.milestones.length >= 3);
  assert.ok(body.data.testimonials.length >= 3);
  assert.ok(body.data.stats.length >= 4);
  assert.equal(body.data.milestones[0].year, 1985);
});

test('GET /api/campus returns facilities with image URLs', async () => {
  const { status, body } = await api('/api/campus');
  assert.equal(status, 200);
  assert.ok(body.data.facilities.length >= 6);
  assert.match(body.data.facilities[0].imageUrl, /^https:\/\/picsum\.photos\/seed\//);
});

test('GET /api/faculty filters by department', async () => {
  const all = await api('/api/faculty');
  assert.equal(all.status, 200);
  assert.ok(all.body.data.length >= 5);

  const filtered = await api('/api/faculty?department=Design');
  assert.equal(filtered.status, 200);
  assert.equal(filtered.body.data.length, 1);
  assert.equal(filtered.body.data[0].department, 'Design');
});

test('GET /api/curriculum totals 100 percent', async () => {
  const { status, body } = await api('/api/curriculum');
  assert.equal(status, 200);
  const total = body.data.reduce((sum, row) => sum + row.percentage, 0);
  assert.equal(total, 100);
});

test('GET /api/content aggregates the whole database', async () => {
  const { status, body } = await api('/api/content');
  assert.equal(status, 200);
  assert.ok(body.data.programs.length >= 8);
  assert.ok(body.data.facilities.length >= 6);
  assert.ok(body.data.faculty.length >= 5);
  assert.ok(body.data.milestones.length >= 3);
  assert.ok(body.data.placements.recruiters.length >= 5);
  assert.ok(body.data.research.centers.length >= 3);
});
