// Statuses come from the schema rather than ./enquiries, which is server-only,
// so this module stays importable in unit tests.
import { enquiryStatus } from "@/db/schema";
import type { EnquiryFilters, EnquiryStatus } from "./enquiries";

const STATUSES = enquiryStatus.enumValues;

type SearchParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

/** Reads dashboard filters from the URL, ignoring anything malformed. */
export function parseFilters(params: SearchParams): EnquiryFilters {
  const q = first(params.q)?.trim().slice(0, 100) || undefined;
  const rawStatus = first(params.status);
  const status = STATUSES.includes(rawStatus as EnquiryStatus) ? (rawStatus as EnquiryStatus) : undefined;
  const page = Number.parseInt(first(params.page) ?? "", 10);
  return { q, status, page: Number.isFinite(page) && page > 0 ? page : 1 };
}

/** Builds a dashboard URL, keeping current filters unless overridden. */
export function filtersHref(base: string, filters: EnquiryFilters, overrides: Partial<EnquiryFilters> = {}) {
  const merged = { ...filters, ...overrides };
  const params = new URLSearchParams();
  if (merged.q) params.set("q", merged.q);
  if (merged.status) params.set("status", merged.status);
  if (merged.page && merged.page > 1) params.set("page", String(merged.page));
  const query = params.toString();
  return query ? `${base}?${query}` : base;
}
