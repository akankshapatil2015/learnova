import { toCsv } from "@/lib/admin/csv";
import { exportEnquiries } from "@/lib/admin/enquiries";
import { parseFilters } from "@/lib/admin/filters";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const { q, status } = parseFilters(Object.fromEntries(searchParams));

  // Redirects to /admin/login when there's no admin session.
  const rows = await exportEnquiries({ q, status });

  const csv = toCsv([
    ["Received (UTC)", "Name", "Email", "Company", "Message", "Status", "Notified (UTC)", "ID"],
    ...rows.map((row) => [
      row.createdAt.toISOString(),
      row.name,
      row.email,
      row.company,
      row.message,
      row.status,
      row.notifiedAt?.toISOString(),
      row.id,
    ]),
  ]);

  const date = new Date().toISOString().slice(0, 10);
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="learnova-enquiries-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
