import "server-only";
import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { SESSION_COOKIE, validSession } from "@/lib/proposals/auth";
import { businessPath } from "./model";

export const businessCookie = "sc_business_owner";
export const businessCookieOptions = {
  httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: businessPath,
} as const;

function connection() {
  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.BUSINESS_SUITE_SUPABASE_PUBLISHABLE_KEY;
  if (!rawUrl || !key || /\s/.test(key) || key.startsWith("sb_secret_")) return null;
  try {
    const url = new URL(rawUrl);
    const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    if ((url.protocol !== "https:" && !(loopback && url.protocol === "http:")) || url.username || url.password || url.pathname !== "/" || url.search || url.hash)
      return null;
    // Legacy JWT keys must also be the restricted anon key.
    if (!key.startsWith("sb_publishable_")) {
      const payload = JSON.parse(Buffer.from(key.split(".")[1] ?? "", "base64url").toString("utf8"));
      if (payload.role !== "anon") return null;
    }
    return { origin: url.origin, key };
  } catch { return null; }
}

export function businessConfigured() { return connection() !== null; }

export function intakeConfig() {
  const secret = process.env.BUSINESS_SUITE_INTAKE_SECRET;
  const privacyUrl = process.env.BUSINESS_SUITE_PRIVACY_URL;
  const privacyVersion = process.env.BUSINESS_SUITE_PRIVACY_VERSION;
  const rawOrigin = process.env.BUSINESS_SUITE_ORIGIN;
  if (!businessConfigured() || !secret || !/^[0-9a-f]{64}$/.test(secret) ||
      !privacyUrl || !/^\/[a-z0-9][a-z0-9/._-]*$/i.test(privacyUrl) ||
      !privacyVersion || privacyVersion.length > 100 || !rawOrigin) return null;
  try {
    const origin = new URL(rawOrigin);
    if (origin.origin !== rawOrigin || (origin.protocol !== "https:" && !["localhost", "127.0.0.1", "[::1]"].includes(origin.hostname))) return null;
    return { secret, privacyUrl, privacyVersion, origin: origin.origin };
  } catch { return null; }
}

export class BusinessError extends Error {
  constructor(public readonly status: number) {
    super("La operación de Business Suite no está disponible.");
  }
}

export async function businessRequest<T>(path: string, token?: string, init?: RequestInit): Promise<T> {
  const config = connection();
  if (!config) throw new BusinessError(503);
  const headers = new Headers(init?.headers);
  headers.set("apikey", config.key);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (init?.body) headers.set("Content-Type", "application/json");
  if (path.startsWith("/rest/v1/")) {
    headers.set("Accept-Profile", "business_suite");
    headers.set("Content-Profile", "business_suite");
  }
  let response: Response;
  try {
    response = await fetch(config.origin + path, {
      ...init, headers, cache: "no-store", redirect: "error", signal: AbortSignal.timeout(8000),
    });
  } catch {
    throw new BusinessError(503);
  }
  if (!response.ok) throw new BusinessError(response.status);
  const body = await response.text();
  return body ? JSON.parse(body) as T : undefined as T;
}

export async function privateSession() {
  const jar = await cookies();
  const shared = jar.get(SESSION_COOKIE)?.value;
  if (!shared || !(await validSession(shared))) return null;
  const binding = createHash("sha256").update(shared).digest("base64url");
  const saved = jar.get(businessCookie)?.value;
  return { binding, token: saved?.startsWith(`${binding}.`) ? saved.slice(binding.length + 1) : undefined };
}

export function signedToken(value: unknown): value is string {
  return typeof value === "string" && value.length < 3800 && /^[\w-]+\.[\w-]+\.[\w-]+$/.test(value);
}

export async function isBusinessOwner(token: string | undefined) {
  if (!signedToken(token)) return false;
  try {
    return await businessRequest<boolean>("/rest/v1/rpc/is_owner", token) === true;
  } catch (error) {
    if (error instanceof BusinessError && [401, 403].includes(error.status)) return false;
    throw error;
  }
}

export async function boundedBody(request: Request, limit: number) {
  if (Number(request.headers.get("content-length")) > limit) throw new BusinessError(413);
  const reader = request.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) {
        await reader.cancel();
        throw new BusinessError(413);
      }
      chunks.push(value);
    }
    return Buffer.concat(chunks).toString("utf8");
  } finally { reader.releaseLock(); }
}
