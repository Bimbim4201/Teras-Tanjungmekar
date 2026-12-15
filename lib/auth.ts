import { cookies } from 'next/headers';
import { AUTH_COOKIE_NAME, verifyAdminToken } from './jwt';

export interface AdminSession {
  id: string;
  username: string;
  name: string;
}

export async function getAdminSession(): Promise<AdminSession | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
    if (!token) return null;

    const payload = await verifyAdminToken(token);
    if (!payload) return null;

    return {
      id: payload.sub,
      username: payload.username,
      name: payload.name,
    };
  } catch {
    return null;
  }
}