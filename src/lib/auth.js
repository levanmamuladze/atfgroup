import { cookies } from 'next/headers';

const COOKIE_NAME = 'atf_admin_session';

export function createToken() {
  const secret = process.env.ADMIN_SECRET || 'dev-secret';
  // Simple hash-based token
  const payload = `admin:${secret}:${Date.now()}`;
  return Buffer.from(payload).toString('base64');
}

export function verifyToken(token) {
  if (!token) return false;
  try {
    const decoded = Buffer.from(token, 'base64').toString('utf-8');
    const secret = process.env.ADMIN_SECRET || 'dev-secret';
    return decoded.includes(secret);
  } catch {
    return false;
  }
}

export async function isAuthenticated() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  return verifyToken(token);
}

export function checkPassword(password) {
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
  return password === adminPassword;
}

export { COOKIE_NAME };
