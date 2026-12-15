import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import Logo from "@/components/common/Logo";
import SignOutButton from "@/components/admin/SignOutButton";
import { getAdmin } from "@/lib/admin/dal";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

/** Shows who is signed in. Kept in its own Suspense boundary so the shell renders immediately. */
async function AdminUserMenu() {
  const admin = await getAdmin();
  if (!admin) return null;
  return (
    <div className="flex items-center gap-3">
      <span className="hidden text-sm text-slate-600 sm:inline">{admin.email}</span>
      <SignOutButton />
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="section-shell flex h-16 items-center justify-between">
          <Link href="/admin" className="flex items-center gap-3 rounded-lg">
            <Logo />
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-slate-600">
              Admin
            </span>
          </Link>
          <Suspense fallback={null}>
            <AdminUserMenu />
          </Suspense>
        </div>
      </header>
      <main id="main-content" tabIndex={-1} className="outline-none">
        {children}
      </main>
    </div>
  );
}
