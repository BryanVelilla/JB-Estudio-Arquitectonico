import { createHmac, timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";

const COOKIE = "jb_admin_session";
const SESSION_SECRET = process.env.ADMIN_SESSION_SECRET ?? "JB-project-admin-session-2026-change-this-secret";

export function verifyCredentials(username: string, password: string) {
  const expectedUser = process.env.ADMIN_USERNAME ?? "JorgeBenitez";
  const expectedPassword = process.env.ADMIN_PASSWORD ?? "JBestudioarquitectonico";
  return safeEqual(username, expectedUser) && safeEqual(password, expectedPassword);
}

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

function signature(payload: string) {
  return createHmac("sha256", SESSION_SECRET).update(payload).digest("base64url");
}

export function createSession() {
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + 1000 * 60 * 60 * 8 })).toString("base64url");
  return `${payload}.${signature(payload)}`;
}

export function isAuthenticated(request: NextRequest) {
  return isSessionValid(request.cookies.get(COOKIE)?.value);
}

export function isSessionValid(token?: string) {
  if (!token) return false;
  const [payload, supplied] = token.split(".");
  if (!payload || !supplied || !safeEqual(signature(payload), supplied)) return false;
  try { return JSON.parse(Buffer.from(payload, "base64url").toString()).exp > Date.now(); } catch { return false; }
}

export const SESSION_COOKIE = COOKIE;
