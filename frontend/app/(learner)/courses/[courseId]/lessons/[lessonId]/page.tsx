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
  getCourseProgress,
  getEnrollment,
} from "@/lib/api/client";
import { getTokenFromCookie } from "@/lib/auth/session";
import { VideoPlayer } from "@/components/video/VideoPlayer";
import { Badge } from "@/components/ui/Badge";
import { ContentType } from "@/types";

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

  const progressByLesson = new Map(
    progressData?.lessons.map((p) => [p.lessonId, p]) ?? [],
  );

  const currentIndex = lessons.findIndex((l) => l.lessonId === lessonId);
  const prevLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;
  const myProgress = progressByLesson.get(lessonId);

  return (
    <div className="grain min-h-screen bg-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm" aria-label="Breadcrumb">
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
            <li>
              <Link
                href={`/courses/${courseId}`}
                className="underline-offset-4 hover:underline hover:text-terracotta truncate max-w-xs transition-colors"
              >
                {course.title}
              </Link>
            </li>
            <li aria-hidden="true" className="text-ink-soft/60">
              /
            </li>
            <li className="font-medium text-ink truncate max-w-xs">
              {lesson.title}
            </li>
          </ol>
        </nav>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Lesson content: video, text, or both */}
          <div className="lg:col-span-2 space-y-6">
            {lesson.contentType === "text" && (
              <div className="rounded-[4px] border-2 border-ink bg-paper-deep p-6 flex flex-col items-center justify-center gap-4 text-ink-soft min-h-[300px]">
                <span className="text-6xl" aria-hidden="true">
                  📝
                </span>
                <p className="font-display text-xl font-semibold">
                  Text lesson — no video
                </p>
              </div>
            )}
            {(lesson.contentType === "video" ||
              lesson.contentType === "both") && lesson.videoKey && (
              <VideoPlayer
                courseId={courseId}
                lessonId={lessonId}
                lastPositionSeconds={myProgress?.lastPositionSeconds}
                token={token}
              />
            )}
            {lesson.textContent && (
              <div className="rounded-[4px] border-2 border-ink bg-paper-deep p-6 text-ink-soft leading-relaxed whitespace-pre-line">
                {lesson.textContent.split("\n\n").map((para, i) => (
                  <p key={i} className="mb-4">
                    {para}
                  </p>
                ))}
              </div>
            )}
            {!lesson.videoKey && !lesson.textContent && (
              <div className="rounded-[4px] border-2 border-ink bg-paper-deep flex flex-col items-center justify-center gap-4 text-ink-soft min-h-[300px]">
                <span className="text-6xl" aria-hidden="true">
                  📝
                </span>
                <p className="font-display text-xl font-semibold">
                  No content yet
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-3xl font-semibold text-ink">
                  {lesson.title}
                </h1>
                {lesson.description && (
                  <p className="mt-2 text-ink-soft">{lesson.description}</p>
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
                      aria-hidden="true"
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
            <div className="flex items-center justify-between gap-4 pt-4 border-t-2 border-ink">
              {prevLesson ? (
                <Link
                  href={`/courses/${courseId}/lessons/${prevLesson.lessonId}`}
                  className="flex items-center gap-2 text-sm font-semibold text-ink underline-offset-4 hover:underline hover:text-forest transition-colors"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                  <span className="truncate max-w-[200px]">
                    {prevLesson.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {nextLesson && (
                <Link
                  href={`/courses/${courseId}/lessons/${nextLesson.lessonId}`}
                  className="flex items-center gap-2 text-sm font-semibold text-ink underline-offset-4 hover:underline hover:text-forest transition-colors"
                >
                  <span className="truncate max-w-[200px]">
                    {nextLesson.title}
                  </span>
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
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
            <div className="rounded-[4px] border-2 border-ink bg-cream p-6 shadow-print-sm">
              <h2 className="overline text-terracotta mb-4">Course contents</h2>
              <ol className="space-y-1">
                {lessons.map((l, i) => {
                  const p = progressByLesson.get(l.lessonId);
                  const isActive = l.lessonId === lessonId;
                  return (
                    <li key={l.lessonId}>
                      <Link
                        href={`/courses/${courseId}/lessons/${l.lessonId}`}
                        className={[
                          "flex items-center gap-3 rounded-[2px] px-3 py-3 text-sm transition-colors duration-150",
                          isActive
                            ? "border-2 border-ink bg-forest text-cream font-semibold shadow-print-sm"
                            : "border-2 border-transparent text-ink hover:bg-paper-soft",
                        ].join(" ")}
                      >
                        <span
                          className={[
                            "flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] border text-xs font-bold",
                            p?.completed
                              ? "border-ink bg-gold text-cream"
                              : isActive
                                ? "border-cream/60 bg-cream/10 text-cream"
                                : "border-line bg-paper-soft text-ink-soft",
                          ].join(" ")}
                        >
                          {p?.completed ? "✓" : i + 1}
                        </span>
                        <span className="truncate flex-1">{l.title}</span>
                        {isActive && (
                          <span
                            className="h-2 w-2 rounded-full bg-terracotta shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ol>

              {progressData && (
                <div className="mt-6 pt-6 border-t-2 border-line">
                  <div className="flex items-center justify-between mb-3">
                    <span className="overline text-ink-soft">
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
                  <div className="w-full bg-ink/10 rounded-[1px] h-2.5 overflow-hidden border border-ink/20">
                    <div
                      className="progress-fill h-2.5 transition-all duration-500"
                      style={{
                        width: `${progressData.totalLessons ? (progressData.completedLessons / progressData.totalLessons) * 100 : 0}%`,
                      }}
                    />
                  </div>
                  <p className="text-xs text-ink-soft mt-2">
                    {progressData.completedLessons} of{" "}
                    {progressData.totalLessons} lessons completed
                  </p>
                  {progressData.courseCompleted && (
                    <div className="mt-4 p-4 border-2 border-ink bg-gold rounded-[2px] text-center shadow-print-sm">
                      <p className="text-cream font-semibold">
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
    </div>
  );
}

function LessonSkeleton() {
  return (
    <div className="min-h-screen bg-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
        <div className="h-4 bg-line/60 rounded w-64 mb-6" />
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <div className="aspect-video rounded-[4px] bg-line/60" />
            <div className="h-8 bg-line/60 rounded w-1/2" />
          </div>
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-12 bg-line/60 rounded-[2px]" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
