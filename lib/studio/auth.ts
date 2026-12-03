import "server-only";
import { cookies } from "next/headers";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { studioDb, StudioError } from "./store";

const cookieName = "chithrika_studio";
const eightHours = 8 * 60 * 60;
const hash = (value: string) => createHash("sha256").update(value).digest();
function sessionDigest(token: string) {
  return hash(`${token}:${process.env.STUDIO_ADMIN_PASSWORD}`).toString("hex");
}

export async function isSignedIn() {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token || !process.env.STUDIO_ADMIN_PASSWORD) return false;
  const db = await studioDb();
  return Boolean(await db.prepare("SELECT 1 FROM studio_sessions WHERE digest = ? AND expires > ?")
    .bind(sessionDigest(token), Date.now()).first());
}

export async function signIn(password: unknown, req: Request) {
  const expected = process.env.STUDIO_ADMIN_PASSWORD;
  if (!expected || expected.length < 16) throw new StudioError("The studio owner needs to configure dashboard sign-in.", 503);
  const db = await studioDb();
  const now = Date.now();
  const window = 15 * 60 * 1000;
  const end = (Math.floor(now / window) + 1) * window;
  const bucket = hash(`${req.headers.get("cf-connecting-ip") ?? "local"}:${end}`).toString("hex");
  await db.prepare("DELETE FROM studio_attempts WHERE expires <= ?").bind(now).run();
  const attempt = await db.prepare("INSERT INTO studio_attempts VALUES (?,1,?) ON CONFLICT(bucket) DO UPDATE SET count = count + 1 RETURNING count")
    .bind(bucket, end).first<{count: number}>();
  if (!attempt || attempt.count > 12) throw new StudioError("Too many sign-in attempts. Try again in 15 minutes.", 429);
  if (typeof password !== "string" || !timingSafeEqual(hash(password), hash(expected))) throw new StudioError("Check your studio password and try again.", 401);
  await db.prepare("DELETE FROM studio_sessions WHERE expires <= ?").bind(now).run();
  const token = randomBytes(32).toString("base64url");
  await db.prepare("INSERT INTO studio_sessions VALUES (?,?)").bind(sessionDigest(token), now + eightHours * 1000).run();
  (await cookies()).set(cookieName, token, {
    httpOnly: true, sameSite: "strict", secure: req.headers.get("origin")?.startsWith("https://") === true, path: "/", maxAge: eightHours,
  });
}

export async function signOut() {
  const jar = await cookies();
  const token = jar.get(cookieName)?.value;
  if (token) await (await studioDb()).prepare("DELETE FROM studio_sessions WHERE digest = ?").bind(sessionDigest(token)).run();
  jar.delete(cookieName);
}
