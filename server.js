require('dotenv').config();
const express = require('express');
const app = express();

// Import routes
const authRoutes = require('./app/modules/auth/routes/auth.routes');
const todoRoutes = require('./app/modules/todos/routes/todo.routes');

// Import middleware
const errorHandler = require('./app/core/middleware/errorHandler.middleware');

// Database connection
const { connectDB } = require('./app/core/config/database.config');

// Connect to MySQL
connectDB();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
});

