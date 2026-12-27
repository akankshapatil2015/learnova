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

    /** Better Auth: signs session cookies. */
    BETTER_AUTH_SECRET: optional(z.string().min(32, { error: "must be at least 32 characters" })),
    /** Public origin of the site, e.g. http://localhost:3000; OAuth callbacks are built from it. */
    BETTER_AUTH_URL: optional(z.url()),
    /** GitHub OAuth app credentials for admin sign-in. */
    GITHUB_CLIENT_ID: optional(z.string().min(1)),
    GITHUB_CLIENT_SECRET: optional(z.string().min(1)),
    /** Comma-separated emails allowed into /admin. Everyone else is refused. */
    ADMIN_EMAILS: optional(
      z
        .string()
        .transform((value) =>
          value
            .split(",")
            .map((email) => email.trim().toLowerCase())
            .filter(Boolean),
        )
        .pipe(z.array(z.email({ error: "must be a comma-separated list of emails" })).min(1)),
    ),
  })
  .superRefine((env, ctx) => {
    if (env.DATABASE_URL && !env.IP_HASH_SECRET) {
      ctx.addIssue({ code: "custom", path: ["IP_HASH_SECRET"], message: "is required when DATABASE_URL is set" });
    }
    if (env.RESEND_API_KEY && !env.ENQUIRY_NOTIFY_TO) {
      ctx.addIssue({ code: "custom", path: ["ENQUIRY_NOTIFY_TO"], message: "is required when RESEND_API_KEY is set" });
    }

    // Admin sign-in is all-or-nothing, and needs the database for users and sessions.
    const adminKeys = ["BETTER_AUTH_SECRET", "BETTER_AUTH_URL", "GITHUB_CLIENT_ID", "GITHUB_CLIENT_SECRET", "ADMIN_EMAILS"] as const;
    const adminConfigured = adminKeys.filter((key) => env[key] !== undefined);
    if (adminConfigured.length > 0) {
      for (const key of adminKeys) {
        if (env[key] === undefined) {
          ctx.addIssue({ code: "custom", path: [key], message: `is required when ${adminConfigured[0]} is set` });
        }
      }
      if (!env.DATABASE_URL) {
        ctx.addIssue({ code: "custom", path: ["DATABASE_URL"], message: "is required for admin sign-in" });
      }
    }
  });

/** Validates a set of variables. Exported so the rules can be tested without touching process.env. */
export function parseEnv(source: Record<string, string | undefined>) {
  const result = envSchema.safeParse(source);
  if (!result.success) {
    const problems = result.error.issues.map((issue) => `  - ${issue.path.join(".")} ${issue.message}`).join("\n");
    throw new Error(`Invalid environment variables (see .env.example):\n${problems}`);
  }
  return result.data;
}

/** Validated server-side configuration. Importing this in client code fails the build. */
export const env = parseEnv(process.env);

export const features = {
  database: Boolean(env.DATABASE_URL),
  email: Boolean(env.RESEND_API_KEY && env.ENQUIRY_NOTIFY_TO),
  admin: Boolean(env.DATABASE_URL && env.BETTER_AUTH_SECRET && env.ADMIN_EMAILS),
};

export function isAdminEmail(email: string | null | undefined): boolean {
  return !!email && !!env.ADMIN_EMAILS?.includes(email.toLowerCase());
}
