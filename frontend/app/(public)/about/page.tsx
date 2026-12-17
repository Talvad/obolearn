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
    <div className="min-h-screen bg-bg-secondary">
      {/* Hero */}
      <section className="border-b border-border py-16 px-4">
        <div className="mx-auto max-w-3xl">
          <p className="overline text-primary mb-4">Our story</p>
          <h1 className="text-4xl md:text-5xl font-heading font-semibold text-text-primary leading-[1.1] tracking-tight mb-6">
            Education should be a right, not a privilege.
          </h1>
          <p className="text-lg text-text-secondary leading-relaxed max-w-2xl">
            OboLearn was founded in 2022 by two teachers who were tired of
            watching talented people get left behind by the cost of learning.
            We built the platform we wished had existed when we started our
            own careers.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 px-4 bg-bg-tertiary border-b border-border">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-xl border border-border bg-bg-primary p-8 shadow-sm relative overflow-hidden">
            <div className="relative">
              <p className="overline text-primary mb-4">Our mission</p>
              <blockquote className="text-3xl md:text-4xl font-heading font-semibold leading-snug text-text-primary">
                "To make world-class education free and accessible to every
                person on the planet."
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4 border-b border-border">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <p className="overline text-primary mb-2">What we believe</p>
            <h2 className="text-3xl font-heading font-semibold text-text-primary tracking-tight">
              Our values
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-lg border border-border bg-bg-primary p-6 shadow-sm"
              >
                <span className="text-3xl" aria-hidden="true">
                  {v.emoji}
                </span>
                <h3 className="text-xl font-heading font-semibold text-text-primary mt-4 mb-2">
                  {v.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-4 bg-bg-tertiary border-b border-border">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <p className="overline text-primary mb-2">The people</p>
            <h2 className="text-3xl font-heading font-semibold text-text-primary tracking-tight">
              Meet the team
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="rounded-lg border border-border bg-bg-primary p-6 shadow-sm"
              >
                <div className="h-14 w-14 rounded-full border border-border bg-bg-secondary flex items-center justify-center font-heading text-xl font-bold text-text-primary mb-4 shadow-sm">
                  {member.initial}
                </div>
                <h3 className="font-heading text-lg font-semibold text-text-primary">
                  {member.name}
                </h3>
                <p className="overline text-primary mt-2 mb-3">
                  {member.role}
                </p>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="mx-auto max-w-2xl text-center space-y-6">
          <h2 className="text-3xl font-heading font-semibold text-text-primary tracking-tight">
            Ready to join us?
          </h2>
          <p className="text-muted text-lg">
            Browse our catalog and start learning today — no payment required.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/courses"
              className="inline-flex items-center justify-center rounded-lg border border-border bg-bg-primary px-6 py-3 text-text-primary font-medium shadow-sm hover:bg-bg-tertiary transition-colors"
            >
              Browse courses
            </Link>
            <Link
              href="/careers"
              className="inline-flex items-center justify-center rounded-lg border border-primary bg-primary px-6 py-3 text-white font-medium hover:bg-primary-hover transition-colors"
            >
              Join the team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
