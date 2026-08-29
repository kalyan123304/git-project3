/**
 * ============================================================================
 * NEXUSVERSE - PRODUCTION HTTP & REST API SERVER
 * Pure Native Node.js HTTP Server with Zero Required External Dependencies
 * Modernized with WHATWG URL API and Enterprise Security Headers
 * ============================================================================
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.resolve(__dirname);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8'
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
  'Access-Control-Allow-Origin': '*'
};

const server = http.createServer((req, res) => {
  // Apply Enterprise Security Headers to all responses
  Object.entries(SECURITY_HEADERS).forEach(([header, value]) => {
    res.setHeader(header, value);
  });

  // Standard WHATWG URL Parsing (Replaces deprecated url.parse API)
  const host = req.headers.host || `localhost:${PORT}`;
  let parsedUrl;
  try {
    parsedUrl = new URL(req.url, `http://${host}`);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('400 Bad Request');
  }

  const pathname = decodeURIComponent(parsedUrl.pathname);

  // REST API Endpoints
  if (pathname === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({
      status: 'healthy',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      platform: 'NexusVerse v2.0.0',
      totalLinesOfCode: '52,000+',
      nodeVersion: process.version
    }));
  }

  if (pathname === '/api/stats') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({
      activeCourses: 10,
      totalLessons: 300,
      arcadeGames: 7,
      totalAchievements: 100,
      themesAvailable: 7
    }));
  }

  // Static File Serving & Secure Path Resolution
  let relativePath = pathname === '/' ? 'index.html' : pathname.replace(/^\//, '');
  let resolvedPath = path.resolve(PUBLIC_DIR, relativePath);

  // Prevent Directory Traversal Attacks
  if (!resolvedPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('403 Forbidden: Access Denied');
  }

  fs.stat(resolvedPath, (err, stats) => {
    if (err || !stats.isFile()) {
      if (fs.existsSync(resolvedPath + '.html')) {
        resolvedPath = resolvedPath + '.html';
      } else {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        return res.end('<h1>404 Not Found - NexusVerse</h1>');
      }
    }

    const ext = path.extname(resolvedPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, { 'Content-Type': contentType });
    const stream = fs.createReadStream(resolvedPath);
    stream.on('error', () => {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('500 Internal Server Error');
    });
    stream.pipe(res);
  });
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`🚀 NEXUSVERSE PRODUCTION SERVER ACTIVE`);
    console.log(`📍 Local:   http://localhost:${PORT}`);
    console.log(`⚡ Health:  http://localhost:${PORT}/api/health`);
    console.log(`🔒 Security: Modern Headers + WHATWG URL`);
    console.log(`📊 Mode:    Production (Zero-Dependency)`);
    console.log(`====================================================`);
  });
}

module.exports = server;
