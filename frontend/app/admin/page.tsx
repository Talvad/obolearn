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
      fallback={
        <div className="animate-pulse h-32 bg-gray-100 dark:bg-slate-800 rounded-xl" />
      }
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
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Courses
          </h1>
          <p className="text-sm text-gray-600 dark:text-slate-400 mt-1">
            Manage your course content and lessons
          </p>
        </div>
        <Link href="/admin/courses/new">
          <Button className="shadow-lg shadow-indigo-500/30">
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
                d="M12 4v16m8-8H4"
              />
            </svg>
            New course
          </Button>
        </Link>
      </div>

      {courses.length === 0 ? (
        <Card padding="lg" className="text-center">
          <div className="mx-auto h-16 w-16 rounded-full bg-gray-100 dark:bg-slate-700 flex items-center justify-center mb-4">
            <span className="text-3xl">📚</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            No courses yet
          </h3>
          <p className="text-gray-600 dark:text-slate-400 mb-6">
            Create your first course to get started
          </p>
          <Link
            href="/admin/courses/new"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 text-white font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/30"
          >
            Create your first course
          </Link>
        </Card>
      ) : (
        <div className="rounded-2xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
              <thead className="bg-gray-50 dark:bg-slate-700">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Title
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Lessons
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Updated
                  </th>
                  <th className="relative px-6 py-3">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                {courses.map((course) => (
                  <tr
                    key={course.courseId}
                    className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {course.title}
                        </p>
                        <p className="text-sm text-gray-500 truncate max-w-xs">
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
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-slate-400">
                      {course.lessonCount}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(course.updatedAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`/admin/courses/${course.courseId}`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors"
                      >
                        Manage
                        <svg
                          className="h-4 w-4"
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
