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
      <div className="relative h-44 border-b-2 border-ink bg-paper-deep overflow-hidden">
        <div className="hatch absolute inset-0" aria-hidden="true" />
        {course.coverImageUrl ? (
          <Image
            src={course.coverImageUrl}
            alt={course.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 400px"
          />
        ) : (
          <div className="relative flex h-full items-center justify-center">
            <span
              className="font-display text-6xl font-semibold text-ink/15 select-none"
              aria-hidden="true"
            >
              {course.title.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
        {progressPercent !== undefined && (
          <div className="absolute inset-x-0 bottom-0 p-3">
            <div className="w-full border border-ink/40 bg-ink/30 backdrop-blur-sm h-1.5 overflow-hidden">
              <div
                className="bg-terracotta h-1.5 transition-all duration-500"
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
            <h2 className="font-display font-semibold text-xl text-ink leading-snug group-hover:text-forest transition-colors line-clamp-2">
              {course.title}
            </h2>
          </div>
        </div>

        <p className="text-sm text-ink-soft line-clamp-2 flex-1 leading-relaxed">
          {course.description}
        </p>

        <div className="flex items-center justify-between pt-3 border-t-2 border-line">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="h-6 w-6 rounded-full border border-ink bg-terracotta flex shrink-0 items-center justify-center text-[10px] font-bold text-cream"
              aria-hidden="true"
            >
              {course.instructorName.charAt(0)}
            </span>
            <span className="text-xs text-ink-soft font-medium truncate max-w-[140px]">
              {course.instructorName}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-ink-soft">
              {course.lessonCount} lesson{course.lessonCount !== 1 ? "s" : ""}
            </span>
            <Badge color="gray" size="sm">
              Free
            </Badge>
          </div>
        </div>
      </div>
    </>
  );

  const shell = `group flex flex-col overflow-hidden rounded-[4px] border-2 border-ink bg-cream transition-all duration-200 hover:-translate-y-1 hover:shadow-print ${className}`;

  if (showEnrollButton === false) {
    return <div className={shell}>{card}</div>;
  }

  return (
    <Link
      href={`/courses/${course.courseId}`}
      className={`${shell} focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta`}
    >
      {card}
    </Link>
  );
}
