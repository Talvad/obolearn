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
    <div className="grain min-h-screen bg-paper">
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
      <div className="rounded-[4px] border-2 border-dashed border-ink/40 bg-cream p-16 text-center text-ink-soft">
        <p className="font-display text-xl">Courses coming soon.</p>
      </div>
    );
  }

  return (
    <div className="stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
          className="rounded-[4px] border-2 border-line overflow-hidden animate-pulse"
        >
          <div className="h-44 bg-line/60" />
          <div className="p-5 space-y-3">
            <div className="h-5 bg-line/60 rounded w-3/4" />
            <div className="h-3 bg-line/60 rounded w-full" />
            <div className="h-3 bg-line/60 rounded w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}
