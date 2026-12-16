import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { APIError } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { getDb } from "@/db";
import * as authSchema from "@/db/auth-schema";
import { env, features, isAdminEmail } from "@/lib/env";
import { site } from "@/lib/site";

function createAuth() {
  const db = getDb();
  if (!db) throw new Error("Admin sign-in requires DATABASE_URL");

  return betterAuth({
    appName: site.name,
    baseURL: env.BETTER_AUTH_URL,
    secret: env.BETTER_AUTH_SECRET,
    // The Neon HTTP driver can't run interactive transactions; Better Auth runs steps sequentially instead.
    database: drizzleAdapter(db, { provider: "pg", schema: authSchema, transaction: false }),
    socialProviders: {
      github: {
        clientId: env.GITHUB_CLIENT_ID!,
        clientSecret: env.GITHUB_CLIENT_SECRET!,
      },
    },
    session: {
      expiresIn: 60 * 60 * 24 * 7, // 7 days
      updateAge: 60 * 60 * 24, // refresh the expiry at most once a day
    },
    account: {
      // GitHub tokens aren't used by the app, but if they're stored, store them encrypted.
      encryptOAuthTokens: true,
    },
    databaseHooks: {
      user: {
        create: {
          // Only allow-listed people get an account at all; everyone else is turned away at sign-up.
          before: async (user) => {
            if (!isAdminEmail(user.email)) {
              throw new APIError("FORBIDDEN", { message: "This GitHub account is not allowed to access the admin." });
            }
          },
        },
      },
    },
    // Lets Better Auth set cookies from Server Actions.
    plugins: [nextCookies()],
  });
}

/** The Better Auth instance, or null when admin sign-in isn't configured. */
export const auth = features.admin ? createAuth() : null;
