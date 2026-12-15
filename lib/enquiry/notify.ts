import "server-only";
import { Resend } from "resend";
import { env, features } from "@/lib/env";
import type { Enquiry } from "./schema";

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);

/** Collapses whitespace so user input can't add lines to headers such as the subject. */
const singleLine = (value: string) => value.replace(/\s+/g, " ").trim();

/** Builds the team notification. Exported separately so it can be tested without sending anything. */
export function buildEnquiryEmail(enquiry: Enquiry, id: string) {
  const fields: [string, string][] = [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Company", enquiry.company],
    ["Message", enquiry.message ?? "—"],
    ["Reference", id],
  ];

  const text = fields.map(([label, value]) => `${label}: ${value}`).join("\n");

  const rows = fields
    .map(
      ([label, value]) =>
        `<tr><th align="left" valign="top" style="padding:6px 16px 6px 0;color:#475569">${label}</th>` +
        `<td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  return {
    subject: singleLine(`New enquiry from ${enquiry.company}`),
    text,
    html: `<div style="font-family:system-ui,sans-serif;font-size:15px;color:#0f172a">
<h2 style="margin:0 0 12px">New Learnova enquiry</h2>
<table style="border-collapse:collapse">${rows}</table>
<p style="color:#64748b;font-size:13px;margin-top:16px">Reply to this email to answer ${escapeHtml(enquiry.name)} directly.</p>
</div>`,
  };
}

/** Emails the team about a new enquiry. Throws if Resend rejects it, so the caller can log the failure. */
export async function sendEnquiryNotification(enquiry: Enquiry, id: string): Promise<boolean> {
  if (!features.email) return false;

  const resend = new Resend(env.RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: env.ENQUIRY_FROM,
    to: env.ENQUIRY_NOTIFY_TO!,
    replyTo: enquiry.email,
    ...buildEnquiryEmail(enquiry, id),
  });

  // Resend reports API failures in the result rather than throwing.
  if (error) throw new Error(`Resend rejected the notification: ${error.message}`);
  return true;
}
