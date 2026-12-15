import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { isAdminEmail } from "@/lib/env";

export type AdminUser = { name: string; email: string; image: string | null };

/**
 * The signed-in admin, or null. Checks the allow-list on every call, so
 * removing an email from ADMIN_EMAILS revokes access immediately, even for
 * existing sessions. Memoised per request with React's cache().
 */
export const getAdmin = cache(async (): Promise<AdminUser | null> => {
  // Read the request first, so admin pages are always rendered per request
  // and never prerendered at build time, whatever the configuration.
  const requestHeaders = await headers();
  if (!auth) return null;
  const session = await auth.api.getSession({ headers: requestHeaders });
  if (!session || !isAdminEmail(session.user.email)) return null;
  const { name, email, image } = session.user;
  return { name, email, image: image ?? null };
});

/**
 * Gate for every admin page, Server Action and Route Handler.
 * Data functions call this themselves, so no caller can forget the check.
 */
export async function requireAdmin(): Promise<AdminUser> {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
