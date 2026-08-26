import { expiredSessionCookie } from "../lib/auth.js";

export default function handler(request, response) {
  response.setHeader("Cache-Control", "no-store");
  if (request.method !== "POST") return response.status(405).json({ ok: false });
  response.setHeader("Set-Cookie", expiredSessionCookie());
  return response.status(200).json({ ok: true });
}

