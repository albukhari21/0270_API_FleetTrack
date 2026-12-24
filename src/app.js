const express = require('express');
const cors = require('cors');
const { testDatabaseConnection } = require('./config/database');
const { sendSuccess, sendError } = require('./utils/response');

const app = express();

// Middleware inti
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root info endpoint
app.get('/', (req, res) => {
  return sendSuccess(res, {
    message: 'FleetTrack REST API berjalan',
    data: {
      service: 'fleettrack-backend',
      version: '1.0.0',
      health_endpoint: '/api/health',
    },
  });
});

// Health check endpoint (menguji koneksi PostgreSQL Supabase via Sequelize)
app.get('/api/health', async (req, res) => {
  try {
    await testDatabaseConnection();
    return sendSuccess(res, {
      message: 'Service dan koneksi database sehat',
      data: {
        service: 'fleettrack-backend',
        database: 'connected',
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    return sendError(res, {
      statusCode: 503,
      message: 'Koneksi database gagal',
      data: {
        service: 'fleettrack-backend',
        database: 'disconnected',
        detail: process.env.NODE_ENV === 'production' ? undefined : error.message,
      },
    });
  }
});

// 404 Not Found handler
app.use((req, res) => {
  return sendError(res, {
    statusCode: 404,
    message: `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan`,
    data: null,
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return sendError(res, {
      statusCode: 400,
      message: 'Format JSON pada request body tidak valid',
      data: null,
    });
  }

  const statusCode = err.statusCode || err.status || 500;
  const message =
    statusCode >= 500 && process.env.NODE_ENV === 'production'
      ? 'Terjadi kesalahan internal pada server'
      : err.message || 'Terjadi kesalahan internal pada server';

  if (process.env.NODE_ENV !== 'production') {
    console.error('[GlobalErrorHandler]', err);
  }

  return sendError(res, {
    statusCode,
    message,
    data: err.data || null,
  });
});

module.exports = app;
