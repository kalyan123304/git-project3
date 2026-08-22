const assert = require('assert');
const http = require('http');
const test = require('node:test');
const server = require('../server.js');

test('Production Server HTTP Endpoints', async (t) => {
  const testPort = 3999;

  await new Promise((resolve) => {
    server.listen(testPort, resolve);
  });

  await t.test('GET /api/health should return status healthy', async () => {
    const res = await new Promise((resolve, reject) => {
      http.get(`http://localhost:${testPort}/api/health`, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => resolve({ status: res.statusCode, data: JSON.parse(data) }));
      }).on('error', reject);
    });

    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.status, 'healthy');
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

  await new Promise((resolve) => {
    server.close(resolve);
  });
});
