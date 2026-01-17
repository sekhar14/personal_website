import { Enso, BrushStroke, InkDots } from "./AbstractElements";

export default function Contact() {
  return (
    <section id="contact" className="section relative overflow-hidden">
      {/* Background Zen elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Centered Ensō behind CTA */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-40">
          <Enso size={500} animate={false} />
        </div>

        {/* Accent glow behind CTA */}
        <div
          className="absolute left-1/2 top-1/3 -translate-x-1/2 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--color-accent-glow) 0%, transparent 70%)" }}
        />

        {/* Scattered ink dots */}
        <div className="absolute top-20 left-[10%] opacity-30">
          <InkDots count={3} spread={120} />
        </div>

        <div className="absolute bottom-40 right-[12%] opacity-25">
          <InkDots count={4} spread={140} />
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-10 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Brush stroke accent */}
          <div className="flex justify-center mb-6 opacity-50">
            <BrushStroke variant="horizontal" length={80} />
          </div>

          {/* Section Header */}
          <p className="text-label mb-4">Get in Touch</p>
          <h2 className="text-heading text-3xl md:text-4xl lg:text-5xl text-[var(--color-ink)] mb-8">
            Let&apos;s Talk
          </h2>

          {/* Description */}
          <p className="text-body-lg mb-12 max-w-2xl mx-auto">
            Not sure if AI is right for your problem? Wondering how to move your
            prototype to production? Thinking about responsible AI before it
            becomes a regulatory headache?
          </p>

          <p className="text-[var(--color-ink)] font-medium mb-10">
            Book a 30-minute consultation. No pitch deck required—just bring
            your hardest questions.
          </p>

          {/* Primary CTA with glow effect */}
          <div className="relative inline-block mb-12">
            {/* Glow background */}
            <div
              className="absolute inset-0 rounded-lg blur-xl opacity-40"
              style={{ background: "var(--gradient-primary)" }}
            />
            <a
              href="https://calendly.com/sekharbanarjee/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-lg px-10 py-5 relative group"
            >
              <span>Book a Discovery Call</span>
              <svg
                width="18"
                height="18"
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
            </a>
          </div>

          {/* Brush stroke divider */}
          <div className="flex items-center justify-center gap-6 mb-10">
            <div className="opacity-40">
              <BrushStroke variant="horizontal" length={50} />
            </div>
            <span className="text-[var(--color-ink-faint)] text-sm">or</span>
            <div className="opacity-40">
              <BrushStroke variant="horizontal" length={50} />
            </div>
          </div>

          {/* Alternative Contact - Enhanced */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <a
              href="mailto:sekharbanarjee14@gmail.com"
              className="group flex items-center gap-3 px-4 py-2 rounded-lg transition-all hover:bg-[var(--color-sage-faint)]"
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--color-sage-faint)] group-hover:bg-[var(--color-sage)] transition-colors">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-[var(--color-sage)] group-hover:text-white transition-colors"
                >
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-[var(--color-ink)] group-hover:text-[var(--color-sage)] transition-colors">
                sekharbanarjee14@gmail.com
              </span>
            </a>

            <a
              href="https://linkedin.com/in/sekharbanarjee31415926"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-4 py-2 rounded-lg transition-all hover:bg-[var(--color-accent-faint)]"
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--color-accent-faint)] group-hover:bg-[var(--color-accent)] transition-colors">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-[var(--color-accent)] group-hover:text-white transition-colors"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </div>
              <span className="text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors">
                LinkedIn
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Footer - Enhanced */}
      <footer className="mt-24 lg:mt-32 pt-8 border-t border-[var(--color-border)] relative">
        {/* Gradient line at top of footer */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-0.5 rounded-full"
          style={{ background: "var(--gradient-primary)" }}
        />

        <div className="container mx-auto px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-small">
            <p className="text-[var(--color-ink-faint)]">
              &copy; {new Date().getFullYear()} Sekhar Banarjee. All rights
              reserved.
            </p>
            <p className="gradient-text font-medium">
              AI Architect & Consultant
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
}
