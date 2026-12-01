import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog — OboLearn",
  description:
    "Thoughts on learning, teaching, and building OboLearn.",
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
  Mission: "bg-terracotta text-cream border-ink",
  Engineering: "bg-forest text-cream border-ink",
  Design: "bg-gold text-cream border-ink",
  Teaching: "bg-ink text-cream border-ink",
  Milestone: "bg-terracotta text-cream border-ink",
  Accessibility: "bg-forest text-cream border-ink",
};

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <div className="grain bg-paper">
      {/* Header */}
      <section className="border-b-2 border-ink py-20 px-4">
        <div className="mx-auto max-w-5xl">
          <p className="overline text-terracotta mb-4">From the desk</p>
          <h1 className="font-display text-5xl md:text-6xl font-semibold text-ink leading-[1.05] tracking-tight">
            The OboLearn Blog
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-16 space-y-16">
        {/* Featured post */}
        <article>
          <p className="overline text-ink-soft mb-6">Latest post</p>
          <Link
            href={`/blog/${featured.slug}`}
            className="group block rounded-[4px] border-2 border-ink bg-cream p-8 shadow-print transition-all hover:-translate-y-1 hover:shadow-print-terracotta focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
          >
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span
                className={`inline-flex rounded-[2px] border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${tagColor[featured.tag]}`}
              >
                {featured.tag}
              </span>
              <span className="text-xs text-ink-soft">{featured.date}</span>
              <span className="text-xs text-ink-soft">· {featured.readTime} read</span>
            </div>
            <h2 className="font-display text-3xl font-semibold text-ink group-hover:text-forest transition-colors leading-snug mb-3">
              {featured.title}
            </h2>
            <p className="text-ink-soft leading-relaxed mb-4">
              {featured.excerpt}
            </p>
            <p className="text-sm font-semibold text-terracotta">
              By {featured.author}
            </p>
          </Link>
        </article>

        {/* Post grid */}
        <div>
          <p className="overline text-ink-soft mb-6">More articles</p>
          <div className="stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <article key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col h-full rounded-[4px] border-2 border-line bg-cream p-6 shadow-print-sm transition-all hover:border-ink hover:-translate-y-1 hover:shadow-print focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                >
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span
                      className={`inline-flex rounded-[2px] border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${tagColor[post.tag]}`}
                    >
                      {post.tag}
                    </span>
                    <span className="text-xs text-ink-soft">{post.date}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-ink group-hover:text-forest transition-colors leading-snug mb-2 flex-1">
                    {post.title}
                  </h3>
                  <p className="text-sm text-ink-soft leading-relaxed mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <p className="text-xs font-semibold text-terracotta">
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
