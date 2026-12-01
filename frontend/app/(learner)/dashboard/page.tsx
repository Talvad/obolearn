/**
 * Learner dashboard — Task 11.
 */

import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser, getTokenFromCookie } from "@/lib/auth/session";
import {
  listEnrollments,
  getCourse,
  listLessons,
  getCourseProgress,
} from "@/lib/api/client";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Course, CourseProgress } from "@/types";

export const metadata = {
  title: "Dashboard — OboLearn",
};

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardContent />
      </Suspense>
    </div>
  );
}

async function DashboardContent() {
  const user = await getSessionUser();
  if (!user) redirect("/auth/login?redirect=/dashboard");

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Welcome back{user.name ? `, ${user.name}` : ""}
        </h1>
        <p className="text-gray-600 dark:text-slate-400 mt-1">
          Pick up where you left off. You're making great progress!
        </p>
      </div>
      <EnrolledCourses />
    </>
  );
}

async function EnrolledCourses() {
  const token = await getTokenFromCookie();
  if (!token) return null;

  const enrollments = await listEnrollments(token);

  if (enrollments.length === 0) {
    return (
      <Card padding="lg" className="text-center">
        <div className="mx-auto h-24 w-24 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center mb-6">
          <span className="text-5xl">🎓</span>
        </div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          No courses yet
        </h2>
        <p className="text-gray-600 dark:text-slate-400 max-w-md mx-auto mb-6">
          Start your learning journey today. Browse our catalog and enroll in
          courses.
        </p>
        <Link
          href="/courses"
          className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 text-white font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/30"
        >
          Browse courses
        </Link>
      </Card>
    );
  }

  const courseData = await Promise.allSettled(
    enrollments.map(async (enrollment) => {
      const [course, lessons, progress] = await Promise.all([
        getCourse(enrollment.courseId, { revalidate: 0, token }),
        listLessons(enrollment.courseId, { revalidate: 0, token }),
        getCourseProgress(enrollment.courseId, token).catch(() => null),
      ]);
      return { course, lessons, progress };
    }),
  );

  const resolved = courseData
    .filter((r) => r.status === "fulfilled")
    .map(
      (r) =>
        (
          r as PromiseFulfilledResult<{
            course: Course;
            lessons: any[];
            progress: CourseProgress | null;
          }>
        ).value,
    );

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {resolved.map(({ course, lessons, progress }) => {
        const percent =
          progress && progress.totalLessons > 0
            ? (progress.completedLessons / progress.totalLessons) * 100
            : 0;

        const completedIds = new Set(
          progress?.lessons.filter((l) => l.completed).map((l) => l.lessonId),
        );
        const nextLesson =
          lessons.find((l: any) => !completedIds.has(l.lessonId)) ?? lessons[0];

        return (
          <Card
            key={course.courseId}
            variant="default"
            padding="none"
            className="flex flex-col"
          >
            <div className="p-6 flex-1 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <h2 className="font-bold text-gray-900 dark:text-white leading-snug line-clamp-2">
                    {course.title}
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
                    {course.instructorName}
                  </p>
                </div>
                {progress?.courseCompleted && (
                  <Badge
                    color="green"
                    icon={
                      <svg
                        className="h-4 w-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    }
                  >
                    Completed
                  </Badge>
                )}
              </div>

              <ProgressBar
                value={percent}
                label={`${course.title} progress`}
                showValue
              />

              {progress && (
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-slate-400">
                  <span>
                    {progress.completedLessons} of {progress.totalLessons}{" "}
                    lessons
                  </span>
                  <span>{Math.round(percent)}% completed</span>
                </div>
              )}
            </div>

            <div className="px-6 pb-6 pt-2 border-t border-gray-100 dark:border-slate-700">
              {nextLesson ? (
                <Link
                  href={`/courses/${course.courseId}/lessons/${nextLesson.lessonId}`}
                  className="block w-full text-center rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-3 text-sm font-semibold text-white hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/20"
                >
                  {progress?.courseCompleted
                    ? "Review course"
                    : "Continue learning"}
                </Link>
              ) : (
                <Link
                  href={`/courses/${course.courseId}`}
                  className="block w-full text-center rounded-xl border border-gray-300 dark:border-slate-600 px-4 py-3 text-sm font-medium text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
                >
                  View course details
                </Link>
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <div className="h-10 bg-gray-200 dark:bg-slate-700 rounded w-64 animate-pulse" />
        <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-48 animate-pulse" />
      </div>
      <div
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        aria-busy="true"
      >
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-2xl border border-gray-200 dark:border-slate-700 p-6 animate-pulse space-y-4"
          >
            <div className="h-6 bg-gray-200 dark:bg-slate-700 rounded w-3/4" />
            <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-1/2" />
            <div className="h-2 bg-gray-200 dark:bg-slate-700 rounded" />
            <div className="h-10 bg-gray-200 dark:bg-slate-700 rounded-lg mt-4" />
          </div>
        ))}
      </div>
    </div>
  );
}
