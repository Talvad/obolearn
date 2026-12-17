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
      fallback={<div className="animate-pulse h-32 bg-border-soft rounded-lg" />}
    >
      <AdminContent />
    </Suspense>
  );
}

async function AdminContent() {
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
          <p className="overline text-accent mb-2">Studio</p>
          <h1 className="text-2xl font-semibold text-foreground tracking-tight">
            Courses
          </h1>
          <p className="text-sm text-muted mt-1">
            Manage your course content and lessons
          </p>
        </div>
        <Link href="/admin/courses/new">
          <Button size="sm">
            New course
          </Button>
        </Link>
      </div>

      {courses.length === 0 ? (
        <Card padding="lg" className="text-center">
          <div className="mx-auto h-16 w-16 rounded-full border border-border bg-surface flex items-center justify-center mb-4">
            <span className="text-3xl" aria-hidden="true">
              📚
            </span>
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            No courses yet
          </h3>
          <p className="text-muted mb-6">
            Create your first course to get started
          </p>
          <Link
            href="/admin/courses/new"
            className="inline-flex items-center justify-center rounded-md border border-border bg-background px-6 py-3 text-foreground font-semibold shadow-sm hover:bg-surface transition-colors"
          >
            Create your first course
          </Link>
        </Card>
      ) : (
        <div className="rounded-lg border border-border bg-background shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-border">
              <thead className="bg-surface">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-muted-soft uppercase tracking-wider">
                    Title
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-muted-soft uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-muted-soft uppercase tracking-wider">
                    Lessons
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-muted-soft uppercase tracking-wider">
                    Updated
                  </th>
                  <th className="relative px-6 py-3">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {courses.map((course) => (
                  <tr
                    key={course.courseId}
                    className="hover:bg-surface-soft transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-foreground">{course.title}</p>
                        <p className="text-sm text-muted truncate max-w-xs">
                          {course.description}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={
                          course.status === "published" ? "success" : "warning"
                        }
                      >
                        {course.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted">
                      {course.lessonCount}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted">
                      {new Date(course.updatedAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`/admin/courses/${course.courseId}`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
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
