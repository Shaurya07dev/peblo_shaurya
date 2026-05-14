import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const secretKey = process.env.SESSION_SECRET || 'default-secret-change-me';
const encodedKey = new TextEncoder().encode(secretKey);
const SESSION_COOKIE = 'peblo_session';
const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000; // 7 days

/**
 * Encrypt a payload into a signed JWT token.
 * @param {Object} payload - Data to encode (userId, email, name)
 * @returns {Promise<string>} Signed JWT
 */
export async function encrypt(payload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(encodedKey);
}

/**
 * Decrypt and verify a JWT token.
 * @param {string} token - JWT to verify
 * @returns {Promise<Object|null>} Decoded payload or null
 */
export async function decrypt(token) {
  try {
    const { payload } = await jwtVerify(token, encodedKey, {
      algorithms: ['HS256'],
    });
    return payload;
  } catch {
    return null;
  }
}

/**
 * Create a session cookie for an authenticated user.
 * @param {string} userId
 * @param {string} email
 * @param {string} name
 */
export async function createSession(userId, email, name) {
  const expiresAt = new Date(Date.now() + SESSION_DURATION);
  const session = await encrypt({ userId, email, name, expiresAt: expiresAt.toISOString() });
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    expires: expiresAt,
    sameSite: 'lax',
    path: '/',
  });
}

/**
 * Read and verify the current session from cookies.
 * @returns {Promise<Object|null>} Session payload or null
 */
export async function getSession() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE)?.value;

  if (!sessionCookie) return null;

  const payload = await decrypt(sessionCookie);
  if (!payload) return null;

  // Check expiration
  if (new Date(payload.expiresAt) < new Date()) {
    return null;
  }

  return payload;
}

/**
 * Delete the session cookie (logout).
 */
export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}
