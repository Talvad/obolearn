import Link from "next/link";
import Image from "next/image";
import { Course } from "@/types";
import { Badge } from "@/components/ui/Badge";

interface CourseCardProps {
  course: Course;
  progressPercent?: number;
  showEnrollButton?: boolean;
  className?: string;
}

export function CourseCard({
  course,
  progressPercent,
  showEnrollButton = true,
  className = "",
}: CourseCardProps) {
  const card = (
    <>
      {/* Cover */}
      <div className="relative h-48 border-b border-border bg-bg-tertiary overflow-hidden">
        {course.coverImageUrl ? (
          <Image
            src={course.coverImageUrl}
            alt={course.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 400px"
          />
        ) : (
          <div className="relative flex h-full items-center justify-center bg-arch-grid">
            <span
              className="text-6xl font-heading font-semibold text-text-primary/15 select-none"
              aria-hidden="true"
            >
              {course.title.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
        {progressPercent !== undefined && (
          <div className="absolute inset-x-0 bottom-0 p-3">
            <div className="w-full border border-border-strong/40 bg-bg-primary/90 h-1.5 overflow-hidden">
              <div
                className="bg-primary h-1.5 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h2 className="font-heading font-semibold text-lg text-text-primary leading-snug group-hover:text-primary transition-colors line-clamp-2">
              {course.title}
            </h2>
          </div>
        </div>

        <p className="text-sm text-text-secondary line-clamp-2 flex-1 leading-relaxed">
          {course.description}
        </p>

        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center gap-2 min-w-0">
            <div className="h-6 w-6 rounded-[2px] border border-border bg-bg-secondary flex shrink-0 items-center justify-center font-mono text-[10px] font-bold text-text-secondary"
              aria-hidden="true"
            >
              {course.instructorName.charAt(0)}
            </div>
            <span className="text-xs text-text-secondary font-medium truncate max-w-[140px]">
              {course.instructorName}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono text-[11px] tabular-nums text-text-muted">
              {course.lessonCount} lesson{course.lessonCount !== 1 ? "s" : ""}
            </span>
            <Badge variant="secondary" size="sm">
              Free
            </Badge>
          </div>
        </div>
      </div>
    </>
  );

  const shell = `group flex flex-col overflow-hidden rounded-[2px] border border-border bg-bg-primary shadow-sharp-muted transition-all duration-150 hover:border-border-strong hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-sharp ${className}`;

  if (showEnrollButton === false) {
    return <div className={shell}>{card}</div>;
  }

  return (
    <Link
      href={`/courses/${course.courseId}`}
      className={`${shell} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`}
    >
      {card}
    </Link>
  );
}
