const assert = require('assert');
const http = require('http');
const test = require('node:test');
const server = require('../server.js');

test('Production Server HTTP Endpoints & Security Headers', async (t) => {
  const testPort = 3999;

  await new Promise((resolve) => {
    server.listen(testPort, resolve);
  });

  await t.test('GET /api/health should return status healthy and security headers', async () => {
    const res = await new Promise((resolve, reject) => {
      http.get(`http://localhost:${testPort}/api/health`, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => resolve({
          status: res.statusCode,
          headers: res.headers,
          data: JSON.parse(data)
        }));
      }).on('error', reject);
    });

    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.status, 'healthy');
    assert.strictEqual(res.headers['x-content-type-options'], 'nosniff');
    assert.strictEqual(res.headers['x-frame-options'], 'SAMEORIGIN');
  });

  await t.test('GET /api/stats should return curriculum metrics', async () => {
    const res = await new Promise((resolve, reject) => {
      http.get(`http://localhost:${testPort}/api/stats`, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => resolve({ status: res.statusCode, data: JSON.parse(data) }));
      }).on('error', reject);
    });

    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.activeCourses, 10);
    assert.strictEqual(res.data.arcadeGames, 7);
  });

  await t.test('GET invalid URL path should return 404', async () => {
    const res = await new Promise((resolve, reject) => {
      http.get(`http://localhost:${testPort}/nonexistent-page-test-404`, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => resolve({ status: res.statusCode, data }));
      }).on('error', reject);
    });

    assert.strictEqual(res.status, 404);
  });

  await new Promise((resolve) => {
    server.close(resolve);
  });
});
