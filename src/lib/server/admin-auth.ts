import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { adminEnabled, env } from "./config";

const COOKIE = "gf_admin";
const HOURS = 12;

const sign = (payload: string) => createHmac("sha256", env.adminSessionSecret!).update(payload).digest("base64url");

const safeEqual = (a: string, b: string) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

export function passwordMatches(input: string) {
  if (!adminEnabled) return false;
  // Compare HMACs so length differences don't leak through timing.
  return safeEqual(sign(`pw:${input}`), sign(`pw:${env.adminPassword}`));
}

export async function startAdminSession() {
  const expires = Date.now() + HOURS * 3_600_000;
  const payload = `admin.${expires}`;
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: HOURS * 3600,
  });
}

export async function endAdminSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  if (!adminEnabled) return false;
  const value = (await cookies()).get(COOKIE)?.value ?? "";
  const [role, expires, mac] = value.split(".");
  if (role !== "admin" || !expires || !mac) return false;
  if (!safeEqual(mac, sign(`${role}.${expires}`))) return false;
  return Number(expires) > Date.now();
}

/** Use at the top of every admin page, action and route. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
