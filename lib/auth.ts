import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import type { NextResponse } from "next/server";

const COOKIE_NAME = "session";

function getJwtSecretKey() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET não configurado");
  return new TextEncoder().encode(secret);
}

export async function hashPassword(password: string) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export async function signSession(payload: { userId: string; email: string }) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getJwtSecretKey());
}

export async function verifySession(token: string) {
  const { payload } = await jwtVerify(token, getJwtSecretKey());
  return payload as { userId: string; email: string };
}

/**
 * ✅ Para setar cookie em Route Handlers (App Router):
 * const res = NextResponse.json(...)
 * setSessionCookie(res, token)
 */
export function setSessionCookie(res: NextResponse, token: string) {
  res.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

/**
 * ✅ Para limpar cookie em Route Handlers
 */
export function clearSessionCookie(res: NextResponse) {
  res.cookies.set(COOKIE_NAME, "", { path: "/", maxAge: 0 });
}

/**
 * ✅ Para ler cookie (Server Components / Route Handlers)
 * Obs: aqui NÃO usamos .set, só leitura
 */
export async function getSessionCookie() {
  const store = await cookies();
  return store.get(COOKIE_NAME)?.value;
}
