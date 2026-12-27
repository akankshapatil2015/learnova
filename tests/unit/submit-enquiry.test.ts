import { beforeEach, describe, expect, it, vi } from "vitest";
import { submitEnquiry } from "@/app/actions/enquiry";
import { getClientIpHash } from "@/lib/enquiry/client-ip";
import { sendEnquiryNotification } from "@/lib/enquiry/notify";
import { isRateLimited, markNotified, saveEnquiry } from "@/lib/enquiry/store";

// Run `after()` callbacks straight away and keep them, so tests can await them.
const deferred: Promise<unknown>[] = [];
vi.mock("next/server", () => ({ after: (task: () => Promise<unknown>) => deferred.push(task()) }));
vi.mock("@/lib/enquiry/client-ip", () => ({ getClientIpHash: vi.fn() }));
vi.mock("@/lib/enquiry/notify", () => ({ sendEnquiryNotification: vi.fn() }));
vi.mock("@/lib/enquiry/store", () => ({ saveEnquiry: vi.fn(), isRateLimited: vi.fn(), markNotified: vi.fn() }));

const idle = { status: "idle" } as const;
const valid = { name: "Asha Rao", email: "Asha@Acme.example", company: "Acme" };

function form(fields: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
}

beforeEach(() => {
  deferred.length = 0;
  vi.spyOn(console, "info").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.mocked(getClientIpHash).mockResolvedValue("hash");
  vi.mocked(isRateLimited).mockResolvedValue(false);
  vi.mocked(saveEnquiry).mockResolvedValue({ id: "id-1", stored: true });
  vi.mocked(sendEnquiryNotification).mockResolvedValue(true);
});

describe("submitEnquiry", () => {
  it("stores a valid enquiry, then emails the team and records it", async () => {
    const state = await submitEnquiry(idle, form(valid));
    await Promise.all(deferred);

    expect(state.status).toBe("success");
    expect(saveEnquiry).toHaveBeenCalledWith({ ...valid, email: "asha@acme.example", message: undefined }, "hash");
    expect(sendEnquiryNotification).toHaveBeenCalledWith(expect.objectContaining({ company: "Acme" }), "id-1");
    expect(markNotified).toHaveBeenCalledWith("id-1");
  });

  it("answers bots that fill the honeypot as if they succeeded, and stores nothing", async () => {
    const state = await submitEnquiry(idle, form({ ...valid, website: "https://spam.example" }));

    expect(state.status).toBe("success");
    expect(saveEnquiry).not.toHaveBeenCalled();
    expect(deferred).toHaveLength(0);
  });

  it("returns field errors and the user's input when validation fails", async () => {
    const state = await submitEnquiry(idle, form({ ...valid, email: "nope" }));

    expect(state).toMatchObject({
      status: "error",
      errors: { email: "Please enter a valid email address." },
      values: { ...valid, email: "nope" },
    });
    expect(getClientIpHash).not.toHaveBeenCalled();
  });

  it("refuses repeat senders without storing", async () => {
    vi.mocked(isRateLimited).mockResolvedValue(true);
    const state = await submitEnquiry(idle, form(valid));

    expect(state).toMatchObject({ status: "error", message: expect.stringMatching(/try again in an hour/) });
    expect(saveEnquiry).not.toHaveBeenCalled();
  });

  it("skips rate limiting when no IP hash is available", async () => {
    vi.mocked(getClientIpHash).mockResolvedValue(null);
    await submitEnquiry(idle, form(valid));

    expect(isRateLimited).not.toHaveBeenCalled();
    expect(saveEnquiry).toHaveBeenCalledWith(expect.anything(), null);
  });

  it("tells the user to retry when the database fails", async () => {
    vi.mocked(saveEnquiry).mockRejectedValue(new Error("connection refused"));
    const state = await submitEnquiry(idle, form(valid));

    expect(state).toMatchObject({ status: "error", message: expect.stringMatching(/try again/), values: valid });
    expect(deferred).toHaveLength(0);
  });

  it("still succeeds when the email fails, leaving the enquiry marked as not emailed", async () => {
    vi.mocked(sendEnquiryNotification).mockRejectedValue(new Error("Resend down"));
    const state = await submitEnquiry(idle, form(valid));
    await Promise.all(deferred);

    expect(state.status).toBe("success");
    expect(markNotified).not.toHaveBeenCalled();
  });

  it("does not mark an enquiry that was only logged", async () => {
    vi.mocked(saveEnquiry).mockResolvedValue({ id: "id-2", stored: false });
    await submitEnquiry(idle, form(valid));
    await Promise.all(deferred);

    expect(markNotified).not.toHaveBeenCalled();
  });
});
