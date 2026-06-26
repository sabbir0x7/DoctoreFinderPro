const { Pool } = require('pg');
require('dotenv').config();

const config = {
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'doctor_finder_pro',
  password: process.env.DB_PASSWORD || 'postgres',
  port: parseInt(process.env.DB_PORT || '5432'),
};

let pool = null;
let isConnected = false;

try {
  pool = new Pool(config);
  
  // Test connection on startup
  pool.query('SELECT NOW()', (err, res) => {
    if (err) {
      console.warn('\x1b[33m%s\x1b[0m', '⚠️  PostgreSQL connection failed. Please ensure the database "doctor_finder_pro" exists and credentials in .env are correct.');
      console.warn('\x1b[33m%s\x1b[0m', `Error Details: ${err.message}`);
    } else {
      console.log('\x1b[32m%s\x1b[0m', '✅ PostgreSQL connected successfully to database: ' + config.database);
      isConnected = true;
      initializeTables();
    }
  });
} catch (e) {
  console.error('Failed to initialize PostgreSQL pool:', e.message);
}

function initializeTables() {
  const createUsersTable = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email VARCHAR(100) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      full_name VARCHAR(100) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  
  pool.query(createUsersTable)
    .then(() => console.log('✅ Users table is ready.'))
    .catch(err => console.error('❌ Error creating users table:', err.message));
}

module.exports = {
  query: (text, params) => {
    if (!pool) {
      throw new Error('Database pool not initialized.');
    }
    return pool.query(text, params);
  },
  isConnected: () => isConnected,
  getPool: () => pool
};
