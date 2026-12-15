import "server-only";
import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { env } from "@/lib/env";

/**
 * A keyed hash of the visitor's IP address, so repeat senders can be rate
 * limited without ever storing the IP itself. Returns null when no secret is
 * configured (local development without a database).
 */
export async function getClientIpHash(): Promise<string | null> {
  if (!env.IP_HASH_SECRET) return null;

  const requestHeaders = await headers();
  // Behind Vercel's proxy the client is the first address in x-forwarded-for.
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip")?.trim() ||
    "unknown";

  return createHmac("sha256", env.IP_HASH_SECRET).update(ip).digest("hex");
}
