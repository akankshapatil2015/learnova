import { describe, expect, it } from "vitest";
import { csvCell, toCsv } from "@/lib/admin/csv";

describe("csvCell", () => {
  it("quotes every cell and doubles inner quotes", () => {
    expect(csvCell('Say "hi", please')).toBe('"Say ""hi"", please"');
  });

  it("writes missing values as empty cells", () => {
    expect(csvCell(null)).toBe('""');
    expect(csvCell(undefined)).toBe('""');
  });

  it.each(["=HYPERLINK(\"http://evil\")", "+1+1", "-2+3", "@SUM(A1)", "\tcmd", "\rcmd"])(
    "neutralises the formula %j",
    (value) => {
      expect(csvCell(value).startsWith(`"'`)).toBe(true);
    },
  );

  it("leaves ordinary text alone", () => {
    expect(csvCell("Acme - Pune")).toBe('"Acme - Pune"');
  });
});

describe("toCsv", () => {
  it("starts with a byte-order mark and uses CRLF line endings", () => {
    expect(toCsv([["a", "b"], ["c", null]])).toBe('\uFEFF"a","b"\r\n"c",""');
  });
});
