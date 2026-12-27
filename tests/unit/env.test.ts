import { describe, expect, it } from "vitest";
import { parseEnv } from "@/lib/env";

const admin = {
  DATABASE_URL: "postgres://user:pass@db.example/app",
  IP_HASH_SECRET: "x".repeat(32),
  BETTER_AUTH_SECRET: "y".repeat(32),
  BETTER_AUTH_URL: "http://localhost:3000",
  GITHUB_CLIENT_ID: "id",
  GITHUB_CLIENT_SECRET: "secret",
  ADMIN_EMAILS: " Owner@Example.com, second@example.com ,",
};

describe("parseEnv", () => {
  it("runs with nothing configured", () => {
    expect(parseEnv({})).toEqual({ ENQUIRY_FROM: "Learnova <onboarding@resend.dev>" });
  });

  it("treats empty values as unset", () => {
    expect(parseEnv({ DATABASE_URL: "", RESEND_API_KEY: "" }).DATABASE_URL).toBeUndefined();
  });

  it("requires an IP hash secret alongside the database", () => {
    expect(() => parseEnv({ DATABASE_URL: admin.DATABASE_URL })).toThrow(/IP_HASH_SECRET is required/);
  });

  it("requires a recipient alongside the email key", () => {
    expect(() => parseEnv({ RESEND_API_KEY: "re_123" })).toThrow(/ENQUIRY_NOTIFY_TO is required/);
  });

  it("rejects a malformed email key", () => {
    expect(() => parseEnv({ RESEND_API_KEY: "sk_123", ENQUIRY_NOTIFY_TO: "a@b.example" })).toThrow(
      /RESEND_API_KEY must start with "re_"/,
    );
  });

  it("treats admin settings as all-or-nothing", () => {
    expect(() => parseEnv({ ...admin, GITHUB_CLIENT_SECRET: undefined })).toThrow(
      /GITHUB_CLIENT_SECRET is required/,
    );
    expect(() => parseEnv({ ...admin, DATABASE_URL: undefined })).toThrow(/DATABASE_URL is required for admin/);
  });

  it("normalises the admin allow-list", () => {
    expect(parseEnv(admin).ADMIN_EMAILS).toEqual(["owner@example.com", "second@example.com"]);
  });

  it("rejects an allow-list entry that is not an email", () => {
    expect(() => parseEnv({ ...admin, ADMIN_EMAILS: "owner@example.com, nope" })).toThrow(/ADMIN_EMAILS/);
  });
});
