import pkg from 'pg';
const { Pool } = pkg;

// Create a connection pool (reusable connections)
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Export for use in routes
export default pool;




