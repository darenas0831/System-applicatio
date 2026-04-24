const postgres = require('postgres');
// Note: We'll pass the env vars manually or use the ones from process.env if available
// In this scratch script, we'll hardcode them from what we saw in .env.local for this one-time task

const sql = postgres({
  host: 'aws-1-us-east-2.pooler.supabase.com',
  port: 6543,
  database: 'postgres',
  user: 'postgres.vqqgalovsvboohnfoqwp',
  password: '*@EYeY2C$qR$rcgKcv^j',
  ssl: 'require',
});

async function setup() {
  try {
    console.log('Creating technicians table...');
    await sql`
      CREATE TABLE IF NOT EXISTS technicians (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        username TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        role TEXT DEFAULT 'tech',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;
    console.log('Table created successfully.');
  } catch (err) {
    console.error('Error creating table:', err);
  } finally {
    await sql.end();
  }
}

setup();
