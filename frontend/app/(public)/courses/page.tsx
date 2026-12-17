/**
 * Public course catalog — Task 9.
 *
 * Static shell: "use cache" on the course list fetch, tagged 'courses'.
 * Cache is invalidated when admin publishes a course (revalidateTag).
 */

import { Suspense } from "react";
import { listPublicCourses } from "@/lib/api/client";
import { CourseCard } from "@/components/course/CourseCard";
import { Section } from "@/components/ui/Section";

// Cache the course list; invalidated by revalidateTag('courses', 'max')
async function getCourses() {
  "use cache";
  return listPublicCourses({ tags: ["public-courses"] });
}

export const metadata = {
  title: "Browse Courses — OboLearn",
  description: "Explore our growing library of free video courses.",
};

export default async function CoursesPage() {
  return (
    <div className="min-h-screen bg-bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Section
          overline="The catalog"
          title="Browse Courses"
          subtitle="Explore our growing library of free video courses"
        >
          <Suspense fallback={<CoursesGridFallback />}>
            <CoursesGrid />
          </Suspense>
        </Section>
      </div>
    </div>
  );
}

async function CoursesGrid() {
  const courses = await getCourses();

  if (courses.length === 0) {
    return (
      <div className="rounded-[2px] border border-dashed border-border-strong/40 bg-bg-primary p-16 text-center text-text-muted">
        <p className="font-heading text-xl">Courses coming soon.</p>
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
          className="rounded-[2px] border border-border bg-bg-primary overflow-hidden animate-pulse"
        >
          <div className="h-48 bg-bg-tertiary" />
          <div className="p-5 space-y-3">
            <div className="h-4 bg-border rounded-[2px] w-3/4" />
            <div className="h-3 bg-border rounded-[2px] w-full" />
            <div className="h-3 bg-border rounded-[2px] w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}
