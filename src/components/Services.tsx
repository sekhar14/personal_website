"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { BrushStroke, InkDots } from "./AbstractElements";

const services = [
  {
    number: "01",
    title: "AI Strategy & Roadmap",
    description:
      "Cut through the hype. I help founders identify where AI creates real value in their product—and build a practical path to get there.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    featured: true,
  },
  {
    number: "02",
    title: "Proof-of-Concept Development",
    description:
      "Validate ideas fast. From transformer-based NLP to custom deep learning architectures, I build working prototypes that prove (or disprove) your hypothesis before you over-invest.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    featured: false,
  },
  {
    number: "03",
    title: "Production Deployment & Scaling",
    description:
      "Move beyond the notebook. I design low-latency inference systems and ML pipelines that handle real-world traffic without breaking.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    featured: false,
  },
  {
    number: "04",
    title: "Responsible AI & Governance",
    description:
      "Build trust with users, investors, and regulators. I establish AI governance frameworks and interpretability practices that make your systems auditable and defensible.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    featured: false,
  },
  {
    number: "05",
    title: "Agentic Workflow Design",
    description:
      "Empower your team with AI agents that work alongside them. I design and implement agentic workflows—from tool-using assistants to multi-agent systems—that automate complex tasks while keeping humans in the loop.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v4" />
        <path d="M12 19v4" />
        <path d="M4.22 4.22l2.83 2.83" />
        <path d="M16.95 16.95l2.83 2.83" />
        <path d="M1 12h4" />
        <path d="M19 12h4" />
        <path d="M4.22 19.78l2.83-2.83" />
        <path d="M16.95 7.05l2.83-2.83" />
      </svg>
    ),
    featured: false,
  },
];

interface ServiceCardProps {
  service: typeof services[0];
  index: number;
  isVisible: boolean;
}

function ServiceCard({ service, index, isVisible }: ServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [ripple, setRipple] = useState<{ x: number; y: number; key: number } | null>(null);
  const cardRef = useRef<HTMLElement>(null);
  const rippleKeyRef = useRef(0);

  const handleMouseEnter = useCallback((e: React.MouseEvent<HTMLElement>) => {
    setIsHovered(true);
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    rippleKeyRef.current += 1;
    setRipple({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      key: rippleKeyRef.current,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
  }, []);

  return (
    <article
      ref={cardRef}
      className={`
        service-card group relative overflow-hidden
        ${service.featured ? "service-card-featured" : ""}
        ${isVisible ? "visible" : ""}
        bg-[var(--color-white)] rounded-xl p-8 lg:p-10
        cursor-default
      `}
      style={{
        animationDelay: `${index * 0.1}s`,
        transform: isHovered ? "translateY(-8px)" : "translateY(0)",
        boxShadow: isHovered
          ? "0 20px 40px rgba(26, 26, 26, 0.12), 0 8px 16px rgba(26, 26, 26, 0.08)"
          : "0 4px 20px rgba(26, 26, 26, 0.08)",
        transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ink ripple overlay */}
      {ripple && (
        <div
          key={ripple.key}
          className="ink-ripple"
          style={{ left: ripple.x, top: ripple.y }}
        />
      )}

      {/* Gradient border on hover */}
      <div
        className="absolute inset-0 rounded-xl pointer-events-none"
        style={{
          padding: "1px",
          background: "var(--gradient-primary)",
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          opacity: isHovered ? 1 : 0,
          transition: "opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />

      {/* Card content */}
      <div className="relative z-10">
        {/* Icon & Number Row */}
        <div className="flex items-start justify-between mb-6">
          <div
            className="icon-container"
            style={{
              transform: isHovered ? "scale(1.08)" : "scale(1)",
              transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            {service.icon}
          </div>
          <span className="service-number">{service.number}</span>
        </div>

        <h3
          className="text-heading text-xl lg:text-2xl mb-4"
          style={{
            color: isHovered ? "var(--color-sage)" : "var(--color-ink)",
            transition: "color 0.3s ease",
          }}
        >
          {service.title}
        </h3>

        <p className="text-body leading-relaxed">{service.description}</p>

        {/* Animated gradient line */}
        <div className="gradient-line-animated" />
      </div>
    </article>
  );
}

export default function Services() {
  const [visibleCards, setVisibleCards] = useState<Set<string>>(new Set());
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    cardsRef.current.forEach((card, index) => {
      if (!card) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleCards((prev) => new Set([...prev, String(index)]));
              observer.disconnect();
            }
          });
        },
        { threshold: 0.2 }
      );

      observer.observe(card);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  return (
    <section id="services" className="section bg-[var(--color-paper)] relative overflow-hidden">
      {/* Background ink elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle gradient orb */}
        <div
          className="absolute top-40 left-[10%] w-80 h-80 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--color-sage-faint) 0%, transparent 70%)" }}
        />

        {/* Second gradient orb for balance */}
        <div
          className="absolute bottom-20 right-[15%] w-96 h-96 rounded-full opacity-15 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--color-accent-faint) 0%, transparent 70%)" }}
        />

        {/* Subtle ink dots in corner */}
        <div className="absolute top-20 right-[10%] opacity-30">
          <InkDots count={5} spread={200} />
        </div>

        {/* Vertical brush accent */}
        <div className="absolute bottom-32 left-[3%] opacity-25">
          <BrushStroke variant="vertical" length={100} />
        </div>

        {/* Additional brush accent on right */}
        <div className="absolute top-1/3 right-[5%] opacity-20 rotate-12">
          <BrushStroke variant="horizontal" length={60} />
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-10 relative z-10">
        {/* Section Header with brush accent */}
        <div className="max-w-2xl mb-16 lg:mb-24">
          {/* Calligraphic brush stroke divider */}
          <div className="mb-6 opacity-50">
            <BrushStroke variant="horizontal" length={80} />
          </div>

          <p className="text-label mb-4">Services</p>
          <h2 className="text-heading text-3xl md:text-4xl lg:text-5xl text-[var(--color-ink)]">
            How I Can Help
          </h2>
        </div>

        {/* Services Grid - Asymmetric Bento Layout */}
        <div className="services-bento-grid">
          {services.map((service, index) => (
            <div
              key={service.number}
              ref={(el) => { cardsRef.current[index] = el; }}
              className={service.featured ? "col-span-1 lg:col-span-2" : ""}
            >
              <ServiceCard
                service={service}
                index={index}
                isVisible={visibleCards.has(String(index))}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
