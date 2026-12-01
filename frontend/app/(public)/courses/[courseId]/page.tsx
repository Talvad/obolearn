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
  // "use cache";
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
    <div className="grain min-h-screen bg-paper">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-ink-soft">
            <li>
              <Link
                href="/courses"
                className="underline-offset-4 hover:underline hover:text-terracotta transition-colors"
              >
                Courses
              </Link>
            </li>
            <li aria-hidden="true" className="text-ink-soft/60">
              /
            </li>
            <li className="font-medium text-ink truncate max-w-xs">
              {course.title}
            </li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-3">
          {/* Main content — cached */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <p className="overline text-terracotta mb-3">
                A course by {course.instructorName}
              </p>
              <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink leading-tight tracking-tight">
                {course.title}
              </h1>
            </div>

            <p className="text-ink-soft leading-relaxed text-lg">
              {course.description}
            </p>

            <div className="grid grid-cols-3 gap-4 py-6 border-t-2 border-b-2 border-ink">
              <div className="text-center md:text-left">
                <div className="font-display text-3xl font-semibold text-forest">
                  {lessons.length}
                </div>
                <div className="overline text-ink-soft mt-1">Lessons</div>
              </div>
              <div className="text-center md:text-left border-l-2 border-line pl-4">
                <div className="font-display text-3xl font-semibold text-forest">
                  Free
                </div>
                <div className="overline text-ink-soft mt-1">Cost</div>
              </div>
              <div className="text-center md:text-left border-l-2 border-line pl-4">
                <div className="font-display text-3xl font-semibold text-forest">
                  100%
                </div>
                <div className="overline text-ink-soft mt-1">Online</div>
              </div>
            </div>

            <section>
              <h2 className="font-display text-2xl font-semibold text-ink mb-6">
                Course Content
              </h2>
              <ol className="space-y-3">
                {lessons.map((lesson, index) => (
                  <li
                    key={lesson.lessonId}
                    className="group flex items-start gap-4 rounded-[2px] border-2 border-line bg-cream p-4 transition-colors hover:border-ink"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border-2 border-ink bg-paper-soft font-display text-sm font-bold text-ink">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-ink truncate">
                        {lesson.title}
                      </p>
                      {lesson.description && (
                        <p className="text-sm text-ink-soft mt-1 line-clamp-1">
                          {lesson.description}
                        </p>
                      )}
                      {lesson.videoDurationSeconds && (
                        <p className="text-xs text-ink-soft/80 mt-1">
                          {formatDuration(lesson.videoDurationSeconds)}
                        </p>
                      )}
                    </div>
                    {!lesson.videoKey && (
                      <Badge color="yellow" size="sm">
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
            <div className="sticky top-24 rounded-[4px] border-2 border-ink bg-cream p-6 shadow-print space-y-5">
              <div>
                <div className="font-display text-4xl font-semibold text-ink">
                  Free
                </div>
                <div className="overline text-ink-soft mt-1">
                  No hidden fees
                </div>
              </div>

              <ul className="space-y-3">
                {[
                  `${lessons.length} video lessons`,
                  "Progress tracking",
                  "Resume anywhere",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[2px] border border-ink bg-forest text-cream"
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
                    <span className="text-sm text-ink">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t-2 border-line">
                {/* Dynamic enrollment CTA — cookies() inside nested Suspense */}
                <Suspense
                  fallback={
                    <div className="h-12 rounded-[2px] bg-line/60 animate-pulse" />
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
        className="press block w-full text-center rounded-[2px] border-2 border-ink bg-terracotta px-6 py-3.5 text-cream font-semibold text-lg shadow-print-sm hover:shadow-print transition-all"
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
    <div className="min-h-screen bg-paper">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 animate-pulse">
        <div className="h-4 bg-line/60 rounded w-32 mb-8" />
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <div className="h-12 bg-line/60 rounded w-3/4" />
            <div className="h-4 bg-line/60 rounded w-1/4" />
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-16 bg-line/60 rounded-[2px]" />
              ))}
            </div>
          </div>
          <div className="h-80 bg-line/60 rounded-[4px]" />
        </div>
      </div>
    </div>
  );
}
