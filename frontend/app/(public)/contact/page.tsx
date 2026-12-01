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
    <div className="grain bg-paper">
      {/* Hero */}
      <section className="border-b-2 border-ink py-20 px-4">
        <div className="mx-auto max-w-3xl">
          <p className="overline text-terracotta mb-4">Say hello</p>
          <h1 className="font-display text-5xl md:text-6xl font-semibold text-ink leading-[1.05] tracking-tight mb-6">
            Get in touch
          </h1>
          <p className="text-xl text-ink-soft leading-relaxed max-w-2xl">
            We&apos;re a small team and we read every message. Expect a reply
            within one business day.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-20 grid gap-12 lg:grid-cols-2">
        {/* Contact form */}
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-semibold text-ink tracking-tight">
            Send us a message
          </h2>
          <ContactForm />
        </div>

        {/* Contact channels */}
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-semibold text-ink tracking-tight">
            Other ways to reach us
          </h2>
          <div className="space-y-4">
            {channels.map((c) => (
              <div
                key={c.title}
                className="rounded-[4px] border-2 border-ink bg-cream p-6 shadow-print-sm"
              >
                <span className="text-2xl" aria-hidden="true">
                  {c.emoji}
                </span>
                <h3 className="font-display text-lg font-semibold text-ink mt-2 mb-1">
                  {c.title}
                </h3>
                <p className="text-sm text-ink-soft mb-2">{c.description}</p>
                <a
                  href={`mailto:${c.detail}`}
                  className="text-sm font-semibold text-terracotta underline-offset-4 hover:underline"
                >
                  {c.detail}
                </a>
              </div>
            ))}
          </div>

          <div className="rounded-[4px] border-2 border-line bg-paper-soft p-6">
            <p className="overline text-ink-soft mb-2">Office hours</p>
            <p className="font-display text-lg font-semibold text-ink">
              Monday – Friday
            </p>
            <p className="text-ink-soft">9:00 am – 6:00 pm UTC</p>
          </div>
        </div>
      </div>
    </div>
  );
}
