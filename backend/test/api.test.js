const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const tempStorage = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-api-test-'));
process.env.PORTFOLIO_STORAGE_DIR = tempStorage;

const app = require('../server');

let server;
let baseUrl;

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      baseUrl = `http://127.0.0.1:${port}`;
      resolve();
    });
  });
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
  fs.rmSync(tempStorage, { recursive: true, force: true });
});

describe('Portfolio Backend API Integration Tests', () => {
  it('GET /health and /api/health return online status and telemetry counts', async () => {
    const rootHealth = await fetch(`${baseUrl}/health`);
    assert.equal(rootHealth.status, 200);
    const rootJson = await rootHealth.json();
    assert.equal(rootJson.status, 'online');

    const apiHealth = await fetch(`${baseUrl}/api/health`);
    assert.equal(apiHealth.status, 200);
    const apiJson = await apiHealth.json();
    assert.equal(apiJson.success, true);
    assert.equal(apiJson.data.projectCount, 6);
    assert.equal(apiJson.data.skillCount, 24);
  });

  it('GET /api/portfolio serves complete profile, 24 skills (including Docker), 4 experiences, 3 certifications, 6 projects', async () => {
    const res = await fetch(`${baseUrl}/api/portfolio`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.equal(body.data.profile.location, 'Tirupur, Tamil Nadu, India');
    assert.equal(body.data.skills.length, 24);
    assert.equal(body.data.skills.some((s) => /docker/i.test(s.name)), true);
    assert.equal(body.data.experiences.length, 4);
    assert.equal(body.data.certifications.length, 3);
    assert.equal(body.data.projects.length, 6);
  });

  it('GET /api/projects/:id validates project links and returns 404 for unknown project', async () => {
    const techmart = await fetch(`${baseUrl}/api/projects/techmart`);
    assert.equal(techmart.status, 200);
    assert.equal((await techmart.json()).data.websiteUrl, 'https://techmart.fly.dev/');

    const bookmind = await fetch(`${baseUrl}/api/projects/bookmind`);
    assert.equal(bookmind.status, 200);
    const bmJson = await bookmind.json();
    assert.equal(bmJson.data.websiteUrl, 'https://bookshare-app.onrender.com/');

    const ridex = await fetch(`${baseUrl}/api/projects/tn-ridex-pro`);
    assert.equal(ridex.status, 200);
    assert.equal((await ridex.json()).data.websiteUrl, 'https://ridex-tn-pro.onrender.com/profile');

    const missing = await fetch(`${baseUrl}/api/projects/does-not-exist`);
    assert.equal(missing.status, 404);
    assert.equal((await missing.json()).success, false);
  });

  it('POST /api/projects/:id/interact increments view and like counters and rejects invalid actions', async () => {
    const beforeRes = await fetch(`${baseUrl}/api/projects/career-copilot`);
    const beforeMetrics = (await beforeRes.json()).data.metrics;

    const likeRes = await fetch(`${baseUrl}/api/projects/career-copilot/interact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'like' })
    });
    assert.equal(likeRes.status, 200);
    const likeJson = await likeRes.json();
    assert.equal(likeJson.data.metrics.likes, beforeMetrics.likes + 1);

    const viewRes = await fetch(`${baseUrl}/api/projects/career-copilot/interact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'view' })
    });
    assert.equal(viewRes.status, 200);
    const viewJson = await viewRes.json();
    assert.equal(viewJson.data.metrics.views, beforeMetrics.views + 1);

    const badAction = await fetch(`${baseUrl}/api/projects/career-copilot/interact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'hack' })
    });
    assert.equal(badAction.status, 400);
  });

  it('POST /api/stats/visit increments persistent portfolio visits', async () => {
    const before = (await (await fetch(`${baseUrl}/api/health`)).json()).data.portfolioVisits;
    const visit = await fetch(`${baseUrl}/api/stats/visit`, { method: 'POST' });
    assert.equal(visit.status, 200);
    const visitJson = await visit.json();
    assert.equal(visitJson.data.portfolioVisits, before + 1);
  });

  it('POST /api/contact validates fields, rejects malformed JSON cleanly, and persists valid message', async () => {
    const badJson = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{invalid-json'
    });
    assert.equal(badJson.status, 400);
    assert.equal((await badJson.json()).success, false);

    const invalidEmail = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Arun', email: 'not-an-email', message: 'Valid message content' })
    });
    assert.equal(invalidEmail.status, 400);

    const validRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Karthik R',
        email: 'karthik@example.com',
        subject: 'Full Stack Opportunity',
        message: 'Great portfolio design and engineering stack.'
      })
    });
    assert.equal(validRes.status, 201);
    const validJson = await validRes.json();
    assert.equal(validJson.success, true);
    assert.match(validJson.data.referenceId, /^MSG-/);

    const summary = await (await fetch(`${baseUrl}/api/contact/summary`)).json();
    assert.equal(summary.data.totalMessages, 1);
  });

  it('Unknown /api/* routes return JSON 404 while / serves SPA HTML when dist exists', async () => {
    const unknownApi = await fetch(`${baseUrl}/api/unknown-route`);
    assert.equal(unknownApi.status, 404);
    assert.equal((await unknownApi.json()).success, false);

    const distIndex = path.join(__dirname, '..', '..', 'frontend', 'dist', 'frontend', 'browser', 'index.html');
    if (fs.existsSync(distIndex)) {
      const spa = await fetch(`${baseUrl}/`);
      assert.equal(spa.status, 200);
      const html = await spa.text();
      assert.equal(html.includes('<app-root>'), true);
    }
  });
});
