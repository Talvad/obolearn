import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — OboLearn",
  description: "The terms and conditions governing your use of OboLearn.",
};

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of terms",
    content: `By creating an account or using OboLearn you agree to these Terms of Service ("Terms"). If you do not agree, do not use the platform. We may update these Terms from time to time; continued use after updates constitutes acceptance.`,
  },
  {
    id: "eligibility",
    title: "2. Eligibility",
    content: `You must be at least 13 years old to use OboLearn. By registering, you confirm that you meet this requirement. Users under 18 should obtain permission from a parent or guardian.`,
  },
  {
    id: "accounts",
    title: "3. Accounts",
    content: `You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account. Notify us immediately at hello@obolearn.io if you suspect unauthorised use.

Each person may maintain only one account. Creating multiple accounts to circumvent restrictions is prohibited.`,
  },
  {
    id: "content",
    title: "4. Course content and intellectual property",
    content: `All course content on OboLearn — including videos, text, and materials — is owned by the respective instructor or OboLearn and is protected by copyright.

You may access content for your own personal, non-commercial learning. You may not:
• Download, reproduce, or redistribute course content without written permission.
• Use course content to create competing products or services.
• Remove or obscure any copyright notices.`,
  },
  {
    id: "user-conduct",
    title: "5. User conduct",
    content: `You agree not to:
• Use OboLearn for any unlawful purpose.
• Attempt to gain unauthorised access to our systems or other users' accounts.
• Upload or transmit malware or harmful code.
• Harass, abuse, or harm other users or instructors.
• Misrepresent your identity or affiliation.`,
  },
  {
    id: "instructors",
    title: "6. Instructor terms",
    content: `Instructors who publish courses on OboLearn grant OboLearn a non-exclusive, royalty-free licence to host, display, and deliver the course content to learners worldwide.

Instructors are responsible for ensuring their content does not infringe third-party rights, comply with applicable laws, and accurately represent the skills taught.

OboLearn may remove content at its sole discretion if it violates these Terms or our content guidelines.`,
  },
  {
    id: "disclaimer",
    title: "7. Disclaimers",
    content: `OboLearn is provided "as is" without warranties of any kind. We do not guarantee that the platform will be uninterrupted, error-free, or suitable for any particular purpose.

Course content is provided for educational purposes only and does not constitute professional advice (legal, medical, financial, or otherwise).`,
  },
  {
    id: "liability",
    title: "8. Limitation of liability",
    content: `To the maximum extent permitted by law, OboLearn and its directors, employees, and agents shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the platform.

Our total liability for any claim arising from these Terms shall not exceed €100 or the amount you paid us in the past 12 months, whichever is greater.`,
  },
  {
    id: "termination",
    title: "9. Termination",
    content: `We may suspend or terminate your account at any time for violation of these Terms or for any other reason at our sole discretion. You may delete your account at any time by contacting hello@obolearn.io.`,
  },
  {
    id: "governing-law",
    title: "10. Governing law",
    content: `These Terms are governed by the laws of Ireland. Any disputes shall be subject to the exclusive jurisdiction of the courts of Dublin, Ireland.`,
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-bg-secondary">
      <section className="border-b border-border py-16 px-4">
        <div className="mx-auto max-w-3xl">
          <p className="overline text-primary mb-4">Legal</p>
          <h1 className="text-4xl md:text-5xl font-heading font-semibold text-text-primary leading-[1.1] tracking-tight mb-6">
            Terms of Service
          </h1>
          <p className="text-sm text-text-secondary">
            Effective date: <strong>1 January 2025</strong>
          </p>
          <p className="mt-4 text-lg text-text-secondary leading-relaxed">
            Please read these terms carefully before using OboLearn. They form
            a binding agreement between you and OboLearn Limited.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12 grid gap-10 lg:grid-cols-[200px_1fr]">
        <aside className="hidden lg:block">
          <nav aria-label="Page contents" className="sticky top-24">
            <p className="overline text-text-muted mb-4">Contents</p>
            <ol className="space-y-2 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-text-muted underline-offset-4 hover:text-primary hover:underline transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="space-y-10">
          {sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2 className="text-xl font-heading font-semibold text-text-primary mb-4 tracking-tight">
                {s.title}
              </h2>
              <div className="text-text-secondary leading-relaxed whitespace-pre-line">
                {s.content}
              </div>
            </section>
          ))}

          <div className="pt-6 border-t border-border">
            <p className="text-sm text-text-secondary">
              Questions about these terms?{" "}
              <Link
                href="/contact"
                className="font-medium text-primary underline-offset-4 hover:underline"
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
