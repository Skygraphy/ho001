import { SignJWT, jwtVerify } from 'jose';
import { JWT_SECRET } from '$env/static/private';
import type { Cookies } from '@sveltejs/kit';

const secret = new TextEncoder().encode(JWT_SECRET);
const COOKIE_NAME = 'admin_session';

export async function createSession(userId: string): Promise<string> {
	return new SignJWT({ sub: userId })
		.setProtectedHeader({ alg: 'HS256' })
		.setExpirationTime('24h')
		.setIssuedAt()
		.sign(secret);
}

export async function verifySession(token: string): Promise<string | null> {
	try {
		const { payload } = await jwtVerify(token, secret);
		return payload.sub ?? null;
	} catch {
		return null;
	}
}

export async function getAdminFromCookies(cookies: Cookies): Promise<string | null> {
	const token = cookies.get(COOKIE_NAME);
	if (!token) return null;
	return verifySession(token);
}

export function setSessionCookie(cookies: Cookies, token: string): void {
	cookies.set(COOKIE_NAME, token, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: process.env.NODE_ENV === 'production',
		maxAge: 60 * 60 * 24
	});
}

export function clearSessionCookie(cookies: Cookies): void {
	cookies.delete(COOKIE_NAME, { path: '/' });
}
