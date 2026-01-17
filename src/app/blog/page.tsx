import Link from "next/link";
import { getAllBlogPosts } from "@/lib/blog";
import { BrushStroke, InkDots, Enso } from "@/components/AbstractElements";

export const metadata = {
  title: "Blog | Sekhar Banarjee - AI Architect",
  description:
    "Insights on AI engineering, production ML systems, and the future of software development.",
};

export default function BlogPage() {
  const posts = getAllBlogPosts();

  return (
    <main className="min-h-screen bg-[var(--color-paper)]">
      {/* Header spacing */}
      <div className="h-20" />

      {/* Hero Section */}
      <section className="section relative overflow-hidden animated-gradient-bg">
        {/* Background elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -right-20 top-1/2 -translate-y-1/2 opacity-30">
            <Enso size={400} animate={false} />
          </div>
          <div className="absolute top-20 left-[10%] opacity-40">
            <InkDots count={4} spread={150} />
          </div>
        </div>

        <div className="container mx-auto px-6 lg:px-10 relative z-10">
          <div className="max-w-3xl">
            <div className="mb-6 opacity-50">
              <BrushStroke variant="horizontal" length={80} />
            </div>

            <p className="text-label mb-4">Blog</p>
            <h1 className="text-display text-4xl md:text-5xl lg:text-6xl text-[var(--color-ink)] mb-6">
              Thoughts on{" "}
              <span className="italic gradient-text-animated">AI & Engineering</span>
            </h1>
            <p className="text-body-lg max-w-2xl">
              Deep dives into production AI systems, engineering leadership, and
              the technologies shaping how we build software.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="section bg-[var(--color-white)]">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="grid gap-8 lg:gap-12">
            {posts.map((post, index) => (
              <article
                key={post.slug}
                className="group"
              >
                <Link href={`/blog/${post.slug}`}>
                  <div
                    className={`card-elevated gradient-border p-8 lg:p-10 ${
                      post.featured ? "lg:p-12" : ""
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-10">
                      {/* Content */}
                      <div className="flex-1">
                        {/* Meta */}
                        <div className="flex flex-wrap items-center gap-4 mb-4">
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-accent-faint)] text-[var(--color-accent)]">
                            {post.category}
                          </span>
                          <span className="text-small text-[var(--color-ink-faint)]">
                            {new Date(post.date).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </span>
                          <span className="text-small text-[var(--color-ink-faint)]">
                            {post.readTime}
                          </span>
                        </div>

                        {/* Title */}
                        <h2
                          className={`text-heading text-[var(--color-ink)] mb-4 group-hover:text-[var(--color-sage)] transition-colors ${
                            post.featured
                              ? "text-2xl lg:text-3xl"
                              : "text-xl lg:text-2xl"
                          }`}
                        >
                          {post.title}
                        </h2>

                        {/* Excerpt */}
                        <p className="text-body leading-relaxed mb-6">
                          {post.excerpt}
                        </p>

                        {/* Read more link */}
                        <div className="flex items-center gap-2 text-[var(--color-sage)] group-hover:text-[var(--color-accent)] transition-colors font-medium">
                          <span>Read article</span>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            className="transition-transform group-hover:translate-x-1"
                          >
                            <path
                              d="M3 8h10m0 0L9 4m4 4L9 12"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      </div>

                      {/* Featured badge */}
                      {post.featured && (
                        <div className="hidden lg:flex items-center justify-center w-24 h-24 rounded-full bg-[var(--color-sage-faint)]">
                          <div className="text-center">
                            <svg
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              className="mx-auto mb-1 text-[var(--color-sage)]"
                            >
                              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                            </svg>
                            <span className="text-xs text-[var(--color-sage)] font-medium">
                              Featured
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Gradient line accent */}
                    <div className="mt-8 h-0.5 bg-[var(--color-border)] relative overflow-hidden rounded-full">
                      <div
                        className="absolute inset-y-0 left-0 w-0 group-hover:w-full transition-all duration-500 rounded-full"
                        style={{ background: "var(--gradient-primary)" }}
                      />
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          {/* Empty state */}
          {posts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-body-lg text-[var(--color-ink-muted)]">
                No posts yet. Check back soon!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Back to home */}
      <section className="py-12 bg-[var(--color-paper)]">
        <div className="container mx-auto px-6 lg:px-10 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[var(--color-ink-muted)] hover:text-[var(--color-sage)] transition-colors"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="rotate-180"
            >
              <path
                d="M3 8h10m0 0L9 4m4 4L9 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Back to home</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
