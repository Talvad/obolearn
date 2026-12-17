import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact — OboLearn",
  description: "Get in touch with the OboLearn team.",
};

const channels = [
  {
    emoji: "📧",
    title: "Email",
    description: "For general enquiries and partnership requests.",
    detail: "hello@obolearn.io",
  },
  {
    emoji: "🐛",
    title: "Bug reports",
    description: "Found something broken? Let us know.",
    detail: "bugs@obolearn.io",
  },
  {
    emoji: "📚",
    title: "Course submissions",
    description: "Interested in teaching on OboLearn?",
    detail: "teach@obolearn.io",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-bg-secondary">
      <section className="border-b border-border py-16 px-4">
        <div className="mx-auto max-w-3xl">
          <p className="overline text-primary mb-4">Say hello</p>
          <h1 className="text-4xl md:text-5xl font-heading font-semibold text-text-primary leading-[1.1] tracking-tight mb-6">
            Get in touch
          </h1>
          <p className="text-lg text-text-secondary leading-relaxed max-w-2xl">
            We&apos;re a small team and we read every message. Expect a reply
            within one business day.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-16 grid gap-12 lg:grid-cols-2">
        <div className="space-y-6">
          <h2 className="text-xl font-heading font-semibold text-text-primary tracking-tight">
            Send us a message
          </h2>
          <ContactForm />
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-heading font-semibold text-text-primary tracking-tight">
            Other ways to reach us
          </h2>
          <div className="space-y-4">
            {channels.map((c) => (
              <div
                key={c.title}
                className="rounded-lg border border-border bg-bg-primary p-6 shadow-sm"
              >
                <span className="text-2xl" aria-hidden="true">
                  {c.emoji}
                </span>
                <h3 className="text-lg font-heading font-semibold text-text-primary mt-2 mb-1">
                  {c.title}
                </h3>
                <p className="text-sm text-text-secondary mb-2">{c.description}</p>
                <a
                  href={`mailto:${c.detail}`}
                  className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  {c.detail}
                </a>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-border bg-bg-tertiary p-6">
            <p className="overline text-text-muted mb-2">Office hours</p>
            <p className="text-lg font-heading font-semibold text-text-primary">
              Monday – Friday
            </p>
            <p className="text-text-secondary">9:00 am – 6:00 pm UTC</p>
          </div>
        </div>
      </div>
    </div>
  );
}
