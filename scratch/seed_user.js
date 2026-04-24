const bcrypt = require('bcryptjs');
const postgres = require('postgres');

const sql = postgres({
  host: 'aws-1-us-east-2.pooler.supabase.com',
  port: 6543,
  database: 'postgres',
  user: 'postgres.vqqgalovsvboohnfoqwp',
  password: '*@EYeY2C$qR$rcgKcv^j',
  ssl: 'require',
});

async function seed() {
  const username = 'tecnico1';
  const password = 'flured595256'; 
  const hash = await bcrypt.hash(password, 10);
  
  try {
    // Primero intentamos insertar el nuevo técnico
    await sql`
      INSERT INTO technicians (name, username, password_hash, role)
      VALUES ('Técnico de Campo', ${username}, ${hash}, 'tech')
      ON CONFLICT (username) DO UPDATE 
      SET password_hash = ${hash}, name = 'Técnico de Campo'
    `;
    
    // Opcional: Eliminar el admin anterior si se desea, o dejarlo
    // await sql`DELETE FROM technicians WHERE username = 'admin'`;

    console.log('--- USUARIO ACTUALIZADO ---');
    console.log('Usuario:', username);
    console.log('Contraseña:', password);
    console.log('---------------------------');
  } catch (err) {
    console.error('Seed error:', err);
  } finally {
    await sql.end();
  }
}

seed();
