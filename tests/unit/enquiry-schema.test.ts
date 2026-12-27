import { describe, expect, it } from "vitest";
import {
  HONEYPOT_FIELD,
  MESSAGE_MAX_LENGTH,
  readEnquiryForm,
  validateEnquiry,
  validateEnquiryField,
} from "@/lib/enquiry/schema";

const valid = { name: "Asha Rao", email: "asha@acme.example", company: "Acme", message: "Team of 40" };

describe("validateEnquiry", () => {
  it("accepts a complete enquiry", () => {
    expect(validateEnquiry(valid)).toEqual({ success: true, data: valid });
  });

  it("trims and lowercases the email before checking it", () => {
    const result = validateEnquiry({ ...valid, email: "  Asha@ACME.example " });
    expect(result.success && result.data.email).toBe("asha@acme.example");
  });

  it("treats a blank message as no message", () => {
    const result = validateEnquiry({ ...valid, message: "   " });
    expect(result.success && result.data.message).toBeUndefined();
  });

  it("reports one message per invalid field", () => {
    const result = validateEnquiry({ name: " a ", email: "not-an-email", company: "" });
    expect(result).toEqual({
      success: false,
      errors: {
        name: "Please enter your full name.",
        email: "Please enter a valid email address.",
        company: "Please enter your company name.",
      },
    });
  });

  it("reports missing required fields", () => {
    const result = validateEnquiry({});
    expect(result.success).toBe(false);
    expect(Object.keys(!result.success ? result.errors : {})).toEqual(["name", "email", "company"]);
  });

  it("enforces the length limits", () => {
    const result = validateEnquiry({
      ...valid,
      name: "x".repeat(101),
      company: "x".repeat(121),
      message: "x".repeat(MESSAGE_MAX_LENGTH + 1),
    });
    expect(!result.success && result.errors).toEqual({
      name: "Name must be 100 characters or fewer.",
      company: "Company must be 120 characters or fewer.",
      message: `Please keep your message under ${MESSAGE_MAX_LENGTH} characters.`,
    });
  });
});

describe("validateEnquiryField", () => {
  it("returns undefined for a valid value and the message otherwise", () => {
    expect(validateEnquiryField("email", "asha@acme.example")).toBeUndefined();
    expect(validateEnquiryField("email", "asha@")).toBe("Please enter a valid email address.");
  });
});

describe("readEnquiryForm", () => {
  it("keeps only the known fields", () => {
    const form = new FormData();
    for (const [key, value] of Object.entries(valid)) form.set(key, value);
    form.set(HONEYPOT_FIELD, "spam");
    form.set("status", "closed");

    expect(readEnquiryForm(form)).toEqual(valid);
  });
});
