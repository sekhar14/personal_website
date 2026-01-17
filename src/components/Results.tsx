"use client";

import { Enso, BrushStroke, InkDots } from "./AbstractElements";

const results = [
  {
    metric: "5B+",
    label: "Transactions / Month",
    description:
      "Built a document understanding engine from the ground up for an insurance tech startup—now processing over 5 billion transactions monthly at production scale.",
  },
  {
    metric: "80%",
    label: "Research Time Reduced",
    description:
      "Automated intelligence extraction from SEC filings and built consensus models for financial analysis—cutting research cycles from days to hours.",
  },
  {
    metric: "10+",
    label: "Teams Transformed",
    description:
      "Guided engineering teams in adopting agentic coding workflows—accelerating development velocity, reducing context switching, and enabling developers to ship faster with AI-native tooling.",
  },
  {
    metric: "Responsible",
    label: "AI at Scale",
    description:
      "Led governance and ethical AI practices for generative AI products at Mea (UK), building guardrails for enterprise-scale deployments.",
  },
];

export default function Results() {
  return (
    <section id="results" className="relative overflow-hidden">
      {/* Gradient transition from light to dark */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[var(--color-paper)] to-transparent z-10 pointer-events-none" />

      {/* Wave divider at top */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120V60C240 20 480 0 720 20C960 40 1200 80 1440 60V120H0Z"
            fill="var(--color-paper)"
          />
        </svg>
      </div>

      <div className="section bg-[var(--color-ink)] pt-32">
        {/* Background Zen elements - LIGHT variants for dark background */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Large Ensō in background */}
          <div className="absolute -left-32 top-1/2 -translate-y-1/2 opacity-40 float-gentle">
            <Enso size={500} light animate={false} />
          </div>

          {/* Accent glow orb */}
          <div
            className="absolute bottom-20 right-[10%] w-96 h-96 rounded-full opacity-20 blur-3xl"
            style={{ background: "radial-gradient(circle, var(--color-accent-glow) 0%, transparent 70%)" }}
          />

          {/* Brush strokes */}
          <div className="absolute top-40 right-[15%] opacity-30">
            <BrushStroke variant="horizontal" length={120} light />
          </div>

          <div className="absolute bottom-32 right-[8%] opacity-25">
            <BrushStroke variant="diagonal" length={80} light />
          </div>

          {/* Ink dots */}
          <div className="absolute top-1/3 right-[5%] opacity-20">
            <InkDots count={4} spread={150} light />
          </div>
        </div>

        <div className="container mx-auto px-6 lg:px-10 relative z-10">
          {/* Section Header */}
          <div className="max-w-2xl mb-16 lg:mb-24">
            {/* Light brush accent */}
            <div className="mb-6 opacity-40">
              <BrushStroke variant="horizontal" length={80} light />
            </div>

            <p className="text-label text-[var(--color-accent-light)] mb-4">
              Track Record
            </p>
            <h2 className="text-heading text-3xl md:text-4xl lg:text-5xl text-[var(--color-paper)]">
              Results That Matter
            </h2>
          </div>

          {/* Results Grid */}
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
            {results.map((result, index) => (
              <article key={index} className="group relative">
                {/* Large Metric with glow effect */}
                <div className="mb-6">
                  <span className="text-display text-4xl md:text-5xl lg:text-6xl text-[var(--color-paper)] block metric-glow">
                    {result.metric}
                  </span>
                  <span className="text-heading text-xl md:text-2xl gradient-text">
                    {result.label}
                  </span>
                </div>

                {/* Description */}
                <p className="text-[var(--color-ink-faint)] leading-relaxed max-w-md">
                  {result.description}
                </p>

                {/* Gradient line with reveal animation */}
                <div className="mt-8 h-0.5 bg-[var(--color-ink-light)] w-16 group-hover:w-full transition-all duration-500 rounded-full overflow-hidden relative">
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: "var(--gradient-primary)" }}
                  />
                </div>

                {/* Subtle brush accent on hover */}
                <div className="absolute -top-4 -right-4 opacity-0 group-hover:opacity-20 transition-opacity duration-500">
                  <BrushStroke variant="diagonal" length={50} light />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
