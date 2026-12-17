import Link from "next/link";
import { getSessionUser } from "@/lib/auth/session";
import { SignOutButton } from "@/components/auth/SignOutButton";

export async function Header() {
  const user = await getSessionUser();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary font-display text-sm font-bold text-white shadow-sm transition-transform duration-150 group-hover:-translate-y-0.5">
              Ob
            </span>
            <span className="font-display text-xl font-semibold tracking-tight text-foreground">
              Obo<span className="text-accent italic">Learn</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Main">
            <Link
              href="/courses"
              className="px-3 py-2 rounded-md text-sm font-medium text-muted-soft hover:bg-surface hover:text-foreground transition-colors"
            >
              Browse
            </Link>
            <Link
              href="/admin"
              className="px-3 py-2 rounded-md text-sm font-medium text-muted-soft hover:bg-surface hover:text-foreground transition-colors"
            >
              Admin
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="hidden md:flex flex-col items-end">
                  <span className="text-sm font-medium text-foreground">
                    {user.name || user.email}
                  </span>
                  <span className="overline text-accent">
                    {user.groups.includes("admin") ? "Admin" : "Learner"}
                  </span>
                </div>
                <div
                  className="h-9 w-9 rounded-full border border-border bg-surface flex items-center justify-center font-display text-sm font-bold text-foreground"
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
                  className="hidden sm:block px-4 py-2 text-sm font-medium text-foreground underline-offset-4 hover:underline transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  href="/auth/register"
                  className="rounded-md border border-border bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-surface transition-all"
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
