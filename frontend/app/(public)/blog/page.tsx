import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog — OboLearn",
  description: "Thoughts on learning, teaching, and building OboLearn.",
};

const posts = [
  {
    slug: "why-free-education-matters",
    date: "Nov 14, 2026",
    tag: "Mission",
    title: "Why free education is a moral imperative",
    excerpt:
      "We explore the structural barriers that keep talented people from accessing quality learning, and what we're doing about it.",
    author: "Elena Markov",
    readTime: "5 min",
  },
  {
    slug: "how-we-built-our-video-pipeline",
    date: "Oct 30, 2026",
    tag: "Engineering",
    title: "How we built a serverless video pipeline on AWS",
    excerpt:
      "A deep dive into our CloudFront + S3 + Lambda architecture — signed URLs, adaptive streaming, and the gotchas we hit.",
    author: "Lucas Ferreira",
    readTime: "9 min",
  },
  {
    slug: "designing-for-learners",
    date: "Oct 12, 2026",
    tag: "Design",
    title: "Designing for the distracted learner",
    excerpt:
      "Most people learn in stolen moments — on a commute, between meetings. Here's how that shapes every UX decision we make.",
    author: "Priya Nair",
    readTime: "6 min",
  },
  {
    slug: "course-creation-tips",
    date: "Sep 28, 2026",
    tag: "Teaching",
    title: "5 things every first-time course creator gets wrong",
    excerpt:
      "After reviewing over 200 course submissions, we've noticed the same mistakes again and again. Here's how to avoid them.",
    author: "Elena Markov",
    readTime: "7 min",
  },
  {
    slug: "our-first-10k-learners",
    date: "Sep 10, 2026",
    tag: "Milestone",
    title: "We hit 10,000 learners — here's what we learned",
    excerpt:
      "A transparent look at our growth, the surprises along the way, and what we're building next.",
    author: "James Oduya",
    readTime: "4 min",
  },
  {
    slug: "accessibility-in-video-courses",
    date: "Aug 22, 2026",
    tag: "Accessibility",
    title: "Making video courses accessible by default",
    excerpt:
      "Captions, transcripts, keyboard navigation — the work we're doing to ensure no learner gets left behind.",
    author: "Priya Nair",
    readTime: "8 min",
  },
];

const tagColor: Record<string, string> = {
  Mission: "bg-primary text-white border border-primary",
  Engineering: "bg-primary text-white border border-primary",
  Design: "bg-primary text-white border border-primary",
  Teaching: "bg-primary text-white border border-primary",
  Milestone: "bg-primary text-white border border-primary",
  Accessibility: "bg-primary text-white border border-primary",
};

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <div className="min-h-screen bg-bg-secondary">
      <section className="border-b border-border py-16 px-4">
        <div className="mx-auto max-w-5xl">
          <p className="overline text-primary mb-4">From the desk</p>
          <h1 className="text-4xl md:text-5xl font-heading font-semibold text-text-primary leading-[1.1] tracking-tight">
            The OboLearn Blog
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 space-y-12">
        <article>
          <p className="overline text-text-muted mb-6">Latest post</p>
          <Link
            href={`/blog/${featured.slug}`}
            className="group block rounded-xl border border-border bg-bg-primary p-6 shadow-sm transition-all hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span
                className={`inline-flex rounded-md border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${tagColor[featured.tag]}`}
              >
                {featured.tag}
              </span>
              <span className="text-xs text-text-muted">{featured.date}</span>
              <span className="text-xs text-text-muted">· {featured.readTime} read</span>
            </div>
            <h2 className="text-2xl font-heading font-semibold text-text-primary group-hover:text-primary transition-colors leading-snug mb-3">
              {featured.title}
            </h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              {featured.excerpt}
            </p>
            <p className="text-sm font-semibold text-primary">
              By {featured.author}
            </p>
          </Link>
        </article>

        <div>
          <p className="overline text-text-muted mb-6">More articles</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <article key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col h-full rounded-xl border border-border bg-bg-primary p-6 shadow-sm transition-all hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span
                      className={`inline-flex rounded-md border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${tagColor[post.tag]}`}
                    >
                      {post.tag}
                    </span>
                    <span className="text-xs text-text-muted">{post.date}</span>
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-text-primary group-hover:text-primary transition-colors leading-snug mb-2 flex-1">
                    {post.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <p className="text-xs font-semibold text-primary">
                    {post.author} · {post.readTime} read
                  </p>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
