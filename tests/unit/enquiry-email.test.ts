import { describe, expect, it } from "vitest";
import { buildEnquiryEmail } from "@/lib/enquiry/notify";

const hostile = {
  name: `<img src=x onerror=alert(1)> "Mallory"`,
  email: "mallory@evil.example",
  company: "Evil Corp\r\nBcc: everyone@example.com",
  message: `</td></tr></table><script>steal()</script>\nline two & 'quotes'`,
};

describe("buildEnquiryEmail", () => {
  const mail = buildEnquiryEmail(hostile, "ref-123");

  it("escapes visitor input in the HTML body", () => {
    expect(mail.html).not.toContain("<script>");
    expect(mail.html).not.toContain("<img");
    expect(mail.html).toContain("&lt;script&gt;steal()&lt;/script&gt;");
    expect(mail.html).toContain("&#39;quotes&#39;");
    expect(mail.html).toContain("&amp;");
    expect(mail.html).toContain("&quot;Mallory&quot;");
  });

  it("keeps the subject on a single line so no header can be injected", () => {
    expect(mail.subject).toBe("New enquiry from Evil Corp Bcc: everyone@example.com");
  });

  it("keeps the original text in the plain-text body", () => {
    expect(mail.text).toContain("<script>steal()</script>");
    expect(mail.text).toContain("Reference: ref-123");
  });

  it("shows a dash when there is no message", () => {
    expect(buildEnquiryEmail({ ...hostile, message: undefined }, "r").text).toContain("Message: —");
  });
});
