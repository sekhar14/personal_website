import { BrushStroke, InkDots, InkWash } from "./AbstractElements";

const credentials = [
  {
    label: "Track Record",
    value: "6+ startups/companies",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    label: "Experience",
    value: "8+ years in AI/ML",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12,6 12,12 16,14" />
      </svg>
    ),
  },
  {
    label: "Education",
    value: "B.Tech CS, NIST",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  {
    label: "Certifications",
    value: "TensorFlow, Spark, HPC",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="7" />
        <polyline points="8.21,13.89 7,23 12,20 17,23 15.79,13.88" />
      </svg>
    ),
  },
];

export default function About() {
  return (
    <section id="about" className="section relative overflow-hidden">
      {/* Ink wash gradient at top */}
      <InkWash direction="top" className="opacity-50" />

      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle accent glow */}
        <div
          className="absolute top-1/2 right-[5%] w-80 h-80 rounded-full opacity-15 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--color-sage-faint) 0%, transparent 70%)" }}
        />

        {/* Vertical brush stroke in left area */}
        <div className="absolute top-1/4 left-[8%] opacity-40 hidden lg:block">
          <BrushStroke variant="vertical" length={150} />
        </div>

        {/* Ink dots scattered */}
        <div className="absolute bottom-32 right-[15%] opacity-25">
          <InkDots count={4} spread={160} />
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Section Header - Asymmetric */}
          <div className="lg:col-span-4 relative">
            {/* Brush accent */}
            <div className="mb-6 opacity-50">
              <BrushStroke variant="horizontal" length={60} />
            </div>

            <p className="text-label mb-4">About</p>
            <h2 className="text-heading text-3xl md:text-4xl text-[var(--color-ink)] sticky top-28">
              Building systems
              <br />
              <span className="italic gradient-text">that work.</span>
            </h2>

            {/* Decorative vertical stroke below heading */}
            <div className="hidden lg:block mt-12 opacity-30">
              <BrushStroke variant="vertical" length={80} />
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-8">
            <div className="max-w-2xl">
              <p className="text-body-lg mb-8 text-[var(--color-ink)]">
                I&apos;m Sekhar Banarjee—an independent AI consultant with 8+
                years of experience building intelligent systems across 6+
                startups and enterprises.
              </p>

              <div className="space-y-6 text-body mb-12">
                <p>
                  Previously, I led the Responsible Generative AI team at Mea
                  (UK), designing ethical AI solutions at scale. I&apos;ve built
                  NLP systems, custom transformer architectures, and ML
                  platforms across fintech, conversational AI, and enterprise
                  software—from early-stage startups to established companies.
                </p>

                <p>
                  I&apos;ve published research on deep learning and distributed
                  computing. I hold certifications in TensorFlow, Spark, and
                  high-performance computing. And I write production code in
                  Rust when milliseconds matter.
                </p>

                <p className="text-[var(--color-ink-light)] font-medium">
                  Now I help founders and teams who want technical depth without
                  enterprise bloat—clear thinking, honest assessments, and
                  systems that ship.
                </p>
              </div>

              {/* Credentials Grid - Enhanced */}
              <div className="relative">
                {/* Gradient divider line */}
                <div
                  className="mb-8 h-0.5 w-24 rounded-full"
                  style={{ background: "var(--gradient-primary)" }}
                />

                <div className="grid grid-cols-2 gap-6">
                  {credentials.map((cred) => (
                    <div
                      key={cred.label}
                      className="group p-4 rounded-lg transition-all hover:bg-[var(--color-white)] hover:shadow-[var(--shadow-sm)]"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[var(--color-sage)] group-hover:text-[var(--color-accent)] transition-colors">
                          {cred.icon}
                        </span>
                        <p className="text-label">{cred.label}</p>
                      </div>
                      <p className="text-[var(--color-ink)] font-medium">
                        {cred.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
