"use client";

/**
 * LessonManager — Task 12.
 *
 * Add lessons, upload videos via presigned S3 URL.
 */

import { useState, useTransition, useRef } from "react";
import { useRouter } from "next/navigation";
import { createLesson, getUploadUrl, updateLesson } from "@/lib/api/client";
import { Lesson } from "@/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface LessonManagerProps {
  courseId: string;
  initialLessons: Lesson[];
  token: string;
}

export function LessonManager({
  courseId,
  initialLessons,
  token,
}: LessonManagerProps) {
  const router = useRouter();
  const [lessons, setLessons] = useState<Lesson[]>(initialLessons);
  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [creating, startCreate] = useTransition();
  const [uploadStates, setUploadStates] = useState<
    Record<
      string,
      { progress: number; status: "idle" | "uploading" | "done" | "error" }
    >
  >({});
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const handleCreateLesson = (e: React.FormEvent) => {
    e.preventDefault();
    startCreate(async () => {
      try {
        const lesson = await createLesson(
          courseId,
          { title: newTitle, description: newDescription },
          token,
        );
        setLessons((prev) => [...prev, lesson]);
        setNewTitle("");
        setNewDescription("");
        setShowForm(false);
        router.refresh();
      } catch {
        // Error handling in a real app would show a toast
      }
    });
  };

  const handleUpload = async (lessonId: string, file: File) => {
    setUploadStates((s) => ({
      ...s,
      [lessonId]: { progress: 0, status: "uploading" },
    }));
    try {
      const { uploadUrl, videoKey } = await getUploadUrl(
        courseId,
        lessonId,
        token,
      );

      // Upload directly from the browser to S3
      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.upload.addEventListener("progress", (ev) => {
          if (ev.lengthComputable) {
            const pct = Math.round((ev.loaded / ev.total) * 100);
            setUploadStates((s) => ({
              ...s,
              [lessonId]: { progress: pct, status: "uploading" },
            }));
          }
        });
        xhr.addEventListener("load", () =>
          xhr.status < 400 ? resolve() : reject(),
        );
        xhr.addEventListener("error", reject);
        xhr.open("PUT", uploadUrl);
        xhr.setRequestHeader("Content-Type", "video/mp4");
        xhr.send(file);
      });

      // Update lesson record with videoKey
      const updated = await updateLesson(
        courseId,
        lessonId,
        { videoKey },
        token,
      );
      setLessons((prev) =>
        prev.map((l) => (l.lessonId === lessonId ? updated : l)),
      );
      setUploadStates((s) => ({
        ...s,
        [lessonId]: { progress: 100, status: "done" },
      }));
    } catch {
      setUploadStates((s) => ({
        ...s,
        [lessonId]: { progress: 0, status: "error" },
      }));
    }
  };

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Lessons{" "}
          <span className="text-sm font-normal text-ink-soft ml-2">
            ({lessons.length})
          </span>
        </h2>
        <Button size="sm" onClick={() => setShowForm((v) => !v)}>
          {showForm ? "Cancel" : "+ Add lesson"}
        </Button>
      </div>

      {/* New lesson form */}
      {showForm && (
        <div className="rounded-[4px] border-2 border-ink bg-paper-soft p-6 space-y-4">
          <Input
            id="lesson-title"
            label="Lesson title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            required
            placeholder="e.g. Variables and Types"
          />
          <div className="flex flex-col gap-1.5">
            <label htmlFor="lesson-desc" className="overline text-ink-soft">
              Description (optional)
            </label>
            <textarea
              id="lesson-desc"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              rows={2}
              className="block w-full rounded-[2px] border-2 border-line bg-cream px-4 py-2.5 text-sm text-ink transition-colors focus:outline-none focus:border-ink focus:shadow-print-sm"
            />
          </div>
          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              onClick={handleCreateLesson}
              loading={creating}
            >
              Add lesson
            </Button>
          </div>
        </div>
      )}

      {/* Lesson list */}
      {lessons.length === 0 ? (
        <div className="text-center py-12">
          <div className="mx-auto h-16 w-16 rounded-full border-2 border-ink bg-paper-soft flex items-center justify-center mb-4">
            <span className="text-3xl" aria-hidden="true">
              🎬
            </span>
          </div>
          <p className="text-ink-soft">
            No lessons yet. Add your first lesson above.
          </p>
        </div>
      ) : (
        <ol className="space-y-4">
          {lessons.map((lesson, index) => {
            const upload = uploadStates[lesson.lessonId];
            return (
              <li
                key={lesson.lessonId}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-[4px] border-2 border-line bg-cream p-5 transition-colors hover:border-ink"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border-2 border-ink bg-paper-soft font-display text-sm font-bold text-ink">
                  {index + 1}
                </span>

                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-ink">{lesson.title}</p>
                    {lesson.videoKey ? (
                      <Badge color="green" size="sm">
                        Video
                      </Badge>
                    ) : (
                      <Badge color="yellow" size="sm">
                        No video
                      </Badge>
                    )}
                  </div>
                  {lesson.description && (
                    <p className="text-sm text-gray-600 dark:text-slate-400 line-clamp-1">
                      {lesson.description}
                    </p>
                  )}

                  {/* Upload section */}
                  {upload?.status === "uploading" ? (
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs text-ink-soft">
                        <span>Uploading…</span>
                        <span>{upload.progress}%</span>
                      </div>
                      <div className="w-full bg-ink/10 rounded-[1px] h-2 border border-ink/20 overflow-hidden">
                        <div
                          className="progress-fill h-2 transition-all duration-150"
                          style={{ width: `${upload.progress}%` }}
                        />
                      </div>
                    </div>
                  ) : upload?.status === "done" ? (
                    <p className="text-xs text-forest font-semibold flex items-center gap-1">
                      <svg
                        className="h-3 w-3"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Upload complete
                    </p>
                  ) : upload?.status === "error" ? (
                    <p className="text-xs text-terracotta font-semibold">
                      Upload failed. Try again.
                    </p>
                  ) : null}
                </div>

                {/* Upload button */}
                <div className="shrink-0">
                  <input
                    ref={(el) => {
                      fileInputRefs.current[lesson.lessonId] = el;
                    }}
                    type="file"
                    accept="video/mp4,video/*"
                    className="sr-only"
                    aria-label={`Upload video for ${lesson.title}`}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleUpload(lesson.lessonId, file);
                    }}
                  />
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() =>
                      fileInputRefs.current[lesson.lessonId]?.click()
                    }
                    disabled={upload?.status === "uploading"}
                  >
                    {lesson.videoKey ? "Replace video" : "Upload video"}
                  </Button>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
