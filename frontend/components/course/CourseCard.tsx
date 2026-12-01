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
  return (
    <div
      className={`group flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      {/* Cover image */}
      <div className="relative h-44 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 dark:from-indigo-900/40 dark:via-purple-900/40 dark:to-pink-900/40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {course.coverImageUrl ? (
          <Image
            src={course.coverImageUrl}
            alt={course.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 400px"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
              🎓
            </span>
          </div>
        )}
        {progressPercent !== undefined && (
          <div className="absolute inset-x-0 bottom-0 p-3">
            <div className="w-full bg-black/40 backdrop-blur-sm rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-indigo-500 to-purple-600 h-1.5 rounded-full transition-all duration-500"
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
            <h2 className="font-bold text-gray-900 dark:text-white leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
              {course.title}
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <Badge color="indigo" size="sm">
                Free
              </Badge>
              <span className="text-xs text-gray-500 dark:text-slate-400">
                {course.lessonCount} lesson{course.lessonCount !== 1 ? "s" : ""}
              </span>
            </div>
          </div>
        </div>

        <p className="text-sm text-gray-600 dark:text-slate-400 line-clamp-2 flex-1 leading-relaxed">
          {course.description}
        </p>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-slate-700">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-gray-200 dark:bg-slate-600 flex items-center justify-center text-xs font-medium text-gray-600 dark:text-slate-300">
              {course.instructorName.charAt(0)}
            </div>
            <span className="text-xs text-gray-600 dark:text-slate-400 font-medium truncate max-w-[120px]">
              {course.instructorName}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
