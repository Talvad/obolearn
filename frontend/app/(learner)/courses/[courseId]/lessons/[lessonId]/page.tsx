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
    <div className="min-h-screen bg-bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm" aria-label="Breadcrumb">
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
            <li>
              <Link
                href={`/courses/${courseId}`}
                className="underline-offset-4 hover:underline hover:text-primary truncate max-w-xs transition-colors"
              >
                {course.title}
              </Link>
            </li>
            <li aria-hidden="true" className="text-text-muted/60">
              /
            </li>
            <li className="font-medium text-text-primary truncate max-w-xs">
              {lesson.title}
            </li>
          </ol>
        </nav>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Lesson content: video, text, or both */}
          <div className="lg:col-span-2 space-y-6">
            {lesson.contentType === "text" && (
              <div className="rounded-xl border border-border bg-bg-primary p-6 flex flex-col items-center justify-center gap-4 text-text-muted min-h-[300px]">
                <span className="text-6xl" aria-hidden="true">
                  📝
                </span>
                <p className="text-xl font-heading font-semibold text-text-primary">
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
              <div
                className="rounded-xl border border-border bg-bg-primary p-6 text-text-secondary leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: lesson.textContent,
                }}
              />
            )}
            {!lesson.videoKey && !lesson.textContent && (
              <div className="rounded-xl border border-border bg-bg-primary flex flex-col items-center justify-center gap-4 text-text-muted min-h-[300px]">
                <span className="text-6xl" aria-hidden="true">
                  📝
                </span>
                <p className="text-xl font-heading font-semibold text-text-primary">
                  No content yet
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-heading font-semibold text-text-primary">
                  {lesson.title}
                </h1>
                {lesson.description && (
                  <p className="mt-2 text-text-secondary">{lesson.description}</p>
                )}
              </div>
              {myProgress?.completed && (
                <Badge variant="success">
                  Completed
                </Badge>
              )}
            </div>

            {/* Prev / Next nav */}
            <div className="flex items-center justify-between gap-4 pt-4 border-t border-border">
              {prevLesson ? (
                <Link
                  href={`/courses/${courseId}/lessons/${prevLesson.lessonId}`}
                  className="flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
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
                  className="flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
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
            <div className="rounded-xl border border-border bg-bg-primary p-6 shadow-sm">
              <h2 className="overline text-primary mb-4">Course contents</h2>
              <ol className="space-y-1">
                {lessons.map((l, i) => {
                  const p = progressByLesson.get(l.lessonId);
                  const isActive = l.lessonId === lessonId;
                  return (
                    <li key={l.lessonId}>
                      <Link
                        href={`/courses/${courseId}/lessons/${l.lessonId}`}
                        className={[
                          "flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors duration-150",
                          isActive
                            ? "border border-primary bg-primary-light font-semibold"
                            : "border border-transparent text-text-muted hover:bg-bg-tertiary",
                        ].join(" ")}
                      >
                        <span
                          className={[
                            "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-xs font-bold",
                            p?.completed
                              ? "border-success bg-success-light text-success"
                              : isActive
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-border bg-bg-tertiary text-text-muted",
                          ].join(" ")}
                        >
                          {p?.completed ? "✓" : i + 1}
                        </span>
                        <span className="truncate flex-1">{l.title}</span>
                        {isActive && (
                          <span
                            className="h-2 w-2 rounded-full bg-primary shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ol>

              {progressData && (
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="flex items-center justify-between mb-3">
                    <span className="overline text-text-muted">
                      Your progress
                    </span>
                    <Badge
                      variant={
                        progressData.courseCompleted ? "success" : "secondary"
                      }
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
                  <div className="w-full bg-bg-tertiary rounded-full overflow-hidden border border-border h-2">
                    <div
                      className="bg-primary h-full transition-all duration-500"
                      style={{
                        width: `${progressData.totalLessons ? (progressData.completedLessons / progressData.totalLessons) * 100 : 0}%`,
                      }}
                    />
                  </div>
                  <p className="text-xs text-text-muted mt-2">
                    {progressData.completedLessons} of{" "}
                    {progressData.totalLessons} lessons completed
                  </p>
                  {progressData.courseCompleted && (
                    <div className="mt-4 p-4 border border-success/20 bg-success-light text-success rounded-lg text-center">
                      <p className="font-semibold">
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
    <div className="min-h-screen bg-bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
        <div className="h-4 bg-border rounded w-64 mb-6" />
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <div className="h-48 bg-bg-tertiary rounded-xl" />
            <div className="h-8 bg-border rounded w-1/2" />
          </div>
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-12 bg-border rounded-md" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
