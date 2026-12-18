/**
 * Course detail page — Task 9.
 *
 * Static shell prerendered with "use cache" on course+lesson fetches.
 * Dynamic island: enrollment CTA reads user session at request time.
 * params is a Promise — resolved inside a Suspense boundary.
 */

import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getEnrollment,
  getPublicCourse,
  listPublicLessons,
} from "@/lib/api/client";
import { getTokenFromCookie } from "@/lib/auth/session";
import { EnrollButton } from "@/components/course/EnrollButton";
import { Badge } from "@/components/ui/Badge";
import { Course, Lesson } from "@/types";

interface PageProps {
  params: Promise<{ courseId: string }>;
}

export default function CourseDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<CourseDetailSkeleton />}>
      <CourseDetailContent params={params} />
    </Suspense>
  );
}

async function fetchCourseAndLessons(
  courseId: string,
): Promise<{ course: Course; lessons: Lesson[] }> {
  const [course, lessons] = await Promise.all([
    getPublicCourse(courseId, { tags: [`public-course-${courseId}`] }),
    listPublicLessons(courseId, {
      tags: [`public-course-${courseId}-lessons`],
    }),
  ]);
  return { course, lessons };
}

async function CourseDetailContent({ params }: PageProps) {
  const { courseId } = await params;

  let data: { course: Course; lessons: Lesson[] };
  try {
    data = await fetchCourseAndLessons(courseId);
  } catch {
    notFound();
  }

  const { course, lessons } = data!;

  return (
    <div className="min-h-screen bg-bg-secondary">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-text-muted">
            <li>
              <Link
                href="/courses"
                className="underline-offset-4 hover:underline hover:text-primary transition-colors"
              >
                Courses
              </Link>
            </li>
            <li aria-hidden="true" className="text-text-muted/60">
              /
            </li>
            <li className="font-medium text-text-primary truncate max-w-xs">
              {course.title}
            </li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-3">
          {/* Main content — cached */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <p className="overline text-primary mb-3">
                A course by {course.instructorName}
              </p>
              <h1 className="text-3xl md:text-4xl font-heading font-semibold text-text-primary leading-tight tracking-tight">
                {course.title}
              </h1>
            </div>

            <p className="text-text-secondary leading-relaxed text-lg">
              {course.description}
            </p>

            <div className="grid grid-cols-3 gap-4 py-6 border-t border-b border-border">
              <div className="text-center md:text-left">
                <div className="text-2xl font-heading font-semibold text-text-primary">
                  {lessons.length}
                </div>
                <div className="overline text-text-muted mt-1">Lessons</div>
              </div>
              <div className="text-center md:text-left border-l border-border pl-4">
                <div className="text-2xl font-heading font-semibold text-text-primary">
                  Free
                </div>
                <div className="overline text-text-muted mt-1">Cost</div>
              </div>
              <div className="text-center md:text-left border-l border-border pl-4">
                <div className="text-2xl font-heading font-semibold text-text-primary">
                  100%
                </div>
                <div className="overline text-text-muted mt-1">Online</div>
              </div>
            </div>

            <section>
              <h2 className="text-xl font-heading font-semibold text-text-primary mb-6">
                Course Content
              </h2>
              <ol className="space-y-3">
                {lessons.map((lesson, index) => (
                  <li
                    key={lesson.lessonId}
                    className="group flex items-start gap-4 rounded-[2px] border border-border bg-bg-primary p-4 transition-colors hover:border-border-strong"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-border bg-bg-tertiary font-mono text-xs font-bold tabular-nums text-text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-text-primary truncate">
                        {lesson.title}
                      </p>
                      {lesson.description && (
                        <p className="text-sm text-text-secondary mt-1 line-clamp-1">
                          {lesson.description}
                        </p>
                      )}
                      {lesson.videoDurationSeconds && (
                        <p className="font-mono text-xs tabular-nums text-text-muted mt-1">
                          {formatDuration(lesson.videoDurationSeconds)}
                        </p>
                      )}
                    </div>
                    {/* A lesson is "Coming soon" only when it has no
                        published content at all (no video and no text). */}
                    {!lesson.videoKey && !lesson.textContent && (
                      <Badge variant="secondary" size="sm">
                        Coming soon
                      </Badge>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="sticky top-24 rounded-[2px] border border-border-strong bg-bg-primary shadow-sharp p-6 space-y-5">
              <div>
                <div className="text-2xl font-heading font-semibold text-text-primary">
                  Free
                </div>
                <div className="overline text-text-muted mt-1">
                  No hidden fees
                </div>
              </div>

              <ul className="space-y-3">
                {[
                  `${lessons.filter((l) => l.videoKey).length} ${
                    lessons.filter((l) => l.videoKey).length === 1
                      ? "video lesson"
                      : "video lessons"
                  }`,
                  "Progress tracking",
                  "Resume anywhere",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[2px] border border-border bg-bg-secondary text-primary"
                      aria-hidden="true"
                    >
                      <svg
                        className="h-3.5 w-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </span>
                    <span className="text-sm text-text-primary">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-border">
                {/* Dynamic enrollment CTA — cookies() inside nested Suspense */}
                <Suspense
                  fallback={
                    <div className="h-12 rounded-[2px] bg-bg-tertiary animate-pulse" />
                  }
                >
                  <EnrollCTA courseId={courseId} />
                </Suspense>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

async function EnrollCTA({ courseId }: { courseId: string }) {
  const token = await getTokenFromCookie(); // cookies() — safe inside Suspense
  const enrollment = token
    ? await getEnrollment(courseId, token).catch(() => null)
    : null;

  if (enrollment) {
    return (
      <Link
        href={`/courses/${courseId}/lessons`}
        className="block w-full text-center rounded-[2px] border border-border-strong bg-primary px-6 py-3.5 text-white font-semibold text-base shadow-sharp-sm hover:bg-primary-hover transition-colors"
      >
        Continue learning →
      </Link>
    );
  }

  return <EnrollButton courseId={courseId} token={token} />;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${s}s`;
}

function CourseDetailSkeleton() {
  return (
    <div className="min-h-screen bg-bg-secondary">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 animate-pulse">
        <div className="h-4 bg-border rounded w-32 mb-8" />
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <div className="h-12 bg-bg-tertiary rounded w-3/4" />
            <div className="h-4 bg-bg-tertiary rounded w-1/4" />
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-16 bg-border rounded-lg" />
              ))}
            </div>
          </div>
          <div className="h-80 bg-bg-tertiary rounded-lg" />
        </div>
      </div>
    </div>
  );
}
