import { readSession } from "../lib/auth.js";

export default function handler(request, response) {
  response.setHeader("Cache-Control", "no-store");
  if (request.method !== "GET") return response.status(405).json({ authenticated: false });
  const session = readSession(request.headers.cookie || "");
  return session
    ? response.status(200).json({ authenticated: true, name: "Cristian" })
    : response.status(401).json({ authenticated: false });
}

