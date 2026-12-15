import { z } from "zod";

export const MESSAGE_MAX_LENGTH = 1000;

/**
 * Hidden "honeypot" input. People never see or fill it; naive bots fill every
 * field, so any value here marks the submission as spam.
 */
export const HONEYPOT_FIELD = "website";

/**
 * Single source of truth for the enquiry form.
 * Imported by the client (instant feedback) and the Server Action (the real gate),
 * so the two can never disagree about what a valid enquiry is.
 */
export const enquirySchema = z.object({
  name: z
    .string({ error: "Please enter your full name." })
    .trim()
    .min(2, { error: "Please enter your full name." })
    .max(100, { error: "Name must be 100 characters or fewer." }),
  // Trim and lowercase first: z.email().trim() would validate before trimming
  // and reject a pasted " jane@acme.com ".
  email: z
    .string({ error: "Please enter a valid email address." })
    .trim()
    .toLowerCase()
    .pipe(
      z
        .email({ error: "Please enter a valid email address." })
        .max(254, { error: "Email must be 254 characters or fewer." }),
    ),
  company: z
    .string({ error: "Please enter your company name." })
    .trim()
    .min(2, { error: "Please enter your company name." })
    .max(120, { error: "Company must be 120 characters or fewer." }),
  message: z
    .string()
    .trim()
    .max(MESSAGE_MAX_LENGTH, { error: `Please keep your message under ${MESSAGE_MAX_LENGTH} characters.` })
    .optional()
    .transform((value) => value || undefined),
});

export type Enquiry = z.output<typeof enquirySchema>;
export type EnquiryField = keyof z.input<typeof enquirySchema>;
export type EnquiryValues = Partial<Record<EnquiryField, string>>;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export const ENQUIRY_FIELDS = Object.keys(enquirySchema.shape) as EnquiryField[];

/** Reads only the known fields out of FormData, ignoring anything else that was posted. */
export function readEnquiryForm(formData: FormData): EnquiryValues {
  const values: EnquiryValues = {};
  for (const field of ENQUIRY_FIELDS) {
    const value = formData.get(field);
    if (typeof value === "string") values[field] = value;
  }
  return values;
}

/** Validates the whole form and returns the first error message per field. */
export function validateEnquiry(values: EnquiryValues) {
  const result = enquirySchema.safeParse(values);
  if (result.success) return { success: true as const, data: result.data };

  const { fieldErrors } = z.flattenError(result.error);
  const errors: EnquiryErrors = {};
  for (const field of ENQUIRY_FIELDS) {
    const message = fieldErrors[field]?.[0];
    if (message) errors[field] = message;
  }
  return { success: false as const, errors };
}

/** Validates one field, for live feedback while the user corrects an error. */
export function validateEnquiryField(field: EnquiryField, value: string): string | undefined {
  const result = enquirySchema.shape[field].safeParse(value);
  return result.success ? undefined : result.error.issues[0]?.message;
}
