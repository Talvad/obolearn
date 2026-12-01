import Link from "next/link";
import { getSessionUser } from "@/lib/auth/session";
import { SignOutButton } from "@/components/auth/SignOutButton";

export async function Header() {
  const user = await getSessionUser();

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper-soft/95 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-[2px] border-2 border-ink bg-forest font-display text-sm font-bold text-cream shadow-print-sm transition-transform duration-150 group-hover:-translate-y-0.5">
              Ob
            </span>
            <span className="font-display text-xl font-semibold tracking-tight text-ink">
              Obo<span className="text-terracotta italic">Learn</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Main">
            <Link
              href="/courses"
              className="px-3 py-2 rounded-[2px] text-sm font-semibold text-ink hover:bg-ink/5 underline-offset-4 hover:underline transition-colors"
            >
              Browse
            </Link>
            <Link
              href="/admin"
              className="px-3 py-2 rounded-[2px] text-sm font-semibold text-ink hover:bg-ink/5 underline-offset-4 hover:underline transition-colors"
            >
              Admin
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="hidden md:flex flex-col items-end">
                  <span className="text-xs font-semibold text-ink">
                    {user.name || user.email}
                  </span>
                  <span className="overline text-terracotta">
                    {user.groups.includes("admin") ? "Admin" : "Learner"}
                  </span>
                </div>
                <div
                  className="h-9 w-9 rounded-full border-2 border-ink bg-forest flex items-center justify-center font-display text-cream text-sm font-bold"
                  aria-hidden="true"
                >
                  {user.name?.charAt(0).toUpperCase() ||
                    user.email.charAt(0).toUpperCase()}
                </div>
                <SignOutButton />
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/auth/login"
                  className="hidden sm:block px-4 py-2 text-sm font-semibold text-ink underline-offset-4 hover:underline transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  href="/auth/register"
                  className="press rounded-[2px] border-2 border-ink bg-terracotta px-4 py-2 text-cream text-sm font-semibold shadow-print-sm hover:shadow-print transition-all"
                >
                  Get started
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
