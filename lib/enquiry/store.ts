import type { Enquiry } from "./schema";

/**
 * Persists a validated enquiry.
 *
 * Placeholder until a database is connected: it logs a reference and the
 * company only, never the person's name or email, so no personal data ends
 * up in hosting logs.
 */
export async function saveEnquiry(enquiry: Enquiry): Promise<{ id: string }> {
  const id = crypto.randomUUID();
  console.info("[enquiry] received", { id, company: enquiry.company, at: new Date().toISOString() });
  return { id };
}
