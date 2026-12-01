import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — OboLearn",
  description: "Learn about our mission to make education free for everyone.",
};

const team = [
  {
    name: "Elena Markov",
    role: "Co-founder & CEO",
    bio: "Former educator turned tech founder. Spent 10 years teaching computer science before starting OboLearn.",
    initial: "E",
  },
  {
    name: "James Oduya",
    role: "Co-founder & CTO",
    bio: "Full-stack engineer with a passion for accessible tooling. Previously at a major ed-tech company.",
    initial: "J",
  },
  {
    name: "Priya Nair",
    role: "Head of Curriculum",
    bio: "Instructional designer with a background in cognitive science and adult learning.",
    initial: "P",
  },
  {
    name: "Lucas Ferreira",
    role: "Head of Engineering",
    bio: "Infrastructure and platform engineer. Obsessed with performance and reliability.",
    initial: "L",
  },
];

const values = [
  {
    emoji: "🌍",
    title: "Open access",
    body: "Knowledge belongs to everyone. Every course on OboLearn is free, forever.",
  },
  {
    emoji: "🎯",
    title: "Purposeful learning",
    body: "We focus on practical skills that learners can apply immediately in their lives and careers.",
  },
  {
    emoji: "🤝",
    title: "Community first",
    body: "We build alongside our learners — their feedback shapes every decision we make.",
  },
  {
    emoji: "🔬",
    title: "Quality over quantity",
    body: "Every course is reviewed and curated. We'd rather have 50 great courses than 5,000 mediocre ones.",
  },
];

export default function AboutPage() {
  return (
    <div className="grain bg-paper">
      {/* Hero */}
      <section className="border-b-2 border-ink py-20 px-4">
        <div className="mx-auto max-w-3xl">
          <p className="overline text-terracotta mb-4">Our story</p>
          <h1 className="font-display text-5xl md:text-6xl font-semibold text-ink leading-[1.05] tracking-tight mb-6">
            Education should be a right, not a privilege.
          </h1>
          <p className="text-xl text-ink-soft leading-relaxed max-w-2xl">
            OboLearn was founded in 2022 by two teachers who were tired of
            watching talented people get left behind by the cost of learning.
            We built the platform we wished had existed when we started our
            own careers.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-4 bg-cream border-b-2 border-line">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-[4px] border-2 border-ink bg-forest text-cream p-10 shadow-print relative overflow-hidden">
            <div
              className="hatch absolute inset-0 opacity-30"
              aria-hidden="true"
            />
            <div className="relative z-10">
              <p className="overline text-cream/70 mb-4">Our mission</p>
              <blockquote className="font-display text-3xl md:text-4xl font-semibold leading-snug">
                "To make world-class education free and accessible to every
                person on the planet."
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 border-b-2 border-line">
        <div className="mx-auto max-w-5xl">
          <p className="overline text-terracotta mb-3">What we believe</p>
          <h2 className="font-display text-3xl font-semibold text-ink mb-10 tracking-tight">
            Our values
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-[4px] border-2 border-ink bg-cream p-6 shadow-print-sm"
              >
                <span className="text-3xl" aria-hidden="true">
                  {v.emoji}
                </span>
                <h3 className="font-display text-xl font-semibold text-ink mt-3 mb-2">
                  {v.title}
                </h3>
                <p className="text-ink-soft leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 bg-paper-soft border-b-2 border-line">
        <div className="mx-auto max-w-5xl">
          <p className="overline text-terracotta mb-3">The people</p>
          <h2 className="font-display text-3xl font-semibold text-ink mb-10 tracking-tight">
            Meet the team
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="rounded-[4px] border-2 border-ink bg-cream p-6 shadow-print-sm"
              >
                <div className="h-14 w-14 rounded-full border-2 border-ink bg-forest flex items-center justify-center font-display text-xl font-bold text-cream mb-4 shadow-print-sm">
                  {member.initial}
                </div>
                <h3 className="font-display text-lg font-semibold text-ink">
                  {member.name}
                </h3>
                <p className="overline text-terracotta mt-1 mb-3">
                  {member.role}
                </p>
                <p className="text-sm text-ink-soft leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-2xl text-center space-y-6">
          <h2 className="font-display text-3xl font-semibold text-ink tracking-tight">
            Ready to join us?
          </h2>
          <p className="text-ink-soft text-lg">
            Browse our catalog and start learning today — no payment required.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/courses"
              className="press inline-flex items-center justify-center rounded-[2px] border-2 border-ink bg-forest px-6 py-3 text-cream font-semibold shadow-print-sm hover:shadow-print transition-all"
            >
              Browse courses
            </Link>
            <Link
              href="/careers"
              className="press inline-flex items-center justify-center rounded-[2px] border-2 border-ink bg-cream px-6 py-3 text-ink font-semibold shadow-print-sm hover:shadow-print transition-all"
            >
              Join the team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
