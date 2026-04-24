require('dotenv').config({ path: '.env.local' });
const postgres = require('postgres');

async function checkTables() {
  const sql = postgres({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME,
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    ssl: 'require',
  });

  try {
    const tables = await sql`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `;
    console.log('Tables found:', tables.map(t => t.table_name));
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await sql.end();
  }
}

checkTables();
