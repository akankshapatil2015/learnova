"use server";

import { readEnquiryForm, validateEnquiry, type EnquiryErrors, type EnquiryValues } from "@/lib/enquiry/schema";
import { saveEnquiry } from "@/lib/enquiry/store";

export type EnquiryState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; errors?: EnquiryErrors; values: EnquiryValues };

/**
 * Handles the enterprise enquiry form.
 *
 * This is a public endpoint, so it re-validates everything the browser sent
 * and returns only what the form renders: a status, a message, per-field
 * errors and the user's own input to refill the fields.
 */
export async function submitEnquiry(_previous: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const values = readEnquiryForm(formData);
  const result = validateEnquiry(values);

  if (!result.success) {
    return {
      status: "error",
      message: "Please correct the highlighted fields.",
      errors: result.errors,
      values,
    };
  }

  try {
    await saveEnquiry(result.data);
  } catch (error) {
    console.error("[enquiry] failed to save", error);
    return {
      status: "error",
      message: "We couldn't send your enquiry just now. Please try again in a moment.",
      values,
    };
  }

  return {
    status: "success",
    message: "Thanks! Your enquiry was submitted. Our team will be in touch soon.",
  };
}
