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
import { Course, CourseProgress, Lesson } from "@/types";

export const metadata = {
  title: "Dashboard — OboLearn",
};

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <Suspense fallback={<DashboardSkeleton />}>
          <DashboardContent />
        </Suspense>
      </div>
    </div>
  );
}

async function DashboardContent() {
  const user = await getSessionUser();
  if (!user) redirect("/auth/login?redirect=/dashboard");

  return (
    <>
      <div className="mb-8">
        <p className="overline text-primary mb-2">Your studies</p>
        <h1 className="text-3xl font-heading font-semibold text-text-primary tracking-tight">
          Welcome back{user.name ? `, ${user.name}` : ""}
        </h1>
        <p className="text-text-secondary mt-2">
          Pick up where you left off. You&apos;re making great progress!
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
        <div className="mx-auto h-24 w-24 rounded-full border border-border bg-bg-tertiary flex items-center justify-center mb-6 shadow-sm">
          <span className="text-5xl" aria-hidden="true">
            🎓
          </span>
        </div>
        <h2 className="text-2xl font-heading font-semibold text-text-primary mb-2">
          No courses yet
        </h2>
        <p className="text-text-secondary max-w-md mx-auto mb-6">
          Start your learning journey today. Browse our catalog and enroll in
          courses.
        </p>
        <Link
          href="/courses"
          className="inline-flex items-center justify-center rounded-lg border border-border bg-bg-primary px-6 py-3 text-text-primary font-medium shadow-sm hover:bg-bg-tertiary transition-colors"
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
            lessons: Lesson[];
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
          lessons.find((l) => !completedIds.has(l.lessonId)) ?? lessons[0];

        return (
          <Card
            key={course.courseId}
            variant="default"
            padding="none"
            className="flex flex-col shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
          >
            <div className="p-6 flex-1 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <h2 className="font-heading font-semibold text-xl text-text-primary leading-snug line-clamp-2">
                    {course.title}
                  </h2>
                  <p className="text-sm text-text-secondary mt-1">
                    {course.instructorName}
                  </p>
                </div>
                {progress?.courseCompleted && (
                  <Badge variant="success">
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
                <div className="flex items-center justify-between text-xs text-text-muted">
                  <span>
                    {progress.completedLessons} of {progress.totalLessons}{" "}
                    lessons
                  </span>
                  <span>{Math.round(percent)}% completed</span>
                </div>
              )}
            </div>

            <div className="px-6 pb-6 pt-2 border-t border-border">
              {nextLesson ? (
                <Link
                  href={`/courses/${course.courseId}/lessons/${nextLesson.lessonId}`}
                  className="block w-full text-center rounded-lg border border-border bg-bg-primary px-4 py-3 text-sm font-medium text-text-primary shadow-sm hover:bg-bg-tertiary transition-colors"
                >
                  {progress?.courseCompleted
                    ? "Review course"
                    : "Continue learning"}
                </Link>
              ) : (
                <Link
                  href={`/courses/${course.courseId}`}
                  className="block w-full text-center rounded-lg border border-border bg-bg-primary px-4 py-3 text-sm font-medium text-text-primary shadow-sm hover:bg-bg-tertiary transition-colors"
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
        <div className="h-10 bg-border rounded w-64 animate-pulse" />
        <div className="h-4 bg-border rounded w-48 animate-pulse" />
      </div>
      <div
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        aria-busy="true"
      >
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-lg border border-border bg-bg-primary p-6 animate-pulse space-y-4"
          >
            <div className="h-6 bg-border rounded w-3/4" />
            <div className="h-4 bg-border rounded w-1/2" />
            <div className="h-2 bg-border rounded" />
            <div className="h-10 bg-border rounded-lg mt-4" />
          </div>
        ))}
      </div>
    </div>
  );
}
