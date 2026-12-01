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
import { ProgressBar } from "@/components/ui/ProgressBar";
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
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="mb-8 text-sm" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-gray-500 dark:text-slate-400">
          <li>
            <Link
              href="/courses"
              className="hover:text-indigo-600 transition-colors"
            >
              Courses
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-gray-900 dark:text-white truncate max-w-xs">
            {course.title}
          </li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-3">
        {/* Main content — cached */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
              {course.title}
            </h1>
            <p className="mt-3 text-lg text-gray-600 dark:text-slate-300">
              By{" "}
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                {course.instructorName}
              </span>
            </p>
          </div>

          <p className="text-gray-700 dark:text-slate-300 leading-relaxed text-lg">
            {course.description}
          </p>

          <div className="grid grid-cols-3 gap-4 py-6 border-t border-b border-gray-200 dark:border-slate-700">
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                {lessons.length}
              </div>
              <div className="text-sm text-gray-500 dark:text-slate-400">
                Lessons
              </div>
            </div>
            <div className="text-center border-l border-gray-200 dark:border-slate-700">
              <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                Free
              </div>
              <div className="text-sm text-gray-500 dark:text-slate-400">
                Cost
              </div>
            </div>
            <div className="text-center border-l border-gray-200 dark:border-slate-700">
              <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                100%
              </div>
              <div className="text-sm text-gray-500 dark:text-slate-400">
                Online
              </div>
            </div>
          </div>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Course Content
            </h2>
            <ol className="space-y-3">
              {lessons.map((lesson, index) => (
                <li
                  key={lesson.lessonId}
                  className="group flex items-start gap-4 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 transition-colors hover:border-indigo-200 dark:hover:border-indigo-800"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-sm font-bold text-indigo-700 dark:text-indigo-300">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {lesson.title}
                    </p>
                    {lesson.description && (
                      <p className="text-sm text-gray-600 dark:text-slate-400 mt-1 line-clamp-1">
                        {lesson.description}
                      </p>
                    )}
                    {lesson.videoDurationSeconds && (
                      <p className="text-xs text-gray-500 mt-1">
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
          <div className="sticky top-24 rounded-2xl border border-gray-200 dark:border-slate-700 bg-gradient-to-br from-white to-gray-50 dark:from-slate-800 dark:to-slate-900 p-6 shadow-lg shadow-indigo-500/10 space-y-5">
            <div>
              <div className="text-4xl font-bold text-gray-900 dark:text-white">
                Free
              </div>
              <div className="text-sm text-gray-500 dark:text-slate-400">
                No hidden fees
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <span className="text-sm text-gray-700 dark:text-slate-300">
                  {lessons.length} video lessons
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <span className="text-sm text-gray-700 dark:text-slate-300">
                  Progress tracking
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                </div>
                <span className="text-sm text-gray-700 dark:text-slate-300">
                  Resume anywhere
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200 dark:border-slate-700">
              {/* Dynamic enrollment CTA — cookies() inside nested Suspense */}
              <Suspense
                fallback={
                  <div className="h-12 rounded-xl bg-gray-200 dark:bg-slate-700 animate-pulse" />
                }
              >
                <EnrollCTA courseId={courseId} />
              </Suspense>
            </div>
          </div>
        </aside>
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
        className="block w-full text-center rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-3.5 text-white font-semibold text-lg hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg shadow-green-500/30 hover:shadow-xl hover:shadow-green-500/40"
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
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 animate-pulse">
      <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-32 mb-8" />
      <div className="grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <div className="h-10 bg-gray-200 dark:bg-slate-700 rounded w-3/4" />
          <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-1/4" />
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-16 bg-gray-200 dark:bg-slate-700 rounded-xl"
              />
            ))}
          </div>
        </div>
        <div className="h-80 bg-gray-200 dark:bg-slate-700 rounded-2xl" />
      </div>
    </div>
  );
}
