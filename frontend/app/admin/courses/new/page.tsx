import { Suspense } from "react";
import { AdminAuthGuard } from "@/components/auth/AdminAuthGuard";
import { NewCourseForm } from "@/components/admin/NewCourseForm";

export const metadata = { title: "New course — OboLearn Admin" };

export default function NewCoursePage() {
  return (
    <Suspense
      fallback={<div className="animate-pulse h-96 bg-line/60 rounded-[4px]" />}
    >
      <AdminAuthGuard>
        <NewCourseForm />
      </AdminAuthGuard>
    </Suspense>
  );
}
