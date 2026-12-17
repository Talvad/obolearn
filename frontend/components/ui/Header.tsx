import Link from "next/link";
import { getSessionUser } from "@/lib/auth/session";
import { SignOutButton } from "@/components/auth/SignOutButton";

export async function Header() {
  const user = await getSessionUser();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg-primary/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-heading text-sm font-bold text-white shadow-sm transition-transform duration-150 group-hover:-translate-y-0.5">
              Ob
            </span>
            <span className="font-heading text-xl font-semibold tracking-tight text-text-primary">
              Obo<span className="text-primary italic">Learn</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Main">
            <Link
              href="/courses"
              className="px-3 py-2 rounded-lg text-sm font-medium text-text-secondary hover:bg-bg-tertiary hover:text-text-primary transition-colors"
            >
              Browse
            </Link>
            <Link
              href="/admin"
              className="px-3 py-2 rounded-lg text-sm font-medium text-text-secondary hover:bg-bg-tertiary hover:text-text-primary transition-colors"
            >
              Admin
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="hidden md:flex flex-col items-end">
                  <span className="text-sm font-medium text-text-primary">
                    {user.name || user.email}
                  </span>
                  <span className="overline text-primary">
                    {user.groups.includes("admin") ? "Admin" : "Learner"}
                  </span>
                </div>
                <div
                  className="h-9 w-9 rounded-full border border-border bg-bg-secondary flex items-center justify-center font-heading text-sm font-bold text-text-primary"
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
                  className="hidden sm:block px-4 py-2 text-sm font-medium text-text-primary underline-offset-4 hover:underline transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  href="/auth/register"
                  className="rounded-lg border border-border bg-bg-primary px-4 py-2 text-sm font-medium shadow-sm hover:bg-bg-tertiary transition-colors"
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
