"use client";

import { useEffect, useRef } from "react";

interface EnsoProps {
  size?: number;
  className?: string;
  light?: boolean;
  animate?: boolean;
}

/**
 * Ensō (円相) - The Zen Circle
 * An imperfect, hand-drawn circle representing enlightenment,
 * the universe, and the void. The gap symbolizes incompleteness
 * and the beauty of imperfection (wabi-sabi).
 */
export function Enso({
  size = 400,
  className = "",
  light = false,
  animate = true
}: EnsoProps) {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (animate && pathRef.current) {
      const length = pathRef.current.getTotalLength();
      pathRef.current.style.strokeDasharray = `${length}`;
      pathRef.current.style.strokeDashoffset = `${length}`;
    }
  }, [animate]);

  // Hand-drawn ensō path with intentional imperfections
  // The path creates an almost-complete circle with varying stroke width effect
  const ensoPath = `
    M 180 50
    C 250 45, 320 80, 350 150
    C 380 220, 370 300, 320 350
    C 270 400, 180 410, 110 370
    C 40 330, 20 250, 35 180
    C 50 110, 100 60, 160 52
  `;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 400 400"
      fill="none"
      className={`enso ${className}`}
      style={{ transform: "rotate(-8deg)" }}
    >
      <defs>
        {/* Brush texture filter for organic feel */}
        <filter id="brush-texture" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.04"
            numOctaves="3"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="2"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>

      <path
        ref={pathRef}
        d={ensoPath}
        stroke={light ? "var(--ink-stroke-light, rgba(248, 247, 244, 0.12))" : "var(--ink-stroke, rgba(26, 26, 26, 0.08))"}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        filter="url(#brush-texture)"
        className={animate ? "enso-draw" : ""}
        style={{
          // Varying stroke width effect via CSS
          paintOrder: "stroke",
        }}
      />

      {/* Secondary stroke for depth - slightly offset */}
      <path
        d={ensoPath}
        stroke={light ? "rgba(248, 247, 244, 0.04)" : "rgba(26, 26, 26, 0.03)"}
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
        style={{ transform: "translate(2px, 2px)" }}
      />
    </svg>
  );
}

interface BrushStrokeProps {
  variant?: "horizontal" | "vertical" | "diagonal";
  length?: number;
  className?: string;
  light?: boolean;
}

/**
 * Calligraphic Brush Stroke
 * Organic strokes with tapered ends suggesting brush pressure variation
 */
export function BrushStroke({
  variant = "horizontal",
  length = 120,
  className = "",
  light = false
}: BrushStrokeProps) {
  // Different stroke paths for each variant
  const paths = {
    horizontal: `
      M 5 25
      Q 20 23, 40 25
      Q 80 28, 120 24
      Q 140 22, 155 25
    `,
    vertical: `
      M 25 5
      Q 23 30, 26 60
      Q 28 100, 24 130
      Q 22 150, 25 165
    `,
    diagonal: `
      M 10 10
      Q 30 25, 50 45
      Q 80 75, 110 100
      Q 130 118, 145 135
    `,
  };

  const viewBoxes = {
    horizontal: "0 0 160 50",
    vertical: "0 0 50 170",
    diagonal: "0 0 155 145",
  };

  const sizes = {
    horizontal: { width: length, height: (length / 160) * 50 },
    vertical: { width: (length / 170) * 50, height: length },
    diagonal: { width: length, height: (length / 155) * 145 },
  };

  return (
    <svg
      width={sizes[variant].width}
      height={sizes[variant].height}
      viewBox={viewBoxes[variant]}
      fill="none"
      className={`brush-stroke ${className}`}
    >
      <defs>
        <filter id={`brush-${variant}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.03"
            numOctaves="2"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="1.5"
          />
        </filter>
      </defs>

      {/* Main stroke */}
      <path
        d={paths[variant]}
        stroke={light ? "var(--ink-stroke-light, rgba(248, 247, 244, 0.12))" : "var(--ink-stroke, rgba(26, 26, 26, 0.08))"}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        filter={`url(#brush-${variant})`}
        className="brush-stroke-path"
      />

      {/* Feathered edge for ink bleed effect */}
      <path
        d={paths[variant]}
        stroke={light ? "rgba(248, 247, 244, 0.03)" : "rgba(26, 26, 26, 0.02)"}
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

interface InkDotsProps {
  count?: number;
  spread?: number;
  className?: string;
  light?: boolean;
}

/**
 * Scattered Ink Dots
 * Like accidental brush spatters - organic and random
 */
export function InkDots({
  count = 5,
  spread = 200,
  className = "",
  light = false
}: InkDotsProps) {
  // Pre-defined organic dot positions and sizes for consistency
  const dots = [
    { cx: 20, cy: 35, r: 2.5, opacity: 0.06 },
    { cx: 85, cy: 15, r: 1.8, opacity: 0.04 },
    { cx: 150, cy: 60, r: 3, opacity: 0.05 },
    { cx: 45, cy: 80, r: 2, opacity: 0.07 },
    { cx: 120, cy: 45, r: 1.5, opacity: 0.05 },
    { cx: 180, cy: 30, r: 2.2, opacity: 0.04 },
    { cx: 70, cy: 55, r: 1.8, opacity: 0.06 },
  ].slice(0, count);

  return (
    <svg
      width={spread}
      height={spread / 2}
      viewBox="0 0 200 100"
      fill="none"
      className={`ink-dots ${className}`}
    >
      <defs>
        <filter id="ink-bleed" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.5" />
        </filter>
      </defs>

      {dots.map((dot, i) => (
        <g key={i}>
          {/* Core dot */}
          <ellipse
            cx={dot.cx}
            cy={dot.cy}
            rx={dot.r}
            ry={dot.r * 0.9}
            fill={light
              ? `rgba(248, 247, 244, ${dot.opacity * 1.5})`
              : `rgba(26, 26, 26, ${dot.opacity})`
            }
            filter="url(#ink-bleed)"
            style={{ transform: `rotate(${i * 15}deg)`, transformOrigin: `${dot.cx}px ${dot.cy}px` }}
          />
          {/* Ink spread halo */}
          <ellipse
            cx={dot.cx}
            cy={dot.cy}
            rx={dot.r * 1.8}
            ry={dot.r * 1.5}
            fill={light
              ? `rgba(248, 247, 244, ${dot.opacity * 0.3})`
              : `rgba(26, 26, 26, ${dot.opacity * 0.3})`
            }
          />
        </g>
      ))}
    </svg>
  );
}

interface InkWashProps {
  className?: string;
  direction?: "top" | "bottom" | "left" | "right";
}

/**
 * Ink Wash Gradient
 * Subtle sumi-e inspired gradient overlay
 */
export function InkWash({
  className = "",
  direction = "bottom"
}: InkWashProps) {
  const gradientRotations = {
    top: "180",
    bottom: "0",
    left: "270",
    right: "90",
  };

  return (
    <div
      className={`ink-wash ${className}`}
      style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(${gradientRotations[direction]}deg,
          var(--ink-wash, rgba(74, 102, 112, 0.03)) 0%,
          transparent 60%
        )`,
        pointerEvents: "none",
      }}
    />
  );
}

/**
 * Floating Ink Marks - Animated scattered elements
 */
export function FloatingMarks({ className = "" }: { className?: string }) {
  return (
    <div className={`floating-marks ${className}`} style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {/* Top left cluster */}
      <div style={{ position: "absolute", top: "10%", left: "5%", opacity: 0.6 }}>
        <InkDots count={3} spread={100} />
      </div>

      {/* Top right single */}
      <div style={{ position: "absolute", top: "20%", right: "15%", opacity: 0.4 }}>
        <BrushStroke variant="diagonal" length={60} />
      </div>

      {/* Bottom area */}
      <div style={{ position: "absolute", bottom: "15%", left: "20%", opacity: 0.5 }}>
        <InkDots count={4} spread={150} />
      </div>
    </div>
  );
}
