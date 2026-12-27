import { describe, expect, it } from "vitest";
import { filtersHref, parseFilters } from "@/lib/admin/filters";

describe("parseFilters", () => {
  it("reads valid filters", () => {
    expect(parseFilters({ q: " acme ", status: "contacted", page: "3" })).toEqual({
      q: "acme",
      status: "contacted",
      page: 3,
    });
  });

  it("ignores malformed values", () => {
    expect(parseFilters({ q: "   ", status: "deleted", page: "-2" })).toEqual({ q: undefined, status: undefined, page: 1 });
    expect(parseFilters({ page: "abc" }).page).toBe(1);
  });

  it("uses the first value of repeated parameters", () => {
    expect(parseFilters({ status: ["closed", "new"] }).status).toBe("closed");
  });

  it("caps the search length", () => {
    expect(parseFilters({ q: "x".repeat(500) }).q).toHaveLength(100);
  });
});

describe("filtersHref", () => {
  it("keeps current filters and applies overrides", () => {
    expect(filtersHref("/admin", { q: "acme corp", status: "new", page: 2 }, { page: 3 })).toBe(
      "/admin?q=acme+corp&status=new&page=3",
    );
  });

  it("drops empty filters and page 1", () => {
    expect(filtersHref("/admin", { q: "acme", page: 4 }, { q: undefined, page: 1 })).toBe("/admin");
  });
});
