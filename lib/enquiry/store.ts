import "server-only";
import { and, count, eq, gt } from "drizzle-orm";
import { getDb } from "@/db";
import { enquiries } from "@/db/schema";
import type { Enquiry } from "./schema";

/** At most this many enquiries per visitor within the window. */
export const RATE_LIMIT = { max: 5, windowMs: 60 * 60 * 1000 } as const;

/**
 * Persists a validated enquiry.
 *
 * Without a database (local development) it only logs a reference and the
 * company — never the person's name or email — so the form still works.
 */
export async function saveEnquiry(enquiry: Enquiry, ipHash: string | null): Promise<{ id: string; stored: boolean }> {
  const db = getDb();

  if (!db) {
    const id = crypto.randomUUID();
    console.info("[enquiry] received (no DATABASE_URL, not stored)", { id, company: enquiry.company });
    return { id, stored: false };
  }

  const [row] = await db
    .insert(enquiries)
    .values({ ...enquiry, message: enquiry.message ?? null, ipHash })
    .returning({ id: enquiries.id });

  return { id: row.id, stored: true };
}

/** True when this visitor has already sent the maximum number of enquiries in the window. */
export async function isRateLimited(ipHash: string): Promise<boolean> {
  const db = getDb();
  if (!db) return false;

  const since = new Date(Date.now() - RATE_LIMIT.windowMs);
  const [{ total }] = await db
    .select({ total: count() })
    .from(enquiries)
    .where(and(eq(enquiries.ipHash, ipHash), gt(enquiries.createdAt, since)));

  return total >= RATE_LIMIT.max;
}

/** Records that the team has been notified, so unnotified enquiries can be found and followed up. */
export async function markNotified(id: string): Promise<void> {
  const db = getDb();
  if (!db) return;
  await db.update(enquiries).set({ notifiedAt: new Date() }).where(eq(enquiries.id, id));
}
