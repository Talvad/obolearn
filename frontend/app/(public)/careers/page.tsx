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
    <div className="min-h-screen bg-bg-secondary">
      <section className="border-b border-border py-16 px-4">
        <div className="mx-auto max-w-3xl">
          <p className="overline text-primary mb-4">Join the team</p>
          <h1 className="text-4xl md:text-5xl font-heading font-semibold text-text-primary leading-[1.1] tracking-tight mb-6">
            Help us change how the world learns
          </h1>
          <p className="text-lg text-text-secondary leading-relaxed max-w-2xl">
            We&apos;re a small, fully-remote team on a mission to make
            education free for everyone. If you&apos;re excited by that
            mission, we&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <section className="border-b border-border py-12 px-4 bg-bg-tertiary">
        <div className="mx-auto max-w-5xl">
          <p className="overline text-text-muted mb-6">What we offer</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {perks.map((p) => (
              <div
                key={p.label}
                className="flex flex-col items-center text-center rounded-lg border border-border bg-bg-primary p-4 gap-2"
              >
                <span className="text-2xl" aria-hidden="true">
                  {p.emoji}
                </span>
                <span className="text-sm font-medium text-text-primary">{p.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="mx-auto max-w-4xl space-y-8">
          <div>
            <p className="overline text-primary mb-3">Open roles</p>
            <h2 className="text-2xl font-heading font-semibold text-text-primary tracking-tight">
              Current openings
            </h2>
          </div>

          <div className="space-y-5">
            {openings.map((job) => (
              <div
                key={job.title}
                className="rounded-lg border border-border bg-bg-primary p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-heading font-semibold text-text-primary mb-1">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      <span className="inline-flex rounded-md border border-border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-text-muted">
                        {job.team}
                      </span>
                      <span className="inline-flex rounded-md border border-border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-text-muted">
                        {job.type}
                      </span>
                      <span className="inline-flex rounded-md border border-border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-text-muted">
                        {job.location}
                      </span>
                    </div>
                  </div>
                  <Link
                    href="/contact"
                    className="shrink-0 inline-flex items-center justify-center rounded-lg border border-border bg-bg-primary px-4 py-2 text-sm font-medium shadow-sm hover:bg-bg-tertiary transition-colors"
                  >
                    Apply
                  </Link>
                </div>
                <p className="mt-4 text-text-secondary leading-relaxed">
                  {job.description}
                </p>
              </div>
            ))}
          </div>

          <p className="text-sm text-text-secondary">
            Don&apos;t see a role that fits?{" "}
            <Link
              href="/contact"
              className="font-medium text-primary underline-offset-4 hover:underline"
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
