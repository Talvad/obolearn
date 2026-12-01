import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — OboLearn",
  description: "How OboLearn collects, uses, and protects your personal data.",
};

const sections = [
  {
    id: "data-we-collect",
    title: "1. Data we collect",
    content: `When you create an account, we collect your name and email address. When you watch lessons, we record your progress (which lessons you've started and completed, and your last watched position). We do not collect payment information because OboLearn is free.

We also collect standard server logs (IP address, browser type, referring URL) for security and performance monitoring. These logs are retained for 30 days.`,
  },
  {
    id: "how-we-use-data",
    title: "2. How we use your data",
    content: `We use your data solely to provide the OboLearn service:
• To create and maintain your account.
• To track and display your learning progress.
• To send transactional emails (account confirmation, password reset).
• To improve the platform based on anonymised, aggregated usage patterns.

We do not use your data for advertising, and we do not sell or share it with third parties except as described in Section 4.`,
  },
  {
    id: "cookies",
    title: "3. Cookies and storage",
    content: `We use an HTTP-only session cookie to keep you signed in. This cookie is essential for the service to function and is set only when you sign in.

We do not use third-party tracking cookies or analytics scripts that share your data with external services.`,
  },
  {
    id: "data-sharing",
    title: "4. Data sharing",
    content: `We use the following third-party processors to operate the platform:
• Amazon Web Services (AWS) — cloud infrastructure, video storage, and delivery. AWS is GDPR-compliant and our data is stored in the EU-West-1 region (Ireland) by default.
• Amazon Cognito — user authentication. Your email and hashed password are stored in Cognito within the same AWS region.

We do not share data with any other third party unless legally required to do so.`,
  },
  {
    id: "data-retention",
    title: "5. Data retention",
    content: `We retain your account data for as long as your account is active. If you delete your account, we will delete your personal data within 30 days. Anonymised, aggregated usage data may be retained indefinitely.`,
  },
  {
    id: "your-rights",
    title: "6. Your rights",
    content: `Under GDPR and similar laws, you have the right to:
• Access the personal data we hold about you.
• Correct inaccurate data.
• Request deletion of your data ("right to be forgotten").
• Object to or restrict certain processing.
• Data portability — receive your data in a machine-readable format.

To exercise any of these rights, email privacy@obolearn.io. We will respond within 30 days.`,
  },
  {
    id: "security",
    title: "7. Security",
    content: `We use industry-standard security practices: TLS encryption for all data in transit, encryption at rest for sensitive data, and access controls limiting which team members can access production systems. We conduct regular security reviews.

Despite these measures, no system is 100% secure. If you discover a vulnerability, please disclose it responsibly to security@obolearn.io.`,
  },
  {
    id: "changes",
    title: "8. Changes to this policy",
    content: `We will notify registered users by email if we make material changes to this policy. The effective date at the top of this page will always reflect the latest version. Continued use of OboLearn after a policy update constitutes acceptance.`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="grain bg-paper">
      {/* Header */}
      <section className="border-b-2 border-ink py-20 px-4">
        <div className="mx-auto max-w-3xl">
          <p className="overline text-terracotta mb-4">Legal</p>
          <h1 className="font-display text-5xl md:text-6xl font-semibold text-ink leading-[1.05] tracking-tight mb-6">
            Privacy Policy
          </h1>
          <p className="text-sm text-ink-soft">
            Effective date: <strong>1 January 2025</strong>
          </p>
          <p className="mt-4 text-lg text-ink-soft leading-relaxed">
            We believe in plain-language privacy policies. This document
            explains exactly what data we collect, why, and how you can
            control it.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-16 grid gap-10 lg:grid-cols-[200px_1fr]">
        {/* Table of contents */}
        <aside className="hidden lg:block">
          <nav aria-label="Page contents" className="sticky top-24">
            <p className="overline text-ink-soft mb-4">Contents</p>
            <ol className="space-y-2 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-ink-soft underline-offset-4 hover:text-terracotta hover:underline transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        {/* Content */}
        <article className="space-y-10">
          {sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2 className="font-display text-2xl font-semibold text-ink mb-4 tracking-tight">
                {s.title}
              </h2>
              <div className="text-ink-soft leading-relaxed whitespace-pre-line">
                {s.content}
              </div>
            </section>
          ))}

          <div className="pt-6 border-t-2 border-line">
            <p className="text-sm text-ink-soft">
              Questions about this policy?{" "}
              <Link
                href="/contact"
                className="font-semibold text-terracotta underline-offset-4 hover:underline"
              >
                Contact us
              </Link>
              .
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
