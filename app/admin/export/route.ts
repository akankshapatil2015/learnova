import { exportEnquiries } from "@/lib/admin/enquiries";
import { parseFilters } from "@/lib/admin/filters";

/**
 * Quotes a CSV cell. Cells starting with = + - @ (or tab/CR) are prefixed with
 * an apostrophe so spreadsheet apps don't execute visitor-supplied text as a
 * formula (CSV injection).
 */
function csvCell(value: string | null | undefined): string {
  let text = value ?? "";
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const { q, status } = parseFilters(Object.fromEntries(searchParams));

  // Redirects to /admin/login when there's no admin session.
  const rows = await exportEnquiries({ q, status });

  const header = ["Received (UTC)", "Name", "Email", "Company", "Message", "Status", "Notified (UTC)", "ID"];
  const lines = [
    header.map(csvCell).join(","),
    ...rows.map((row) =>
      [
        row.createdAt.toISOString(),
        row.name,
        row.email,
        row.company,
        row.message,
        row.status,
        row.notifiedAt?.toISOString(),
        row.id,
      ]
        .map(csvCell)
        .join(","),
    ),
  ];

  const date = new Date().toISOString().slice(0, 10);
  // A UTF-8 byte-order mark makes Excel read non-English names correctly.
  return new Response("﻿" + lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="learnova-enquiries-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
