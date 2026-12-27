/**
 * Quotes a CSV cell. Cells starting with = + - @ (or tab/CR) are prefixed with
 * an apostrophe so spreadsheet apps don't execute visitor-supplied text as a
 * formula (CSV injection).
 */
export function csvCell(value: string | null | undefined): string {
  let text = value ?? "";
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

/**
 * Builds a CSV document with Windows line endings and a UTF-8 byte-order mark,
 * which makes Excel read non-English names correctly.
 */
export function toCsv(rows: (string | null | undefined)[][]): string {
  return "\uFEFF" + rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
}
