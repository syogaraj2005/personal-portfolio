const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const apiRoutes = require('./routes/api');
const { ensureStorageReady } = require('./data/portfolioStore');

const app = express();
const PORT = process.env.PORT || (process.env.FLY_APP_NAME ? 3000 : 5000);
const HOST = process.env.HOST || '0.0.0.0';

ensureStorageReady();

const allowedOrigins = (
  process.env.CORS_ORIGINS ||
  'http://localhost:4200,http://127.0.0.1:4200,http://localhost:5000,https://syogaraj.fly.dev'
)
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin) || allowedOrigins.includes('*')) {
        callback(null, true);
        return;
      }
      callback(null, true);
    },
    credentials: true
  })
);

app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));

app.use('/api', (req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    console.log(`[API] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${ms}ms)`);
  });
  next();
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'online',
    timestamp: new Date().toISOString(),
    service: 'Yogaraj S Portfolio API'
  });
});

app.use('/api', apiRoutes);

// Serve built Angular SPA in production when dist/frontend/browser exists
const distBrowserDir = path.join(__dirname, '..', 'frontend', 'dist', 'frontend', 'browser');
const distIndexFile = path.join(distBrowserDir, 'index.html');

if (fs.existsSync(distIndexFile)) {
  app.use(express.static(distBrowserDir, { maxAge: '1d' }));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path === '/health') {
      return next();
    }
    return res.sendFile(distIndexFile);
  });
}

app.use('/api/*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint not found: ${req.method} ${req.originalUrl}`
  });
});

app.use((err, req, res, next) => {
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON request payload'
    });
  }
  console.error('[Server Error]', err.stack || err.message);
  return res.status(err.status || 500).json({
    success: false,
    message: err.status && err.status < 500 ? err.message : 'An internal server error occurred',
    error: process.env.NODE_ENV === 'production' ? null : err.message
  });
});

if (require.main === module) {
  app.listen(PORT, HOST, () => {
    console.log(`Portfolio full-stack server running on http://${HOST}:${PORT}`);
  });
}

module.exports = app;
