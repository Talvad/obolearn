/**
 * Public course catalog — Task 9.
 *
 * Static shell: "use cache" on the course list fetch, tagged 'courses'.
 * Cache is invalidated when admin publishes a course (revalidateTag).
 */

import { Suspense } from "react";
import { listPublicCourses } from "@/lib/api/client";
import { CourseCard } from "@/components/course/CourseCard";
import { Header } from "@/components/ui/Header";
import { Section } from "@/components/ui/Section";

// Cache the course list; invalidated by revalidateTag('courses', 'max')
async function getCourses() {
  "use cache";
  return listPublicCourses({ tags: ["public-courses"] });
}

function HeaderFallback() {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <span className="text-xl font-bold text-indigo-600">OboLearn</span>
        </div>
      </div>
    </header>
  );
}

export const metadata = {
  title: "Browse Courses — OboLearn",
  description: "Explore our growing library of free video courses.",
};

export default async function CoursesPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <Suspense fallback={<HeaderFallback />}>
        <Header />
      </Suspense>
      <main>
        <Section
          title="Browse Courses"
          subtitle="Explore our growing library of free video courses"
        >
          <Suspense fallback={<CoursesGridFallback />}>
            <CoursesGrid />
          </Suspense>
        </Section>
      </main>
      <footer className="border-t border-gray-200 dark:border-slate-700 py-8 text-center text-sm text-gray-500">
        © 2025 OboLearn. All rights reserved.
      </footer>
    </div>
  );
}

async function CoursesGrid() {
  const courses = await getCourses();

  if (courses.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-300 dark:border-slate-700 p-16 text-center text-gray-500 bg-white dark:bg-slate-800">
        <p className="text-lg">Courses coming soon.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {courses.map((course) => (
        <CourseCard key={course.courseId} course={course} />
      ))}
    </div>
  );
}

function CoursesGridFallback() {
  return (
    <div
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      aria-busy="true"
    >
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden animate-pulse"
        >
          <div className="h-44 bg-gray-200 dark:bg-slate-700" />
          <div className="p-5 space-y-3">
            <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-3/4" />
            <div className="h-3 bg-gray-200 dark:bg-slate-700 rounded w-full" />
            <div className="h-3 bg-gray-200 dark:bg-slate-700 rounded w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}
