import { authConfigured, createSession, sessionCookie, validCredentials } from "../lib/auth.js";

const attempts = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 8;

function clientKey(request) {
  return request.headers["x-forwarded-for"]?.split(",")[0]?.trim() || "unknown";
}

function rateLimited(key) {
  const now = Date.now();
  const recent = (attempts.get(key) || []).filter((timestamp) => now - timestamp < WINDOW_MS);
  recent.push(now);
  attempts.set(key, recent);
  return recent.length > MAX_ATTEMPTS;
}

export default function handler(request, response) {
  response.setHeader("Cache-Control", "no-store");
  if (request.method !== "POST") return response.status(405).json({ error: "Método no permitido." });
  if (!authConfigured()) return response.status(503).json({ error: "El acceso todavía no está configurado." });

  const key = clientKey(request);
  if (rateLimited(key)) return response.status(429).json({ error: "Demasiados intentos. Espera diez minutos." });

  let body;
  try {
    body = typeof request.body === "string" ? JSON.parse(request.body || "{}") : request.body || {};
  } catch {
    return response.status(400).json({ error: "Solicitud inválida." });
  }
  const username = String(body.username || "").trim();
  const password = String(body.password || "");

  if (!validCredentials(username, password)) {
    return response.status(401).json({ error: "La puerta no reconoce esas credenciales." });
  }

  attempts.delete(key);
  response.setHeader("Set-Cookie", sessionCookie(createSession(username)));
  return response.status(200).json({ ok: true, name: "Cristian" });
}
