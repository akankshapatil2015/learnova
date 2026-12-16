import "server-only";
import { and, count, desc, eq, ilike, or, type SQL } from "drizzle-orm";
import { getDb } from "@/db";
import { enquiries, enquiryStatus, type EnquiryRow } from "@/db/schema";
import { requireAdmin } from "./dal";

export const STATUSES = enquiryStatus.enumValues;
export type EnquiryStatus = (typeof STATUSES)[number];
export const PAGE_SIZE = 20;

export type EnquiryFilters = { q?: string; status?: EnquiryStatus; page?: number };

/** Only the columns the dashboard shows — never the IP hash. */
const listColumns = {
  id: enquiries.id,
  name: enquiries.name,
  email: enquiries.email,
  company: enquiries.company,
  message: enquiries.message,
  status: enquiries.status,
  createdAt: enquiries.createdAt,
  notifiedAt: enquiries.notifiedAt,
};
export type EnquiryListItem = Pick<EnquiryRow, keyof typeof listColumns>;

/** Escapes LIKE wildcards so a search for "50%" matches the text "50%". */
const likePattern = (text: string) => `%${text.replace(/[\\%_]/g, "\\$&")}%`;

function whereFor({ q, status }: EnquiryFilters): SQL | undefined {
  const conditions: SQL[] = [];
  if (status) conditions.push(eq(enquiries.status, status));
  const search = q?.trim();
  if (search) {
    const pattern = likePattern(search);
    conditions.push(
      or(
        ilike(enquiries.name, pattern),
        ilike(enquiries.email, pattern),
        ilike(enquiries.company, pattern),
        ilike(enquiries.message, pattern),
      )!,
    );
  }
  return conditions.length ? and(...conditions) : undefined;
}

function requireDb() {
  const db = getDb();
  if (!db) throw new Error("DATABASE_URL is not configured");
  return db;
}

export async function listEnquiries(filters: EnquiryFilters) {
  await requireAdmin();
  const db = requireDb();
  const page = Math.max(1, filters.page ?? 1);
  const where = whereFor(filters);

  const [items, [{ total }]] = await Promise.all([
    db
      .select(listColumns)
      .from(enquiries)
      .where(where)
      .orderBy(desc(enquiries.createdAt))
      .limit(PAGE_SIZE)
      .offset((page - 1) * PAGE_SIZE),
    db.select({ total: count() }).from(enquiries).where(where),
  ]);

  return { items, total, page, pageCount: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

/** Number of enquiries per status, for the filter tabs. */
export async function countByStatus(): Promise<Record<EnquiryStatus | "all", number>> {
  await requireAdmin();
  const rows = await requireDb()
    .select({ status: enquiries.status, total: count() })
    .from(enquiries)
    .groupBy(enquiries.status);

  const counts = { all: 0, new: 0, contacted: 0, closed: 0 };
  for (const row of rows) {
    counts[row.status] = row.total;
    counts.all += row.total;
  }
  return counts;
}

export async function setEnquiryStatus(id: string, status: EnquiryStatus): Promise<boolean> {
  await requireAdmin();
  const updated = await requireDb()
    .update(enquiries)
    .set({ status })
    .where(eq(enquiries.id, id))
    .returning({ id: enquiries.id });
  return updated.length === 1;
}

/** Every enquiry matching the filters, for CSV export. */
export async function exportEnquiries(filters: Omit<EnquiryFilters, "page">) {
  await requireAdmin();
  return requireDb().select(listColumns).from(enquiries).where(whereFor(filters)).orderBy(desc(enquiries.createdAt));
}
