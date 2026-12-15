import Link from "next/link";
import { redirect } from "next/navigation";
import GitHubSignInButton from "@/components/admin/GitHubSignInButton";
import { getAdmin } from "@/lib/admin/dal";
import { features } from "@/lib/env";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  if (await getAdmin()) redirect("/admin");
  const { error } = await searchParams;

  return (
    <div className="section-shell flex justify-center py-20">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-extrabold text-slate-950">Sign in to the admin</h1>
        <p className="mt-2 text-slate-600">View and manage enquiries from the Learnova website.</p>

        {error && (
          <p role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            Sign-in didn’t work. Only approved GitHub accounts can access the admin — if yours should be one of them,
            ask the site owner to add its email.
          </p>
        )}

        <div className="mt-8">
          {features.admin ? (
            <GitHubSignInButton />
          ) : (
            <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
              Admin sign-in isn’t configured on this deployment. See the README for the required environment variables.
            </p>
          )}
        </div>

        <p className="mt-8 text-sm">
          <Link href="/" className="font-semibold text-brand-700 hover:underline">
            ← Back to the website
          </Link>
        </p>
      </div>
    </div>
  );
}
