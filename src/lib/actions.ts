'use server';

import { redirect } from 'next/navigation';
import sql from './db';
import bcrypt from 'bcryptjs';
import { login, logout } from './auth';

export async function authenticate(prevState: string | undefined, formData: FormData) {
  try {
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;

    if (!username || !password) {
      return 'Por favor, rellena todos los campos.';
    }

    const users = await sql`
      SELECT * FROM technicians WHERE username = ${username}
    `;

    const user = users[0];

    if (!user) {
      return 'Usuario o contraseña incorrectos.';
    }

    const passwordsMatch = await bcrypt.compare(password, user.password_hash);

    if (!passwordsMatch) {
      return 'Usuario o contraseña incorrectos.';
    }

    await login({
      id: user.id,
      username: user.username,
      name: user.name,
      role: user.role,
    });
    
  } catch (error) {
    console.error('Auth error:', error);
    return 'Error al iniciar sesión.';
  }

  redirect('/');
}

export async function handleLogout() {
  await logout();
  redirect('/login');
}
