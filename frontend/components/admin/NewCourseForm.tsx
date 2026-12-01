"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createCourse } from "@/lib/api/client";
import { getToken } from "@/lib/actions/token";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Alert } from "@/components/ui/Alert";

export function NewCourseForm() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [instructorName, setInstructorName] = useState("");
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    startTransition(async () => {
      const token = await getToken();
      if (!token) {
        setError("Not signed in");
        return;
      }

      try {
        const course = await createCourse(
          {
            title,
            description,
            instructorName,
            coverImageUrl: coverImageUrl || undefined,
          },
          token,
        );
        router.push(`/admin/courses/${course.courseId}`);
      } catch {
        setError("Could not create course. Check all fields.");
      }
    });
  };

  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          New course
        </h1>
        <p className="text-sm text-gray-600 dark:text-slate-400">
          Create a new course to start teaching
        </p>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg shadow-indigo-500/10 border border-gray-200 dark:border-slate-700 p-8">
        {error && <Alert type="error" message={error} className="mb-6" />}

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            id="title"
            label="Course title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="e.g. Introduction to TypeScript"
          />

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="description"
              className="text-sm font-semibold text-gray-700 dark:text-slate-300"
            >
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={5}
              placeholder="What will learners take away from this course?"
              className="block w-full rounded-xl border border-gray-300 dark:border-slate-600 dark:bg-slate-800 dark:text-white px-4 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:shadow-md"
            />
          </div>

          <Input
            id="instructor"
            label="Instructor name"
            value={instructorName}
            onChange={(e) => setInstructorName(e.target.value)}
            required
            placeholder="e.g. Jane Doe"
          />

          <Input
            id="cover"
            label="Cover image URL (optional)"
            type="url"
            value={coverImageUrl}
            onChange={(e) => setCoverImageUrl(e.target.value)}
            placeholder="https://example.com/image.jpg"
            hint="Use a high-quality image (16:9 aspect ratio recommended)"
          />

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-slate-700">
            <Button
              type="button"
              variant="secondary"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              loading={isPending}
              className="shadow-lg shadow-indigo-500/30"
            >
              Create course
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
