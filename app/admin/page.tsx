import Link from "next/link";
import { Download, Search } from "lucide-react";
import { updateEnquiryStatus } from "./actions";
import { requireAdmin } from "@/lib/admin/dal";
import { countByStatus, listEnquiries, STATUSES, type EnquiryListItem, type EnquiryStatus } from "@/lib/admin/enquiries";
import { filtersHref, parseFilters } from "@/lib/admin/filters";
import { cn } from "@/lib/utils";

const STATUS_LABEL: Record<EnquiryStatus, string> = { new: "New", contacted: "Contacted", closed: "Closed" };
const STATUS_STYLE: Record<EnquiryStatus, string> = {
  new: "bg-brand-50 text-brand-700 ring-brand-200",
  contacted: "bg-amber-50 text-amber-800 ring-amber-200",
  closed: "bg-slate-100 text-slate-700 ring-slate-200",
};

const formatDate = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

export default async function AdminDashboard({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdmin();
  const filters = parseFilters(await searchParams);
  const [{ items, total, page, pageCount }, counts] = await Promise.all([listEnquiries(filters), countByStatus()]);

  const tabs: { label: string; status?: EnquiryStatus; count: number }[] = [
    { label: "All", count: counts.all },
    ...STATUSES.map((status) => ({ label: STATUS_LABEL[status], status, count: counts[status] })),
  ];

  return (
    <div className="section-shell py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">Enquiries</h1>
          <p className="mt-1 text-slate-600">
            {total} {total === 1 ? "enquiry" : "enquiries"}
            {filters.q && <> matching “{filters.q}”</>}
          </p>
        </div>
        <a
          href={filtersHref("/admin/export", { q: filters.q, status: filters.status })}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-400"
        >
          <Download size={16} aria-hidden /> Export CSV
        </a>
      </div>

      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label="Filter by status" className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const active = tab.status === filters.status;
            return (
              <Link
                key={tab.label}
                href={filtersHref("/admin", filters, { status: tab.status, page: 1 })}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition",
                  active ? "bg-slate-900 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-slate-300",
                )}
              >
                {tab.label} <span className={active ? "text-slate-300" : "text-slate-500"}>{tab.count}</span>
              </Link>
            );
          })}
        </nav>

        <form role="search" action="/admin" className="flex gap-2">
          {filters.status && <input type="hidden" name="status" value={filters.status} />}
          <label htmlFor="admin-search" className="sr-only">
            Search enquiries
          </label>
          <input
            id="admin-search"
            name="q"
            type="search"
            defaultValue={filters.q}
            placeholder="Search name, email, company…"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus-visible:border-brand-600 focus-visible:ring-2 focus-visible:ring-brand-600/30 lg:w-80"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
          >
            <Search size={16} aria-hidden /> Search
          </button>
        </form>
      </div>

      {items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <p className="font-semibold text-slate-900">No enquiries {filters.q || filters.status ? "match these filters" : "yet"}</p>
          <p className="mt-1 text-sm text-slate-600">
            {filters.q || filters.status ? (
              <Link href="/admin" className="font-semibold text-brand-700 hover:underline">
                Clear filters
              </Link>
            ) : (
              "New enquiries from the website appear here."
            )}
          </p>
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[900px] text-left text-sm">
            <caption className="sr-only">Enquiries, newest first</caption>
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-600">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">Received</th>
                <th scope="col" className="px-5 py-3 font-semibold">Contact</th>
                <th scope="col" className="px-5 py-3 font-semibold">Message</th>
                <th scope="col" className="px-5 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((enquiry) => (
                <EnquiryRow key={enquiry.id} enquiry={enquiry} />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {pageCount > 1 && (
        <nav aria-label="Pagination" className="mt-6 flex items-center justify-between text-sm">
          <PageLink href={filtersHref("/admin", filters, { page: page - 1 })} disabled={page <= 1}>
            ← Previous
          </PageLink>
          <span className="text-slate-600">
            Page {page} of {pageCount}
          </span>
          <PageLink href={filtersHref("/admin", filters, { page: page + 1 })} disabled={page >= pageCount}>
            Next →
          </PageLink>
        </nav>
      )}
    </div>
  );
}

function EnquiryRow({ enquiry }: { enquiry: EnquiryListItem }) {
  const selectId = `status-${enquiry.id}`;
  return (
    <tr className="align-top">
      <td className="whitespace-nowrap px-5 py-4 text-slate-600">
        <time dateTime={enquiry.createdAt.toISOString()}>{formatDate.format(enquiry.createdAt)}</time>
        {!enquiry.notifiedAt && (
          <span className="mt-1 block text-xs font-semibold text-amber-700" title="The notification email was not sent">
            Not emailed
          </span>
        )}
      </td>
      <td className="px-5 py-4">
        <p className="font-semibold text-slate-950">{enquiry.name}</p>
        <a href={`mailto:${enquiry.email}`} className="text-brand-700 hover:underline">
          {enquiry.email}
        </a>
        <p className="text-slate-600">{enquiry.company}</p>
      </td>
      <td className="max-w-md px-5 py-4 text-slate-700">
        {enquiry.message ? (
          <p className="line-clamp-3 whitespace-pre-line" title={enquiry.message}>
            {enquiry.message}
          </p>
        ) : (
          <span className="text-slate-400">—</span>
        )}
      </td>
      <td className="px-5 py-4">
        {/* A plain form, so changing status works even without JavaScript. */}
        <form action={updateEnquiryStatus} className="flex items-center gap-2">
          <input type="hidden" name="id" value={enquiry.id} />
          <label htmlFor={selectId} className="sr-only">
            Status for {enquiry.name}
          </label>
          <select
            id={selectId}
            name="status"
            defaultValue={enquiry.status}
            className={cn("rounded-lg px-2.5 py-1.5 text-sm font-semibold ring-1 ring-inset", STATUS_STYLE[enquiry.status])}
          >
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {STATUS_LABEL[status]}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Save
          </button>
        </form>
      </td>
    </tr>
  );
}

function PageLink({ href, disabled, children }: { href: string; disabled: boolean; children: React.ReactNode }) {
  if (disabled) return <span className="px-3 py-2 text-slate-400">{children}</span>;
  return (
    <Link href={href} className="rounded-lg px-3 py-2 font-semibold text-brand-700 hover:bg-brand-50">
      {children}
    </Link>
  );
}
