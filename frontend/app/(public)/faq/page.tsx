"use client";

import { useState } from "react";
import type { FC } from "react";
import Link from "next/link";

const faqs: { q: string; a: string }[] = [
  {
    q: "Is OboLearn really free?",
    a: "Yes — 100%. Every course, every lesson, every feature is free. We're funded by grants and donations, so there's no paywall, no freemium tier, and no credit card required.",
  },
  {
    q: "Do I need to create an account to watch courses?",
    a: "You can browse and preview courses without an account. To enroll, track your progress, and resume where you left off, you'll need to create a free account — it only takes 30 seconds.",
  },
  {
    q: "How do I enroll in a course?",
    a: "Open any course, click 'Enroll for free', and you'll be taken straight to the first lesson. If you're not signed in yet, you'll be prompted to create an account first.",
  },
  {
    q: "Can I watch on mobile?",
    a: "Absolutely. OboLearn is fully responsive and works on any device. We recommend a stable internet connection for video playback.",
  },
  {
    q: "Will I get a certificate when I finish?",
    a: "Certificate generation is on our roadmap. For now, your completed status is tracked in your dashboard and visible to you at any time.",
  },
  {
    q: "How do I track my progress?",
    a: "Your dashboard shows every course you're enrolled in, along with a progress bar and lesson-by-lesson completion status. Progress is synced automatically as you watch.",
  },
  {
    q: "Can I teach on OboLearn?",
    a: "We're selectively onboarding instructors. If you have a course idea, email teach@obolearn.io with a brief outline and we'll get back to you within a week.",
  },
  {
    q: "How do I report a bug or problem?",
    a: "Email bugs@obolearn.io with a description of the issue and your browser/device. Screenshots are always helpful.",
  },
  {
    q: "Is my personal data safe?",
    a: "We store only what we need (email, name, progress). We never sell your data and use industry-standard encryption. See our Privacy Policy for full details.",
  },
  {
    q: "How often are new courses added?",
    a: "We add new courses every week. Subscribe to our newsletter or check the blog to stay updated.",
  },
];

const FaqItem: FC<{ q: string; a: string }> = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-lg bg-bg-primary overflow-hidden shadow-sm">
      <button
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left font-medium text-text-primary hover:bg-bg-tertiary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{q}</span>
        <span
          className="shrink-0 h-6 w-6 flex items-center justify-center rounded-md border border-border text-text-primary text-xs font-medium transition-transform duration-200"
          style={{ transform: open ? "rotate(45deg)" : "none" }}
          aria-hidden="true"
        >
          +
        </span>
      </button>
      {open && (
        <div className="px-6 pb-6 text-text-secondary leading-relaxed border-t border-border pt-4">
          {a}
        </div>
      )}
    </div>
  );
};

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-bg-secondary">
      <section className="border-b border-border py-16 px-4">
        <div className="mx-auto max-w-3xl">
          <p className="overline text-primary mb-4">Common questions</p>
          <h1 className="text-4xl md:text-5xl font-heading font-semibold text-text-primary leading-[1.1] tracking-tight mb-6">
            FAQ
          </h1>
          <p className="text-lg text-text-secondary leading-relaxed">
            Answers to the questions we get most often. Can&apos;t find what
            you need?{" "}
            <Link
              href="/contact"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Contact us
            </Link>
            .
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12 space-y-3">
        {faqs.map((faq) => (
          <FaqItem key={faq.q} q={faq.q} a={faq.a} />
        ))}
      </div>

      <div className="mx-auto max-w-3xl px-4 pb-12">
        <div className="rounded-lg border border-border bg-bg-primary p-8 shadow-sm text-center space-y-4">
          <h2 className="text-xl font-heading font-semibold text-text-primary">
            Still have questions?
          </h2>
          <p className="text-text-secondary">
            Our team usually replies within one business day.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-lg border border-border bg-bg-primary px-6 py-3 text-text-primary font-medium shadow-sm hover:bg-bg-tertiary transition-colors"
          >
            Send us a message
          </Link>
        </div>
      </div>
    </div>
  );
}
