import Link from "next/link";
import { Suspense } from "react";
import { listPublicCourses } from "@/lib/api/client";
import { CourseCard } from "@/components/course/CourseCard";
import { Header } from "@/components/ui/Header";
import { Section } from "@/components/ui/Section";

function HeaderFallback() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg-primary/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex h-16 items-center">
        <span className="font-heading text-xl font-semibold text-text-primary">
          Obo<span className="italic text-primary">Learn</span>
        </span>
      </div>
    </header>
  );
}

async function getFeaturedCourses() {
  "use cache";
  const courses = await listPublicCourses({ tags: ["public-courses"] });
  return courses.slice(0, 4);
}

export default async function HomePage() {
  return (
    <>
      <Suspense fallback={<HeaderFallback />}>
        <Header />
      </Suspense>
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border bg-bg-primary py-20 px-4">
          <div className="mx-auto max-w-5xl text-left md:text-center space-y-8 relative z-10">
            <div className="inline-flex items-center gap-2 rounded-lg border border-primary/20 bg-primary-light px-4 py-2 text-primary text-xs font-semibold uppercase tracking-widest shadow-sm">
              New courses added weekly
            </div>
            <h1
              className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-text-primary leading-[1.1] tracking-tight"
            >
              Learn at your own pace.
              <br />
              <span className="italic text-primary">For free.</span>
            </h1>
            <p
              className="text-lg md:text-xl text-text-secondary max-w-2xl md:mx-auto leading-relaxed"
            >
              Master new skills with our comprehensive video courses. Track your
              progress, earn certificates, and advance your career — all for
              free.
            </p>
            <div className="flex items-center justify-start md:justify-center gap-4 flex-wrap">
              <Link
                href="/courses"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-bg-primary px-8 py-3 text-text-primary font-semibold text-lg shadow-sm hover:bg-bg-tertiary transition-colors"
              >
                Browse courses
              </Link>
              <Link
                href="/auth/register"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary bg-primary px-8 py-3 text-white font-semibold text-lg hover:bg-primary-hover transition-colors"
              >
                Create account
              </Link>
            </div>
          </div>
        </section>

        {/* Stats band */}
        <section className="border-b border-border bg-bg-tertiary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-y divide-border md:divide-y-0 md:divide-x divide-x-border">
              {[
                ["50+", "Courses"],
                ["10k+", "Learners"],
                ["100%", "Free"],
                ["24/7", "Access"],
              ].map(([value, label]) => (
                <div key={label} className="text-center py-4 md:py-0">
                  <div className="text-2xl font-heading font-semibold text-text-primary">
                    {value}
                  </div>
                  <div className="overline text-text-muted mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured courses */}
        <div className="bg-bg-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Section
              overline="From the catalog"
              title="Featured courses"
              subtitle="Explore our most popular courses across different topics"
            >
              <Suspense
                fallback={
                  <div
                    className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
                    aria-busy="true"
                  >
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-border overflow-hidden animate-pulse"
                      >
                        <div className="h-48 bg-bg-tertiary" />
                        <div className="p-5 space-y-3">
                          <div className="h-4 bg-border rounded w-3/4" />
                          <div className="h-3 bg-border rounded w-full" />
                        </div>
                      </div>
                    ))}
                  </div>
                }
              >
                <FeaturedCourses />
              </Suspense>
            </Section>
          </div>
        </div>

        {/* CTA band */}
        <section className="py-20 px-4 border-t border-border">
          <div className="mx-auto max-w-4xl text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-text-primary">
              Ready to start learning?
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Join thousands of learners today. All courses are free to start.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link
                href="/auth/register"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-bg-primary px-6 py-3 text-text-primary font-semibold text-lg shadow-sm hover:bg-bg-tertiary transition-colors"
              >
                Create free account
              </Link>
              <Link
                href="/courses"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary bg-primary px-6 py-3 text-white font-semibold text-lg hover:bg-primary-hover transition-colors"
              >
                View all courses
              </Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-border bg-bg-primary py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="overline text-text-primary mb-4">OboLearn</h3>
              <ul className="space-y-2 text-sm text-text-muted">
                <li>
                  <Link
                    href="/courses"
                    className="hover:text-primary underline-offset-4 hover:underline transition-colors"
                  >
                    Courses
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-primary underline-offset-4 hover:underline transition-colors"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-primary underline-offset-4 hover:underline transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="overline text-text-primary mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-text-muted">
                <li>
                  <Link
                    href="/blog"
                    className="hover:text-primary underline-offset-4 hover:underline transition-colors"
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faq"
                    className="hover:text-primary underline-offset-4 hover:underline transition-colors"
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    href="/help"
                    className="hover:text-primary underline-offset-4 hover:underline transition-colors"
                  >
                    Help Center
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="overline text-text-primary mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-text-muted">
                <li>
                  <Link
                    href="/careers"
                    className="hover:text-primary underline-offset-4 hover:underline transition-colors"
                  >
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-primary underline-offset-4 hover:underline transition-colors"
                  >
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="hover:text-primary underline-offset-4 hover:underline transition-colors"
                  >
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="overline text-text-primary mb-4">Connect</h3>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="text-text-muted hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                >
                  <span className="sr-only">Facebook</span>
                  <svg
                    className="h-6 w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-text-muted hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                >
                  <span className="sr-only">Twitter</span>
                  <svg
                    className="h-6 w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-text-muted hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                >
                  <span className="sr-only">LinkedIn</span>
                  <svg
                    className="h-6 w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-text-muted">
            © 2025 OboLearn. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}

async function FeaturedCourses() {
  const courses = await getFeaturedCourses();

  if (courses.length === 0) {
    return (
      <div className="rounded-xl border-2 border-dashed border-border/50 bg-bg-tertiary p-16 text-center text-text-muted">
        <p className="font-heading text-xl">Courses coming soon.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {courses.map((course) => (
        <CourseCard key={course.courseId} course={course} />
      ))}
    </div>
  );
}
