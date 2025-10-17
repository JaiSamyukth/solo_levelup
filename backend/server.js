const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic routes
app.get('/', (req, res) => {
  res.json({
    message: 'SoloLevelUp API Server',
    version: '1.0.0',
    status: 'running'
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// User routes placeholder
app.get('/api/users', (req, res) => {
  res.json({
    message: 'Get all users',
    data: []
  });
});

app.post('/api/users', (req, res) => {
  res.json({
    message: 'Create user',
    data: req.body
  });
});

// Auth routes placeholder
app.post('/api/auth/register', (req, res) => {
  res.json({
    message: 'User registration endpoint',
    data: req.body
  });
});

app.post('/api/auth/login', (req, res) => {
  res.json({
    message: 'User login endpoint',
    data: { token: 'sample_token_placeholder' }
  });
});

// Workout routes placeholder
app.get('/api/workouts', (req, res) => {
  res.json({
    message: 'Get all workouts',
    data: []
  });
});

app.post('/api/workouts', (req, res) => {
  res.json({
    message: 'Create workout',
    data: req.body
  });
});

// Nutrition routes placeholder
app.get('/api/nutrition', (req, res) => {
  res.json({
    message: 'Get nutrition data',
    data: []
  });
});

app.post('/api/nutrition', (req, res) => {
  res.json({
    message: 'Create nutrition entry',
    data: req.body
  });
});

// Progress routes placeholder
app.get('/api/progress', (req, res) => {
  res.json({
    message: 'Get user progress',
    data: {
      workouts: 0,
      calories: 0,
      weight: 0
    }
  });
});

// Payment routes placeholder (Razorpay integration ready)
app.post('/api/payments/create-order', (req, res) => {
  res.json({
    message: 'Create Razorpay order',
    orderId: 'order_placeholder_' + Date.now()
  });
});

app.post('/api/payments/verify', (req, res) => {
  res.json({
    message: 'Verify Razorpay payment',
    success: true
  });
});

// Error handling middleware
app.use((req, res, next) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.path
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ SoloLevelUp API server running on port ${PORT}`);
  console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🚀 Visit http://localhost:${PORT} to see API info`);
});

module.exports = app;
