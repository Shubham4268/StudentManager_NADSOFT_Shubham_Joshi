import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

const initDB = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS students (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                age INTEGER,
                class VARCHAR(20)
            );
        `);
        await pool.query('ALTER TABLE students ADD COLUMN IF NOT EXISTS class VARCHAR(20);');
        await pool.query(`
            CREATE TABLE IF NOT EXISTS marks (
                id SERIAL PRIMARY KEY,
                student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
                subject VARCHAR(255) NOT NULL,
                score INTEGER NOT NULL
            );
        `);
        console.log("Database initialization successful");
    } catch (err) {
        console.error("Failed to initialize database tables:", err);
    }
};

initDB();

export default pool;