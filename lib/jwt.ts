import { SignJWT, jwtVerify } from 'jose';

export const AUTH_COOKIE_NAME = 'teras_admin_session';

export interface AdminJwtPayload {
  sub: string;
  username: string;
  name: string;
}

function getJwtSecretKey(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error(
      'JWT_SECRET belum diatur di file .env (minimal 16 karakter).'
    );
  }
  return new TextEncoder().encode(secret);
}

export async function signAdminToken(
  payload: AdminJwtPayload
): Promise<string> {
  return new SignJWT({
    username: payload.username,
    name: payload.name,
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getJwtSecretKey());
}

export async function verifyAdminToken(
  token: string
): Promise<AdminJwtPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecretKey());
    if (
      typeof payload.sub === 'string' &&
      typeof payload.username === 'string' &&
      typeof payload.name === 'string'
    ) {
      return {
        sub: payload.sub,
        username: payload.username,
        name: payload.name,
      };
    }
    return null;
  } catch {
    return null;
  }
}