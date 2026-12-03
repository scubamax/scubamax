import "server-only";
import crypto from "node:crypto";
import { cookies } from "next/headers";
import { getStore } from "@/lib/store";
import type { PublicUser, Role, User } from "@/lib/types";

const COOKIE = "bb_session";
const MAX_AGE = 60 * 60 * 12; // 12 saat – çocuk kullanıcılar için kısa oturum

function secret(): string {
  const s = process.env.AUTH_SECRET;
  if (s && s.length >= 16) return s;
  if (process.env.NODE_ENV === "production") {
    throw new Error("AUTH_SECRET ortam değişkeni (en az 16 karakter) üretimde zorunludur.");
  }
  return "gelistirme-icin-guvensiz-anahtar-degistirin";
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [alg, salt, hash] = stored.split("$");
  if (alg !== "scrypt" || !salt || !hash) return false;
  const test = crypto.scryptSync(password, salt, 64);
  const known = Buffer.from(hash, "hex");
  return known.length === test.length && crypto.timingSafeEqual(known, test);
}

export function sign(payload: object): string {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const mac = crypto.createHmac("sha256", secret()).update(body).digest("base64url");
  return `${body}.${mac}`;
}

export function verify<T>(token: string | undefined): T | null {
  if (!token) return null;
  const [body, mac] = token.split(".");
  if (!body || !mac) return null;
  const expected = crypto.createHmac("sha256", secret()).update(body).digest("base64url");
  const a = Buffer.from(mac);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    return JSON.parse(Buffer.from(body, "base64url").toString()) as T;
  } catch {
    return null;
  }
}

interface Session {
  uid: string;
  exp: number;
}

export async function createSession(user: User) {
  const jar = await cookies();
  jar.set(COOKIE, sign({ uid: user.id, exp: Date.now() + MAX_AGE * 1000 } satisfies Session), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

export function toPublic(u: User): PublicUser {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { passwordHash, ...rest } = u;
  return rest;
}

export async function currentUser(): Promise<PublicUser | null> {
  const s = verify<Session>((await cookies()).get(COOKIE)?.value);
  if (!s || s.exp < Date.now()) return null;
  const u = await getStore().getUser(s.uid);
  return u ? toPublic(u) : null;
}

export async function requireRole(...roles: Role[]): Promise<PublicUser | null> {
  const u = await currentUser();
  return u && roles.includes(u.role) ? u : null;
}

export function newId(prefix = ""): string {
  return prefix + crypto.randomUUID();
}
