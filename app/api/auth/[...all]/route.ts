import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

const notConfigured = () => new Response("Admin sign-in is not configured.", { status: 404 });

// Better Auth serves sign-in, the OAuth callback, session and sign-out under /api/auth/*.
export const { GET, POST } = auth
  ? toNextJsHandler(auth)
  : { GET: notConfigured, POST: notConfigured };
