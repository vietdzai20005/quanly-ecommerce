import express from 'express';
import 'express-async-errors';
import morgan from 'morgan';
import { config } from './config/index.js';
import { corsMiddleware } from './middleware/cors.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import routes from './routes/index.js';

// Khởi tạo Express app
const app = express();

// ============================================
// MIDDLEWARE
// ============================================

// Logging middleware
if (config.nodeEnv === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS middleware
app.use(corsMiddleware);

// ============================================
// ROUTES
// ============================================

app.use(routes);

// ============================================
// ERROR HANDLING
// ============================================

// 404 Not Found
app.use(notFoundHandler);

// Global Error Handler
app.use(errorHandler);

// ============================================
// START SERVER
// ============================================

const PORT = config.port;

const server = app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════╗
║  🚀 E-Commerce Admin Dashboard Backend   ║
╚══════════════════════════════════════════╝

📝 Server running on: http://localhost:${PORT}
🌍 Environment: ${config.nodeEnv}
💾 Database: DummyJSON API
🔗 CORS Origin: ${config.corsOrigin}

📌 Available Endpoints:
  • GET  /api/health              - Health check
  • GET  /api/dashboard/stats     - Dashboard statistics
  • GET  /api/products            - List products
  • GET  /api/products/:id        - Get product details
  `);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});

export default app;
