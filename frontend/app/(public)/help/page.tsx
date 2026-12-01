import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Help Center — OboLearn",
  description: "Guides and support resources for OboLearn learners.",
};

const categories = [
  {
    emoji: "🚀",
    title: "Getting started",
    articles: [
      { title: "How to create an account", slug: "#" },
      { title: "Browsing and enrolling in courses", slug: "#" },
      { title: "Understanding your dashboard", slug: "#" },
      { title: "Watching your first lesson", slug: "#" },
    ],
  },
  {
    emoji: "📺",
    title: "Video & playback",
    articles: [
      { title: "Video won't play — troubleshooting guide", slug: "#" },
      { title: "How to adjust playback speed", slug: "#" },
      { title: "Resuming from where you left off", slug: "#" },
      { title: "Supported browsers and devices", slug: "#" },
    ],
  },
  {
    emoji: "📊",
    title: "Progress & tracking",
    articles: [
      { title: "How progress is tracked", slug: "#" },
      { title: "Marking a lesson complete manually", slug: "#" },
      { title: "What happens when you finish a course", slug: "#" },
      { title: "Resetting your progress", slug: "#" },
    ],
  },
  {
    emoji: "🔐",
    title: "Account & security",
    articles: [
      { title: "Changing your email address", slug: "#" },
      { title: "Resetting your password", slug: "#" },
      { title: "Deleting your account", slug: "#" },
      { title: "Two-factor authentication", slug: "#" },
    ],
  },
  {
    emoji: "🎓",
    title: "Teaching on OboLearn",
    articles: [
      { title: "Applying to become an instructor", slug: "#" },
      { title: "Course creation guidelines", slug: "#" },
      { title: "Uploading and managing videos", slug: "#" },
      { title: "Publishing and unpublishing a course", slug: "#" },
    ],
  },
  {
    emoji: "💬",
    title: "Billing & legal",
    articles: [
      { title: "Is OboLearn really free?", slug: "#" },
      { title: "Our privacy practices", slug: "#" },
      { title: "Terms of service explained", slug: "#" },
      { title: "GDPR data requests", slug: "#" },
    ],
  },
];

export default function HelpPage() {
  return (
    <div className="grain bg-paper">
      {/* Header */}
      <section className="border-b-2 border-ink py-20 px-4">
        <div className="mx-auto max-w-5xl">
          <p className="overline text-terracotta mb-4">Support</p>
          <h1 className="font-display text-5xl md:text-6xl font-semibold text-ink leading-[1.05] tracking-tight mb-6">
            Help Center
          </h1>
          <p className="text-xl text-ink-soft leading-relaxed max-w-2xl">
            Step-by-step guides for every part of OboLearn. Can&apos;t find
            your answer?{" "}
            <Link
              href="/contact"
              className="font-semibold text-terracotta underline-offset-4 hover:underline"
            >
              Contact support
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Search hint */}
      <div className="border-b-2 border-line bg-paper-soft py-6 px-4">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm text-ink-soft">
            <span className="font-semibold text-ink">Tip:</span> Use{" "}
            <kbd className="rounded border border-ink px-1.5 py-0.5 text-xs font-mono bg-cream shadow-print-sm">
              Ctrl+F
            </kbd>{" "}
            to search this page.
          </p>
        </div>
      </div>

      {/* Categories */}
      <div className="mx-auto max-w-5xl px-4 py-16">
        <div className="stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="rounded-[4px] border-2 border-ink bg-cream p-6 shadow-print-sm"
            >
              <span className="text-3xl" aria-hidden="true">
                {cat.emoji}
              </span>
              <h2 className="font-display text-lg font-semibold text-ink mt-3 mb-4">
                {cat.title}
              </h2>
              <ul className="space-y-2">
                {cat.articles.map((article) => (
                  <li key={article.title}>
                    <Link
                      href={article.slug}
                      className="flex items-center gap-2 text-sm text-ink-soft underline-offset-4 hover:text-terracotta hover:underline transition-colors"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-terracotta shrink-0"
                        aria-hidden="true"
                      />
                      {article.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Contact fallback */}
      <div className="mx-auto max-w-3xl px-4 pb-20">
        <div className="rounded-[4px] border-2 border-ink bg-terracotta text-cream p-8 shadow-print text-center space-y-4">
          <h2 className="font-display text-2xl font-semibold">
            Can&apos;t find your answer?
          </h2>
          <p className="text-cream/90">
            Our support team is available Monday – Friday, 9 am – 6 pm UTC.
          </p>
          <Link
            href="/contact"
            className="press inline-flex items-center justify-center rounded-[2px] border-2 border-cream bg-cream px-6 py-3 text-terracotta font-semibold shadow-print-sm hover:shadow-print transition-all"
          >
            Contact support
          </Link>
        </div>
      </div>
    </div>
  );
}
