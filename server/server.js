require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

// --------------- Middleware ---------------

// Security headers (relaxed for dev — allows inline styles/scripts)
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
}));

// CORS
app.use(cors());

// Body parsing
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// Rate limiting for API routes
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: { success: false, error: 'Too many requests, please try again later.' }
});
app.use('/api/', apiLimiter);

// Stricter rate limit for contact form
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // 5 messages per hour per IP
  message: { success: false, error: 'Too many messages sent. Please try again later.' }
});
app.use('/api/messages', contactLimiter);

// --------------- Static Files ---------------
app.use(express.static(path.join(__dirname, '..', 'public')));

// --------------- API Routes ---------------
app.use('/api/projects', require('./routes/projects'));
app.use('/api/messages', require('./routes/messages'));

// API health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Portfolio API is running',
    timestamp: new Date().toISOString()
  });
});

// --------------- Admin Route ---------------
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'admin.html'));
});

// --------------- SPA Fallback ---------------
// Serve index.html for any non-API, non-file route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

// --------------- Error Handler ---------------
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ success: false, error: 'Internal server error' });
});

// --------------- Start Server ---------------
const startServer = async () => {
  // Connect to MongoDB
  await connectDB();

  app.listen(PORT, () => {
    console.log(`
╔══════════════════════════════════════════╗
║                                          ║
║   🚀  Portfolio Server Running!          ║
║                                          ║
║   Local:  http://localhost:${PORT}          ║
║   Admin:  http://localhost:${PORT}/admin    ║
║   API:    http://localhost:${PORT}/api      ║
║                                          ║
╚══════════════════════════════════════════╝
    `);
  });
};

startServer();
