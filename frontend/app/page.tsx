import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, Check, Play } from "lucide-react";
import { listPublicCourses } from "@/lib/api/client";
import { CourseCard } from "@/components/course/CourseCard";
import Header from "@/components/ui/Header";
import { Section } from "@/components/ui/Section";

function HeaderFallback() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg-primary/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex h-16 items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-border-strong bg-text-primary font-mono text-xs font-bold text-bg-primary">
          OB
        </span>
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
        {/* Hero — Asymmetric Architectural Layout */}
        <section className="relative overflow-hidden border-b border-border bg-bg-primary bg-arch-grid py-16 md:py-24 px-4">
          <div className="mx-auto max-w-7xl sm:px-2 lg:px-4">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-7">
                <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-border-strong bg-bg-primary px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-text-primary shadow-sharp-sm">
                  <span className="h-2 w-2 bg-primary" aria-hidden="true" />
                  Open-access curriculum · Updated weekly
                </div>

                <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold text-text-primary leading-[1.06] tracking-tight">
                  Master modern skills,
                  <br />
                  <span className="italic text-primary">at your own pace.</span>
                </h1>

                <p className="text-base sm:text-lg text-text-secondary max-w-xl leading-relaxed">
                  Focused video lessons, structured syllabi, and automatic
                  progress tracking across every device. Zero paywalls, zero
                  clutter.
                </p>

                <div className="flex items-center gap-3.5 flex-wrap pt-1">
                  <Link
                    href="/courses"
                    className="inline-flex items-center justify-center gap-2.5 rounded-[2px] border border-border-strong bg-primary px-7 py-3.5 text-white font-semibold text-base shadow-sharp-sm hover:bg-primary-hover hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-sharp transition-all duration-150"
                  >
                    Browse courses
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/auth/register"
                    className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-border-strong bg-bg-primary px-7 py-3.5 text-text-primary font-semibold text-base hover:bg-bg-tertiary transition-colors"
                  >
                    Create free account
                  </Link>
                </div>
              </div>

              {/* Architectural Syllabus Preview Card */}
              <div className="lg:col-span-5">
                <div className="rounded-[2px] border border-border-strong bg-bg-primary shadow-sharp overflow-hidden">
                  <div className="flex items-center justify-between border-b border-border bg-bg-tertiary px-4 py-3">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-text-secondary">
                      Study Workspace · Preview
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-success">
                      75% COMPLETE
                    </span>
                  </div>

                  <div className="p-5 space-y-4">
                    <div className="flex items-center justify-between gap-4 border border-border bg-bg-secondary p-3.5">
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-widest text-primary">
                          Module 03 · Active Lesson
                        </p>
                        <p className="font-heading text-base font-semibold text-text-primary truncate mt-0.5">
                          State Machines &amp; Async Patterns
                        </p>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-border-strong bg-primary text-white">
                        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="space-y-2">
                      {[
                        { num: "01", title: "Foundations & Core Mental Models", time: "12:40", done: true },
                        { num: "02", title: "Composing Predictable Interfaces", time: "18:15", done: true },
                        { num: "03", title: "State Machines & Async Patterns", time: "24:05", active: true },
                        { num: "04", title: "Production Verification & Ship", time: "15:30", done: false },
                      ].map((item) => (
                        <div
                          key={item.num}
                          className={`flex items-center justify-between gap-3 px-3 py-2.5 border text-sm ${
                            item.active
                              ? "border-border-strong bg-primary-light/60"
                              : "border-border bg-bg-primary"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="font-mono text-xs font-semibold tabular-nums text-text-muted">
                              {item.num}
                            </span>
                            <span
                              className={`truncate ${
                                item.active
                                  ? "font-semibold text-text-primary"
                                  : "text-text-secondary"
                              }`}
                            >
                              {item.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-2.5 shrink-0">
                            <span className="font-mono text-xs tabular-nums text-text-muted">
                              {item.time}
                            </span>
                            {item.done ? (
                              <span className="flex h-5 w-5 items-center justify-center rounded-[2px] bg-success text-white">
                                <Check className="h-3 w-3" aria-hidden="true" />
                              </span>
                            ) : (
                              <span className="h-5 w-5 rounded-[2px] border border-border" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats band */}
        <section className="border-b border-border bg-bg-secondary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-y divide-border md:divide-y-0 md:divide-x">
              {[
                ["50+", "Structured courses"],
                ["10k+", "Active learners"],
                ["100%", "Free forever"],
                ["24/7", "Self-paced access"],
              ].map(([value, label]) => (
                <div key={label} className="px-6 py-8 text-left">
                  <div className="font-mono text-2xl md:text-3xl font-bold tabular-nums text-text-primary">
                    {value}
                  </div>
                  <div className="overline text-text-muted mt-1.5">{label}</div>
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
              subtitle="Explore our most popular self-paced courses across engineering, design, and systems."
              action={
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 rounded-[2px] border border-border-strong bg-bg-primary px-4 py-2 text-sm font-semibold text-text-primary hover:bg-bg-tertiary transition-colors"
                >
                  View all courses
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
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
                        className="rounded-[2px] border border-border overflow-hidden animate-pulse"
                      >
                        <div className="h-48 bg-bg-tertiary" />
                        <div className="p-5 space-y-3">
                          <div className="h-4 bg-border rounded-[2px] w-3/4" />
                          <div className="h-3 bg-border rounded-[2px] w-full" />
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
        <section className="py-20 px-4 border-t border-border bg-bg-secondary">
          <div className="mx-auto max-w-4xl border border-border-strong bg-bg-primary p-8 md:p-12 shadow-sharp text-center space-y-6">
            <p className="overline text-primary">Start today</p>
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-text-primary">
              Ready to build real fluency?
            </h2>
            <p className="text-base md:text-lg text-text-secondary max-w-xl mx-auto">
              Create a free account to track lesson progress, resume right where
              you left off, and learn without distractions.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap pt-2">
              <Link
                href="/auth/register"
                className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-border-strong bg-primary px-7 py-3 text-white font-semibold text-base shadow-sharp-sm hover:bg-primary-hover transition-colors"
              >
                Create free account
              </Link>
              <Link
                href="/courses"
                className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-border-strong bg-bg-primary px-7 py-3 text-text-primary font-semibold text-base hover:bg-bg-tertiary transition-colors"
              >
                Explore catalog
              </Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-border bg-bg-primary py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div>
              <h3 className="overline text-text-primary mb-4">OboLearn</h3>
              <ul className="space-y-2 text-sm text-text-secondary">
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
              <ul className="space-y-2 text-sm text-text-secondary">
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
              <ul className="space-y-2 text-sm text-text-secondary">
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
                    className="h-5 w-5"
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
                    className="h-5 w-5"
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
                    className="h-5 w-5"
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
          <div className="border-t border-border pt-8 text-center font-mono text-xs uppercase tracking-wider text-text-muted">
            © 2026 OboLearn — All rights reserved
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
      <div className="rounded-[2px] border border-dashed border-border-strong/40 bg-bg-secondary p-16 text-center text-text-muted">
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
