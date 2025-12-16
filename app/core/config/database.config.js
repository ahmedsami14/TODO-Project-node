const { Sequelize } = require('sequelize');

// Create Sequelize instance
const sequelize = new Sequelize(
  process.env.DB_NAME || 'todo_app',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ MySQL Connected successfully');
    
    // Import models to ensure they're registered
    require('../../modules/auth/models/user.model');
    require('../../modules/todos/models/todo.model');
    
    // Note: In production, use migrations instead of sync
    // Run: npm run migrate
    // Only use sync in development for quick prototyping
    if (process.env.NODE_ENV === 'development' && process.env.USE_SYNC === 'true') {
      console.log('⚠️  Using sync (migrations recommended)');
      await sequelize.sync({ alter: false });
      console.log('✅ Database tables synced');
    }
  } catch (error) {
    console.error('❌ MySQL connection error:', error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };
