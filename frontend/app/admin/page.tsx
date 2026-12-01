/**
 * Admin course list — Task 12.
 */

import { Suspense } from "react";
import Link from "next/link";
import { getTokenFromCookie } from "@/lib/auth/session";
import { listCourses } from "@/lib/api/client";
import { AdminAuthGuard } from "@/components/auth/AdminAuthGuard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const metadata = { title: "Admin — OboLearn" };

export default function AdminPage() {
  return (
    <Suspense
      fallback={<div className="animate-pulse h-32 bg-line/60 rounded-[4px]" />}
    >
      <AdminContent />
    </Suspense>
  );
}

async function AdminContent() {
  // AdminAuthGuard calls cookies() — safe inside this Suspense boundary
  return (
    <AdminAuthGuard>
      <AdminCourseList />
    </AdminAuthGuard>
  );
}

async function AdminCourseList() {
  const token = await getTokenFromCookie();
  const courses = token ? await listCourses({ token, revalidate: 0 }) : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="overline text-terracotta mb-2">Studio</p>
          <h1 className="font-display text-3xl font-semibold text-ink tracking-tight">
            Courses
          </h1>
          <p className="text-sm text-ink-soft mt-1">
            Manage your course content and lessons
          </p>
        </div>
        <Link href="/admin/courses/new">
          <Button>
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
                d="M12 4v16m8-8H4"
              />
            </svg>
            New course
          </Button>
        </Link>
      </div>

      {courses.length === 0 ? (
        <Card padding="lg" className="text-center">
          <div className="mx-auto h-16 w-16 rounded-full border-2 border-ink bg-paper-soft flex items-center justify-center mb-4">
            <span className="text-3xl" aria-hidden="true">
              📚
            </span>
          </div>
          <h3 className="font-display text-xl font-semibold text-ink mb-2">
            No courses yet
          </h3>
          <p className="text-ink-soft mb-6">
            Create your first course to get started
          </p>
          <Link
            href="/admin/courses/new"
            className="press inline-flex items-center justify-center rounded-[2px] border-2 border-ink bg-forest px-6 py-3 text-cream font-semibold shadow-print-sm hover:shadow-print transition-all"
          >
            Create your first course
          </Link>
        </Card>
      ) : (
        <div className="rounded-[4px] border-2 border-ink bg-cream shadow-print-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y-2 divide-line">
              <thead className="bg-paper-soft">
                <tr>
                  <th className="px-6 py-4 text-left overline text-ink-soft">
                    Title
                  </th>
                  <th className="px-6 py-4 text-left overline text-ink-soft">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left overline text-ink-soft">
                    Lessons
                  </th>
                  <th className="px-6 py-4 text-left overline text-ink-soft">
                    Updated
                  </th>
                  <th className="relative px-6 py-3">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-line">
                {courses.map((course) => (
                  <tr
                    key={course.courseId}
                    className="hover:bg-paper-soft/60 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-ink">{course.title}</p>
                        <p className="text-sm text-ink-soft truncate max-w-xs">
                          {course.description}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        color={
                          course.status === "published" ? "green" : "yellow"
                        }
                      >
                        {course.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-ink-soft">
                      {course.lessonCount}
                    </td>
                    <td className="px-6 py-4 text-sm text-ink-soft">
                      {new Date(course.updatedAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`/admin/courses/${course.courseId}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-forest underline-offset-4 hover:underline"
                      >
                        Manage
                        <svg
                          className="h-4 w-4"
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
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
