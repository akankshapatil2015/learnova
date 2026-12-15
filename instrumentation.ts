/**
 * Runs once when a Next.js server starts. Validating the environment here
 * makes a misconfigured deployment fail at boot with a clear message, instead
 * of on the first enquiry someone submits.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { features } = await import("./lib/env");
    console.info("[env] ok", features);
  }
}
