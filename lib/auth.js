import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "anime_critic_session";
const SESSION_SECONDS = 60 * 60 * 12;

function safeEqual(left, right) {
  const leftBuffer = Buffer.from(String(left));
  const rightBuffer = Buffer.from(String(right));
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

function passwordHash(password) {
  return createHash("sha256").update(String(password)).digest("hex");
}

function sign(payload) {
  return createHmac("sha256", process.env.SESSION_SECRET || "").update(payload).digest("base64url");
}

export function authConfigured() {
  return Boolean(
    process.env.GAME_USERNAME &&
    process.env.GAME_PASSWORD_HASH &&
    process.env.SESSION_SECRET &&
    process.env.SESSION_SECRET.length >= 32,
  );
}

export function validCredentials(username, password) {
  if (!authConfigured()) return false;
  return safeEqual(username, process.env.GAME_USERNAME) &&
    safeEqual(passwordHash(password), process.env.GAME_PASSWORD_HASH);
}

export function createSession(username) {
  const payload = Buffer.from(
    JSON.stringify({
      sub: username,
      exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS,
    }),
  ).toString("base64url");

  return `${payload}.${sign(payload)}`;
}

export function readSession(cookieHeader = "") {
  if (!authConfigured()) return null;
  const rawCookie = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${SESSION_COOKIE}=`));

  if (!rawCookie) return null;
  const token = rawCookie.slice(SESSION_COOKIE.length + 1);
  const [payload, signature] = token.split(".");
  if (!payload || !signature || !safeEqual(signature, sign(payload))) return null;

  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!session.sub || !session.exp || session.exp <= Math.floor(Date.now() / 1000)) return null;
    return session;
  } catch {
    return null;
  }
}

export function sessionCookie(token) {
  return `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_SECONDS}`;
}

export function expiredSessionCookie() {
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;
}

