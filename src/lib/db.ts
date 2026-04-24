
import postgres from 'postgres';

const sql = process.env.DATABASE_URL 
  ? postgres(process.env.DATABASE_URL, { ssl: 'require' })
  : postgres({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT) || 5432,
      database: process.env.DB_NAME,
      user: process.env.DB_USER,
      password: process.env.DB_PASS,
      ssl: 'require',
    });

export default sql;


