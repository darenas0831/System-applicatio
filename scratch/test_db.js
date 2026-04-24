require('dotenv').config({ path: '.env.local' });
const postgres = require('postgres');

async function test() {
  console.log('Testing connection to:', process.env.DB_HOST);
  const sql = postgres({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME,
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    ssl: 'require',
  });

  try {
    const result = await sql`SELECT version()`;
    console.log('Connection successful!');
    console.log(result[0].version);
  } catch (err) {
    console.error('Connection failed:', err);
  } finally {
    await sql.end();
  }
}

test();
