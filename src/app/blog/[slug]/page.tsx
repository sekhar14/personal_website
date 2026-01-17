import { notFound } from "next/navigation";
import Link from "next/link";
import { getBlogPost, getAllBlogPosts } from "@/lib/blog";
import { BrushStroke, InkDots, Enso } from "@/components/AbstractElements";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllBlogPosts();
  // Exclude posts with custom renderers (they have dedicated pages)
  return posts
    .filter((post) => !post.hasCustomRenderer)
    .map((post) => ({
      slug: post.slug,
    }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: `${post.title} | Sekhar Banarjee`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[var(--color-paper)]">
      {/* Header spacing */}
      <div className="h-20" />

      {/* Hero Section */}
      <section className="section relative overflow-hidden animated-gradient-bg pb-12">
        {/* Background elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -right-32 top-1/2 -translate-y-1/2 opacity-20">
            <Enso size={500} animate={false} />
          </div>
          <div className="absolute top-20 left-[5%] opacity-30">
            <InkDots count={3} spread={120} />
          </div>
          <div
            className="absolute top-40 right-[15%] w-80 h-80 rounded-full opacity-20 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, var(--color-accent-glow) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="container mx-auto px-6 lg:px-10 relative z-10">
          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[var(--color-ink-muted)] hover:text-[var(--color-sage)] transition-colors mb-8"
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
            <span>All articles</span>
          </Link>

          <div className="max-w-3xl">
            <div className="mb-6 opacity-50">
              <BrushStroke variant="horizontal" length={60} />
            </div>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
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
            <h1 className="text-display text-3xl md:text-4xl lg:text-5xl text-[var(--color-ink)] mb-6">
              {post.title}
            </h1>

            {/* Excerpt */}
            <p className="text-body-lg text-[var(--color-ink-light)]">
              {post.excerpt}
            </p>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-12 lg:py-20">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mx-auto">
            <div
              className="prose prose-lg prose-slate
                prose-headings:font-serif prose-headings:font-normal prose-headings:text-[var(--color-ink)]
                prose-h2:text-2xl prose-h2:lg:text-3xl prose-h2:mt-12 prose-h2:mb-6
                prose-h3:text-xl prose-h3:lg:text-2xl prose-h3:mt-8 prose-h3:mb-4
                prose-p:text-[var(--color-ink-light)] prose-p:leading-relaxed prose-p:mb-6
                prose-strong:text-[var(--color-ink)] prose-strong:font-semibold
                prose-a:text-[var(--color-sage)] prose-a:no-underline hover:prose-a:text-[var(--color-accent)]
                prose-ul:text-[var(--color-ink-light)] prose-ul:my-6
                prose-li:my-2
                prose-blockquote:border-l-[var(--color-accent)] prose-blockquote:bg-[var(--color-accent-faint)] prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:not-italic
                prose-code:text-[var(--color-accent)] prose-code:bg-[var(--color-accent-faint)] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-normal prose-code:before:content-none prose-code:after:content-none
                prose-hr:border-[var(--color-border)] prose-hr:my-12
              "
              dangerouslySetInnerHTML={{ __html: formatContent(post.content) }}
            />
          </div>
        </div>
      </article>

      {/* Author Card */}
      <section className="py-12 bg-[var(--color-white)]">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mx-auto">
            <div className="card-elevated p-8 lg:p-10">
              <div className="flex flex-col sm:flex-row items-start gap-6">
                {/* Author avatar placeholder */}
                <div
                  className="w-16 h-16 rounded-full flex-shrink-0"
                  style={{ background: "var(--gradient-primary)" }}
                />
                <div>
                  <h3 className="text-heading text-xl text-[var(--color-ink)] mb-2">
                    Sekhar Banarjee
                  </h3>
                  <p className="text-body mb-4">
                    AI Architect with 8+ years building production ML systems.
                    Currently leading Responsible AI at Mea (UK). I write about
                    making AI actually work in the real world.
                  </p>
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 text-[var(--color-sage)] hover:text-[var(--color-accent)] transition-colors font-medium"
                  >
                    <span>Get in touch</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M3 8h10m0 0L9 4m4 4L9 12"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-[var(--color-ink)] relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -left-20 top-1/2 -translate-y-1/2 opacity-30">
            <Enso size={400} light animate={false} />
          </div>
          <div
            className="absolute right-[10%] top-1/2 -translate-y-1/2 w-80 h-80 rounded-full opacity-20 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, var(--color-accent-glow) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="container mx-auto px-6 lg:px-10 relative z-10 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-heading text-2xl md:text-3xl lg:text-4xl text-[var(--color-paper)] mb-6">
              Ready to Build AI That Ships?
            </h2>
            <p className="text-[var(--color-ink-faint)] mb-8">
              Let&apos;s discuss how to bring production-grade AI to your product.
            </p>
            <div className="relative inline-block">
              <div
                className="absolute inset-0 rounded-lg blur-xl opacity-40"
                style={{ background: "var(--gradient-primary)" }}
              />
              <Link href="/#contact" className="btn-primary relative group">
                <span>Book a Discovery Call</span>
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
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

// Simple markdown-to-HTML converter for blog content
function formatContent(content: string): string {
  return content
    // Headers
    .replace(/^### (.*$)/gm, '<h3>$1</h3>')
    .replace(/^## (.*$)/gm, '<h2>$1</h2>')
    // Bold
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    // Italic
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    // Links
    .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2">$1</a>')
    // Inline code
    .replace(/`(.*?)`/g, '<code>$1</code>')
    // Unordered lists
    .replace(/^- (.*$)/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')
    // Horizontal rule
    .replace(/^---$/gm, '<hr />')
    // Paragraphs
    .replace(/\n\n(?!<)/g, '</p><p>')
    // Wrap in paragraph tags
    .replace(/^(?!<)(.+)$/gm, (match) => {
      if (match.startsWith('<')) return match;
      return `<p>${match}</p>`;
    })
    // Clean up empty paragraphs
    .replace(/<p>\s*<\/p>/g, '')
    .replace(/<p>(<h[23]>)/g, '$1')
    .replace(/(<\/h[23]>)<\/p>/g, '$1')
    .replace(/<p>(<ul>)/g, '$1')
    .replace(/(<\/ul>)<\/p>/g, '$1')
    .replace(/<p>(<hr \/>)<\/p>/g, '$1')
    .trim();
}
