/**
 * Lesson watch page — Task 10.
 * All cookies()/auth access is inside a Suspense boundary.
 */

import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import {
  getCourse,
  listLessons,
  getVideoSignedUrl,
  getCourseProgress,
  getEnrollment,
} from "@/lib/api/client";
import { getTokenFromCookie } from "@/lib/auth/session";
import { VideoPlayer } from "@/components/video/VideoPlayer";
import { Badge } from "@/components/ui/Badge";

interface PageProps {
  params: Promise<{ courseId: string; lessonId: string }>;
}

export default function LessonPage({ params }: PageProps) {
  return (
    <Suspense fallback={<LessonSkeleton />}>
      <LessonContent params={params} />
    </Suspense>
  );
}

async function LessonContent({ params }: PageProps) {
  const { courseId, lessonId } = await params;

  // cookies() inside Suspense — streams at request time
  const token = await getTokenFromCookie();
  if (!token)
    redirect(`/auth/login?redirect=/courses/${courseId}/lessons/${lessonId}`);

  const enrollment = await getEnrollment(courseId, token).catch(() => null);
  if (!enrollment) redirect(`/courses/${courseId}`);

  const [course, lessons, progressData] = await Promise.all([
    getCourse(courseId, { revalidate: 0, token }),
    listLessons(courseId, { revalidate: 0, token }),
    getCourseProgress(courseId, token).catch(() => null),
  ]);

  if (!course) notFound();

  const lesson = lessons.find((l) => l.lessonId === lessonId);
  if (!lesson) notFound();

  let signedUrl: string | null = null;
  if (lesson.videoKey) {
    try {
      const result = await getVideoSignedUrl(lessonId, courseId, token);
      signedUrl = result.signedUrl;
    } catch {
      // Video might not be available yet
    }
  }

  const progressByLesson = new Map(
    progressData?.lessons.map((p) => [p.lessonId, p]) ?? [],
  );

  const currentIndex = lessons.findIndex((l) => l.lessonId === lessonId);
  const prevLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;
  const myProgress = progressByLesson.get(lessonId);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm" aria-label="Breadcrumb">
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
          <li>
            <Link
              href={`/courses/${courseId}`}
              className="hover:text-indigo-600 truncate max-w-xs transition-colors"
            >
              {course.title}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-gray-900 dark:text-white truncate max-w-xs">
            {lesson.title}
          </li>
        </ol>
      </nav>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Video + controls */}
        <div className="lg:col-span-2 space-y-6">
          {signedUrl ? (
            <VideoPlayer
              signedUrl={signedUrl}
              courseId={courseId}
              lessonId={lessonId}
              lastPositionSeconds={myProgress?.lastPositionSeconds}
              token={token}
            />
          ) : (
            <div className="aspect-video rounded-2xl border border-gray-200 dark:border-slate-700 bg-gray-100 dark:bg-slate-800 flex flex-col items-center justify-center gap-4 text-gray-500 dark:text-slate-400 shadow-sm">
              <span className="text-6xl">🎬</span>
              <p className="font-semibold">Video coming soon</p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {lesson.title}
              </h1>
              {lesson.description && (
                <p className="mt-2 text-gray-600 dark:text-slate-400">
                  {lesson.description}
                </p>
              )}
            </div>
            {myProgress?.completed && (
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

          {/* Prev / Next nav */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-slate-700">
            {prevLesson ? (
              <Link
                href={`/courses/${courseId}/lessons/${prevLesson.lessonId}`}
                className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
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
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                {prevLesson.title}
              </Link>
            ) : (
              <span />
            )}
            {nextLesson && (
              <Link
                href={`/courses/${courseId}/lessons/${nextLesson.lessonId}`}
                className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                {nextLesson.title}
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
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            )}
          </div>
        </div>

        {/* Lesson list sidebar */}
        <aside className="space-y-6">
          <div className="rounded-2xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm">
            <h2 className="text-sm font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wide mb-4">
              Course contents
            </h2>
            <ol className="space-y-2">
              {lessons.map((l, i) => {
                const p = progressByLesson.get(l.lessonId);
                const isActive = l.lessonId === lessonId;
                return (
                  <li key={l.lessonId}>
                    <Link
                      href={`/courses/${courseId}/lessons/${l.lessonId}`}
                      className={[
                        "flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all duration-200",
                        isActive
                          ? "bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 text-indigo-700 dark:text-indigo-300 font-semibold"
                          : "text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700/50",
                      ].join(" ")}
                    >
                      <span
                        className={[
                          "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                          p?.completed
                            ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                            : "bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-400",
                        ].join(" ")}
                      >
                        {p?.completed ? "✓" : i + 1}
                      </span>
                      <span className="truncate flex-1">{l.title}</span>
                      {l.lessonId === lessonId && isActive && (
                        <div className="flex h-2 w-2 rounded-full bg-indigo-600" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ol>

            {progressData && (
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-gray-700 dark:text-slate-300">
                    Your progress
                  </span>
                  <Badge
                    color={progressData.courseCompleted ? "green" : "gray"}
                    size="sm"
                  >
                    {Math.round(
                      (progressData.completedLessons /
                        progressData.totalLessons) *
                        100,
                    )}
                    %
                  </Badge>
                </div>
                <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2.5 rounded-full transition-all duration-500"
                    style={{
                      width: `${progressData.totalLessons ? (progressData.completedLessons / progressData.totalLessons) * 100 : 0}%`,
                    }}
                  />
                </div>
                <p className="text-xs text-gray-500 dark:text-slate-400 mt-2">
                  {progressData.completedLessons} of {progressData.totalLessons}{" "}
                  lessons completed
                </p>
                {progressData.courseCompleted && (
                  <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl text-center">
                    <p className="text-green-700 dark:text-green-300 font-medium flex items-center justify-center gap-2">
                      <svg
                        className="h-5 w-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      🎉 Course completed!
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

function LessonSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
      <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-64 mb-6" />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <div className="aspect-video rounded-2xl bg-gray-200 dark:bg-slate-700" />
          <div className="h-8 bg-gray-200 dark:bg-slate-700 rounded w-1/2" />
        </div>
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-12 bg-gray-200 dark:bg-slate-700 rounded-xl"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
