import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Careers — OboLearn",
  description: "Join the OboLearn team and help make education free for all.",
};

const openings = [
  {
    title: "Senior Full-Stack Engineer",
    team: "Engineering",
    location: "Remote (global)",
    type: "Full-time",
    description:
      "Own features end-to-end across our Next.js frontend and AWS serverless backend. You'll work closely with our tiny team to ship impactful products fast.",
  },
  {
    title: "Curriculum Designer",
    team: "Education",
    location: "Remote (global)",
    type: "Full-time",
    description:
      "Partner with instructors to shape course structure, write learning objectives, and ensure every course delivers real outcomes.",
  },
  {
    title: "Product Designer",
    team: "Design",
    location: "Remote (global)",
    type: "Full-time",
    description:
      "Own the end-to-end UX from research to shipped pixels. You have strong opinions about typography, information hierarchy, and learner flow.",
  },
  {
    title: "Community Manager",
    team: "Growth",
    location: "Remote (Americas/Europe)",
    type: "Part-time",
    description:
      "Build and nurture our learner and instructor communities across forums, social, and events.",
  },
];

const perks = [
  { emoji: "🌍", label: "Fully remote" },
  { emoji: "🏖️", label: "Unlimited PTO" },
  { emoji: "📚", label: "Learning budget" },
  { emoji: "💻", label: "Equipment stipend" },
  { emoji: "🏥", label: "Health coverage" },
  { emoji: "🌱", label: "Mission-driven work" },
];

export default function CareersPage() {
  return (
    <div className="grain bg-paper">
      {/* Hero */}
      <section className="border-b-2 border-ink py-20 px-4">
        <div className="mx-auto max-w-3xl">
          <p className="overline text-terracotta mb-4">Join the team</p>
          <h1 className="font-display text-5xl md:text-6xl font-semibold text-ink leading-[1.05] tracking-tight mb-6">
            Help us change how the world learns
          </h1>
          <p className="text-xl text-ink-soft leading-relaxed max-w-2xl">
            We&apos;re a small, fully-remote team on a mission to make
            education free for everyone. If you&apos;re excited by that
            mission, we&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Perks */}
      <section className="border-b-2 border-line py-14 px-4 bg-cream">
        <div className="mx-auto max-w-5xl">
          <p className="overline text-ink-soft mb-6">What we offer</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {perks.map((p) => (
              <div
                key={p.label}
                className="flex flex-col items-center text-center rounded-[4px] border-2 border-line bg-paper-soft p-4 gap-2"
              >
                <span className="text-2xl" aria-hidden="true">
                  {p.emoji}
                </span>
                <span className="text-sm font-semibold text-ink">{p.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Openings */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-4xl space-y-8">
          <div>
            <p className="overline text-terracotta mb-3">Open roles</p>
            <h2 className="font-display text-3xl font-semibold text-ink tracking-tight">
              Current openings
            </h2>
          </div>

          <div className="space-y-5">
            {openings.map((job) => (
              <div
                key={job.title}
                className="rounded-[4px] border-2 border-ink bg-cream p-6 shadow-print-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-ink mb-1">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      <span className="inline-flex rounded-[2px] border border-ink bg-forest px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cream">
                        {job.team}
                      </span>
                      <span className="inline-flex rounded-[2px] border border-line px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-soft">
                        {job.type}
                      </span>
                      <span className="inline-flex rounded-[2px] border border-line px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-soft">
                        {job.location}
                      </span>
                    </div>
                  </div>
                  <Link
                    href="/contact"
                    className="press shrink-0 inline-flex items-center justify-center rounded-[2px] border-2 border-ink bg-terracotta px-4 py-2 text-sm text-cream font-semibold shadow-print-sm hover:shadow-print transition-all"
                  >
                    Apply
                  </Link>
                </div>
                <p className="mt-4 text-ink-soft leading-relaxed">
                  {job.description}
                </p>
              </div>
            ))}
          </div>

          <p className="text-sm text-ink-soft">
            Don&apos;t see a role that fits?{" "}
            <Link
              href="/contact"
              className="font-semibold text-terracotta underline-offset-4 hover:underline"
            >
              Send us a speculative application
            </Link>{" "}
            — we love hearing from people who believe in the mission.
          </p>
        </div>
      </section>
    </div>
  );
}
