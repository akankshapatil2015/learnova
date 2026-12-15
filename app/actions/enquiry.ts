"use server";

import { after } from "next/server";
import { getClientIpHash } from "@/lib/enquiry/client-ip";
import { sendEnquiryNotification } from "@/lib/enquiry/notify";
import {
  HONEYPOT_FIELD,
  readEnquiryForm,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryValues,
} from "@/lib/enquiry/schema";
import { isRateLimited, markNotified, saveEnquiry } from "@/lib/enquiry/store";
import { site } from "@/lib/site";

export type EnquiryState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; errors?: EnquiryErrors; values: EnquiryValues };

const SUCCESS: EnquiryState = {
  status: "success",
  message: "Thanks! Your enquiry was submitted. Our team will be in touch soon.",
};

/**
 * Handles the enterprise enquiry form.
 *
 * This is a public endpoint, so it re-validates everything the browser sent
 * and returns only what the form renders: a status, a message, per-field
 * errors and the user's own input to refill the fields.
 *
 * Order matters: cheap checks first, the database next, and the email last —
 * after the response — so a slow or failing email provider never costs a lead.
 */
export async function submitEnquiry(_previous: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // 1. Spam trap. Answer exactly as for a real enquiry so bots learn nothing.
  const honeypot = formData.get(HONEYPOT_FIELD);
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    console.info("[enquiry] dropped: honeypot filled");
    return SUCCESS;
  }

  // 2. Validate.
  const values = readEnquiryForm(formData);
  const result = validateEnquiry(values);
  if (!result.success) {
    return { status: "error", message: "Please correct the highlighted fields.", errors: result.errors, values };
  }

  // 3. Rate limit, then 4. store.
  let saved: { id: string; stored: boolean };
  try {
    const ipHash = await getClientIpHash();
    if (ipHash && (await isRateLimited(ipHash))) {
      return {
        status: "error",
        message: `You've sent several enquiries recently. Please try again in an hour, or email us at ${site.email}.`,
        values,
      };
    }
    saved = await saveEnquiry(result.data, ipHash);
  } catch (error) {
    console.error("[enquiry] failed to save", error);
    return {
      status: "error",
      message: "We couldn't send your enquiry just now. Please try again in a moment.",
      values,
    };
  }

  // 5. Notify the team once the user already has their answer.
  //    The enquiry is safely stored, so an email failure is logged, not shown.
  after(async () => {
    try {
      const sent = await sendEnquiryNotification(result.data, saved.id);
      if (sent && saved.stored) await markNotified(saved.id);
    } catch (error) {
      console.error("[enquiry] notification failed; enquiry is stored with notified_at = null", { id: saved.id, error });
    }
  });

  return SUCCESS;
}
