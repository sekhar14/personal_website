import Image from "next/image";
import { Enso, BrushStroke, InkDots } from "./AbstractElements";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-20 relative overflow-hidden animated-gradient-bg">
      {/* Background Zen Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large Ensō - positioned to frame the content */}
        <div
          className="absolute -right-20 top-1/2 -translate-y-1/2 opacity-50 float-gentle"
          style={{ animationDelay: "0s" }}
        >
          <Enso size={600} animate />
        </div>

        {/* Subtle gradient orb - top right */}
        <div
          className="absolute top-20 right-[15%] w-96 h-96 rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--color-accent-glow) 0%, transparent 70%)" }}
        />

        {/* Scattered ink dots - top area */}
        <div className="absolute top-32 left-[10%] opacity-50">
          <InkDots count={4} spread={180} />
        </div>

        {/* Single brush stroke accent - bottom left */}
        <div className="absolute bottom-40 left-[5%] opacity-40 animate-fade-in delay-4">
          <BrushStroke variant="horizontal" length={100} />
        </div>

        {/* Additional ink marks - right side */}
        <div className="absolute top-1/4 right-[25%] opacity-30">
          <InkDots count={3} spread={120} />
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            {/* Brush stroke accent above label */}
            <div className="mb-4 opacity-60 animate-fade-in">
              <BrushStroke variant="horizontal" length={60} />
            </div>

            <p className="text-label animate-fade-in-up mb-6">
              AI Architect & Consultant
            </p>

            <h1 className="text-display text-4xl md:text-5xl lg:text-6xl text-[var(--color-ink)] mb-8 animate-fade-in-up delay-1">
              Build AI That
              <br />
              <span className="italic gradient-text-animated">Actually Ships.</span>
            </h1>

            <p className="text-body-lg max-w-xl mb-10 animate-fade-in-up delay-2">
              I help startups and scale-ups move from AI ambition to production
              reality—with systems that are fast, reliable, and built to last.
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-in-up delay-3">
              <a href="#contact" className="btn-primary group">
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
              </a>
              <a href="#results" className="btn-secondary">
                View My Work
              </a>
            </div>
          </div>

          {/* Profile Image with Animated Gradient Ring */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end animate-fade-in delay-2">
            <div className="relative">
              {/* Ensō behind the image - more subtle */}
              <div className="absolute -inset-20 flex items-center justify-center opacity-40">
                <Enso size={500} animate />
              </div>

              {/* Animated gradient glow behind photo */}
              <div
                className="absolute -inset-8 rounded-full opacity-60 blur-2xl"
                style={{
                  background: "conic-gradient(from 0deg, var(--color-sage), var(--color-accent), var(--color-sage-light), var(--color-accent-light), var(--color-sage))",
                  animation: "ring-spin 10s linear infinite"
                }}
              />

              {/* Profile container with gradient ring */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full p-1"
                style={{ background: "var(--gradient-ring)" }}>
                {/* Inner container */}
                <div className="w-full h-full rounded-full overflow-hidden bg-[var(--color-paper)] p-1">
                  <div className="relative w-full h-full rounded-full overflow-hidden">
                    <Image
                      src="/sekhar-profile.png"
                      alt="Sekhar Banarjee - AI Architect"
                      fill
                      className="object-cover object-center"
                      priority
                      sizes="(max-width: 768px) 256px, (max-width: 1024px) 320px, 384px"
                    />
                  </div>
                </div>
              </div>

              {/* Accent glow spot */}
              <div
                className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full blur-xl opacity-40"
                style={{ background: "var(--color-accent)" }}
              />

              {/* Small brush accent */}
              <div className="absolute -bottom-12 -right-16 opacity-50">
                <BrushStroke variant="diagonal" length={80} />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator - enhanced */}
        <div className="hidden lg:flex justify-center mt-20 animate-fade-in delay-5">
          <a
            href="#services"
            className="group flex flex-col items-center gap-2 text-[var(--color-ink-faint)] hover:text-[var(--color-accent)] transition-colors"
          >
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <div className="relative">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                className="animate-bounce"
              >
                <path
                  d="M10 3v14m0 0l-5-5m5 5l5-5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {/* Subtle glow on hover */}
              <div className="absolute inset-0 rounded-full bg-[var(--color-accent-glow)] opacity-0 group-hover:opacity-100 blur-md transition-opacity" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
