import { createHmac, timingSafeEqual } from "node:crypto";

export type Role = "admin" | "cashier" | "vet" | "customer";

export interface SessionPayload {
  userId: string;
  name: string;
  email: string;
  role: Role;
  exp: number;
}

const DEFAULT_DEV_SECRET = "huellaviva-local-dev-secret-change-in-production";

function getSecret(): string {
  return process.env.AUTH_SECRET || DEFAULT_DEV_SECRET;
}

export function signSession(payload: Omit<SessionPayload, "exp">, ttlSeconds = 60 * 60 * 24): string {
  const fullPayload: SessionPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const encoded = Buffer.from(JSON.stringify(fullPayload)).toString("base64url");
  const sig = createHmac("sha256", getSecret()).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySession(token: string | undefined): SessionPayload | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expected = createHmac("sha256", getSecret()).update(encoded).digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as SessionPayload;
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function hasRole(session: SessionPayload | null, allowed: Role[]): boolean {
  if (!session) return false;
  return allowed.includes(session.role);
}
