import "server-only";
import { z } from "zod";

/** Treat `KEY=` (empty) in an .env file the same as the key being absent. */
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => (value === "" ? undefined : value), schema.optional());

const envSchema = z
  .object({
    /** Neon/Postgres connection string. Without it, enquiries are only logged. */
    DATABASE_URL: optional(z.url()),
    /** Secret used to hash visitor IPs for rate limiting; IPs are never stored in plain text. */
    IP_HASH_SECRET: optional(z.string().min(32, { error: "must be at least 32 characters" })),
    /** Resend API key. Without it, no notification email is sent. */
    RESEND_API_KEY: optional(z.string().startsWith("re_", { error: 'must start with "re_"' })),
    /** Where new-enquiry notifications go. */
    ENQUIRY_NOTIFY_TO: optional(z.email()),
    /** Sender address. Resend's shared address works until you verify your own domain. */
    ENQUIRY_FROM: z.string().default("Learnova <onboarding@resend.dev>"),
  })
  .superRefine((env, ctx) => {
    if (env.DATABASE_URL && !env.IP_HASH_SECRET) {
      ctx.addIssue({ code: "custom", path: ["IP_HASH_SECRET"], message: "is required when DATABASE_URL is set" });
    }
    if (env.RESEND_API_KEY && !env.ENQUIRY_NOTIFY_TO) {
      ctx.addIssue({ code: "custom", path: ["ENQUIRY_NOTIFY_TO"], message: "is required when RESEND_API_KEY is set" });
    }
  });

function loadEnv() {
  const result = envSchema.safeParse(process.env);
  if (!result.success) {
    const problems = result.error.issues.map((issue) => `  - ${issue.path.join(".")} ${issue.message}`).join("\n");
    throw new Error(`Invalid environment variables (see .env.example):\n${problems}`);
  }
  return result.data;
}

/** Validated server-side configuration. Importing this in client code fails the build. */
export const env = loadEnv();

export const features = {
  database: Boolean(env.DATABASE_URL),
  email: Boolean(env.RESEND_API_KEY && env.ENQUIRY_NOTIFY_TO),
};
