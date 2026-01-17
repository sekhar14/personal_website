"use client";

import { useState } from "react";

// Training progression data
const trainingData = [
  { epoch: 0, qwen14b: 42.3, gpt4: 87.2, sonnet: 84.5 },
  { epoch: 1, qwen14b: 58.7, gpt4: 87.2, sonnet: 84.5 },
  { epoch: 2, qwen14b: 71.2, gpt4: 87.2, sonnet: 84.5 },
  { epoch: 3, qwen14b: 79.8, gpt4: 87.2, sonnet: 84.5 },
  { epoch: 4, qwen14b: 85.4, gpt4: 87.2, sonnet: 84.5 },
  { epoch: 5, qwen14b: 89.1, gpt4: 87.2, sonnet: 84.5 },
  { epoch: 6, qwen14b: 91.8, gpt4: 87.2, sonnet: 84.5 },
];

// Task-specific performance comparison
const taskPerformance = [
  { task: "Email Classification", qwen14b: 94.2, gpt4: 89.1, sonnet: 87.3 },
  { task: "Intent Extraction", qwen14b: 91.7, gpt4: 88.4, sonnet: 85.9 },
  { task: "Draft Generation", qwen14b: 88.9, gpt4: 91.2, sonnet: 89.7 },
  { task: "Action Detection", qwen14b: 96.3, gpt4: 84.7, sonnet: 82.1 },
  { task: "Priority Scoring", qwen14b: 93.1, gpt4: 86.2, sonnet: 84.8 },
  { task: "Thread Summarization", qwen14b: 89.4, gpt4: 92.1, sonnet: 90.3 },
];

// Cost comparison data
const costData = [
  { model: "GPT-4", costPer1k: 30.0, latency: 2.8, color: "#10a37f" },
  { model: "Claude Sonnet", costPer1k: 15.0, latency: 2.1, color: "#d97706" },
  { model: "Qwen-14B (Ours)", costPer1k: 0.12, latency: 0.34, color: "#E07A5F" },
];

export function TrainingProgressChart() {
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  const maxY = 100;
  const chartHeight = 300;
  const chartWidth = 600;
  const padding = { top: 20, right: 30, bottom: 40, left: 50 };

  const innerWidth = chartWidth - padding.left - padding.right;
  const innerHeight = chartHeight - padding.top - padding.bottom;

  const xScale = (epoch: number) => padding.left + (epoch / 6) * innerWidth;
  const yScale = (value: number) => padding.top + innerHeight - (value / maxY) * innerHeight;

  return (
    <div className="my-12">
      <h4 className="text-heading text-lg text-[var(--color-ink)] mb-4">
        Training Progression: Accuracy Over Epochs
      </h4>
      <div className="bg-[var(--color-white)] rounded-xl p-6 shadow-[var(--shadow-sm)] overflow-x-auto">
        <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full max-w-2xl mx-auto">
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((tick) => (
            <g key={tick}>
              <line
                x1={padding.left}
                y1={yScale(tick)}
                x2={chartWidth - padding.right}
                y2={yScale(tick)}
                stroke="var(--color-border)"
                strokeDasharray="4,4"
              />
              <text
                x={padding.left - 10}
                y={yScale(tick)}
                textAnchor="end"
                dominantBaseline="middle"
                className="text-xs fill-[var(--color-ink-muted)]"
              >
                {tick}%
              </text>
            </g>
          ))}

          {/* X-axis labels */}
          {trainingData.map((d, i) => (
            <text
              key={i}
              x={xScale(d.epoch)}
              y={chartHeight - 10}
              textAnchor="middle"
              className="text-xs fill-[var(--color-ink-muted)]"
            >
              Epoch {d.epoch}
            </text>
          ))}

          {/* GPT-4 line (horizontal baseline) */}
          <line
            x1={padding.left}
            y1={yScale(87.2)}
            x2={chartWidth - padding.right}
            y2={yScale(87.2)}
            stroke="#10a37f"
            strokeWidth="2"
            strokeDasharray="8,4"
            opacity="0.7"
          />
          <text
            x={chartWidth - padding.right + 5}
            y={yScale(87.2)}
            dominantBaseline="middle"
            className="text-xs fill-[#10a37f] font-medium"
          >
            GPT-4
          </text>

          {/* Sonnet line (horizontal baseline) */}
          <line
            x1={padding.left}
            y1={yScale(84.5)}
            x2={chartWidth - padding.right}
            y2={yScale(84.5)}
            stroke="#d97706"
            strokeWidth="2"
            strokeDasharray="8,4"
            opacity="0.7"
          />
          <text
            x={chartWidth - padding.right + 5}
            y={yScale(84.5)}
            dominantBaseline="middle"
            className="text-xs fill-[#d97706] font-medium"
          >
            Sonnet
          </text>

          {/* Qwen-14B training curve */}
          <defs>
            <linearGradient id="qwenGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-sage)" />
              <stop offset="100%" stopColor="var(--color-accent)" />
            </linearGradient>
          </defs>

          <path
            d={trainingData
              .map((d, i) => `${i === 0 ? "M" : "L"} ${xScale(d.epoch)} ${yScale(d.qwen14b)}`)
              .join(" ")}
            fill="none"
            stroke="url(#qwenGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data points for Qwen-14B */}
          {trainingData.map((d, i) => (
            <g key={i}>
              <circle
                cx={xScale(d.epoch)}
                cy={yScale(d.qwen14b)}
                r={hoveredPoint === i ? 8 : 5}
                fill="var(--color-accent)"
                stroke="var(--color-white)"
                strokeWidth="2"
                className="transition-all duration-200 cursor-pointer"
                onMouseEnter={() => setHoveredPoint(i)}
                onMouseLeave={() => setHoveredPoint(null)}
              />
              {hoveredPoint === i && (
                <g>
                  <rect
                    x={xScale(d.epoch) - 35}
                    y={yScale(d.qwen14b) - 35}
                    width="70"
                    height="24"
                    rx="4"
                    fill="var(--color-ink)"
                  />
                  <text
                    x={xScale(d.epoch)}
                    y={yScale(d.qwen14b) - 19}
                    textAnchor="middle"
                    className="text-xs fill-white font-medium"
                  >
                    {d.qwen14b.toFixed(1)}%
                  </text>
                </g>
              )}
            </g>
          ))}

          {/* Crossing point highlight */}
          <circle
            cx={xScale(4)}
            cy={yScale(85.4)}
            r="12"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2"
            strokeDasharray="4,2"
            opacity="0.5"
          />
        </svg>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-6 mt-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-1 rounded" style={{ background: "linear-gradient(90deg, var(--color-sage), var(--color-accent))" }} />
            <span className="text-[var(--color-ink-muted)]">Qwen-14B Fine-tuned</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-[#10a37f]" style={{ borderStyle: "dashed" }} />
            <span className="text-[var(--color-ink-muted)]">GPT-4 Baseline</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-[#d97706]" style={{ borderStyle: "dashed" }} />
            <span className="text-[var(--color-ink-muted)]">Claude Sonnet Baseline</span>
          </div>
        </div>
      </div>
      <p className="text-small text-[var(--color-ink-muted)] mt-3 text-center">
        Fine-tuned Qwen-14B surpasses GPT-4 after epoch 4 and reaches 91.8% accuracy
      </p>
    </div>
  );
}

export function TaskPerformanceChart() {
  const [activeModel, setActiveModel] = useState<string | null>(null);

  const maxValue = 100;
  const barHeight = 32;
  const gap = 16;

  return (
    <div className="my-12">
      <h4 className="text-heading text-lg text-[var(--color-ink)] mb-4">
        Task-Specific Performance Comparison
      </h4>
      <div className="bg-[var(--color-white)] rounded-xl p-6 shadow-[var(--shadow-sm)]">
        {/* Filter buttons */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setActiveModel(null)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeModel === null
                ? "bg-[var(--color-ink)] text-white"
                : "bg-[var(--color-border)] text-[var(--color-ink-muted)] hover:bg-[var(--color-ink-faint)]"
            }`}
          >
            All Models
          </button>
          <button
            onClick={() => setActiveModel("qwen14b")}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeModel === "qwen14b"
                ? "bg-[var(--color-accent)] text-white"
                : "bg-[var(--color-accent-faint)] text-[var(--color-accent)] hover:bg-[var(--color-accent)]/20"
            }`}
          >
            Qwen-14B (Ours)
          </button>
          <button
            onClick={() => setActiveModel("gpt4")}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeModel === "gpt4"
                ? "bg-[#10a37f] text-white"
                : "bg-[#10a37f]/10 text-[#10a37f] hover:bg-[#10a37f]/20"
            }`}
          >
            GPT-4
          </button>
          <button
            onClick={() => setActiveModel("sonnet")}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeModel === "sonnet"
                ? "bg-[#d97706] text-white"
                : "bg-[#d97706]/10 text-[#d97706] hover:bg-[#d97706]/20"
            }`}
          >
            Claude Sonnet
          </button>
        </div>

        <div className="space-y-4">
          {taskPerformance.map((task, i) => (
            <div key={i} className="group">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-[var(--color-ink)]">{task.task}</span>
                {activeModel === null && (
                  <span className="text-xs text-[var(--color-accent)] font-medium">
                    {task.qwen14b > task.gpt4 && task.qwen14b > task.sonnet ? "🏆 Qwen wins" : ""}
                  </span>
                )}
              </div>
              <div className="relative h-8 bg-[var(--color-paper)] rounded-lg overflow-hidden">
                {/* Qwen-14B bar */}
                {(activeModel === null || activeModel === "qwen14b") && (
                  <div
                    className="absolute top-0 left-0 h-full rounded-lg transition-all duration-500"
                    style={{
                      width: `${task.qwen14b}%`,
                      background: "linear-gradient(90deg, var(--color-sage), var(--color-accent))",
                      opacity: activeModel === null ? 1 : 1,
                      zIndex: 3,
                    }}
                  >
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-bold text-white">
                      {task.qwen14b}%
                    </span>
                  </div>
                )}

                {/* GPT-4 bar */}
                {(activeModel === null || activeModel === "gpt4") && (
                  <div
                    className="absolute top-0 left-0 h-full rounded-lg transition-all duration-500"
                    style={{
                      width: `${task.gpt4}%`,
                      background: "#10a37f",
                      opacity: activeModel === null ? 0.3 : 1,
                      zIndex: activeModel === "gpt4" ? 3 : 1,
                    }}
                  >
                    {activeModel === "gpt4" && (
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-bold text-white">
                        {task.gpt4}%
                      </span>
                    )}
                  </div>
                )}

                {/* Sonnet bar */}
                {(activeModel === null || activeModel === "sonnet") && (
                  <div
                    className="absolute top-0 left-0 h-full rounded-lg transition-all duration-500"
                    style={{
                      width: `${task.sonnet}%`,
                      background: "#d97706",
                      opacity: activeModel === null ? 0.2 : 1,
                      zIndex: activeModel === "sonnet" ? 3 : 0,
                    }}
                  >
                    {activeModel === "sonnet" && (
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-bold text-white">
                        {task.sonnet}%
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-[var(--color-border)]">
          <div className="text-center">
            <div className="text-2xl font-bold gradient-text">4/6</div>
            <div className="text-xs text-[var(--color-ink-muted)]">Tasks Won by Qwen-14B</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[var(--color-accent)]">+5.2%</div>
            <div className="text-xs text-[var(--color-ink-muted)]">Avg. Improvement vs GPT-4</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[var(--color-sage)]">+7.1%</div>
            <div className="text-xs text-[var(--color-ink-muted)]">Avg. Improvement vs Sonnet</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CostComparisonChart() {
  return (
    <div className="my-12">
      <h4 className="text-heading text-lg text-[var(--color-ink)] mb-4">
        Cost & Latency: The Business Case
      </h4>
      <div className="grid md:grid-cols-2 gap-6">
        {/* Cost comparison */}
        <div className="bg-[var(--color-white)] rounded-xl p-6 shadow-[var(--shadow-sm)]">
          <h5 className="text-sm font-medium text-[var(--color-ink-muted)] mb-4">
            Cost per 1K Requests (USD)
          </h5>
          <div className="space-y-4">
            {costData.map((item, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-[var(--color-ink)]">{item.model}</span>
                  <span className="text-sm font-bold" style={{ color: item.color }}>
                    ${item.costPer1k.toFixed(2)}
                  </span>
                </div>
                <div className="h-3 bg-[var(--color-paper)] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${Math.min((item.costPer1k / 30) * 100, 100)}%`,
                      background: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-[var(--color-accent-faint)] rounded-lg">
            <div className="text-3xl font-bold text-[var(--color-accent)]">250x</div>
            <div className="text-sm text-[var(--color-ink-muted)]">Cost reduction vs GPT-4</div>
          </div>
        </div>

        {/* Latency comparison */}
        <div className="bg-[var(--color-white)] rounded-xl p-6 shadow-[var(--shadow-sm)]">
          <h5 className="text-sm font-medium text-[var(--color-ink-muted)] mb-4">
            Average Latency (seconds)
          </h5>
          <div className="space-y-4">
            {costData.map((item, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-[var(--color-ink)]">{item.model}</span>
                  <span className="text-sm font-bold" style={{ color: item.color }}>
                    {item.latency}s
                  </span>
                </div>
                <div className="h-3 bg-[var(--color-paper)] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${(item.latency / 3) * 100}%`,
                      background: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-[var(--color-sage-faint)] rounded-lg">
            <div className="text-3xl font-bold text-[var(--color-sage)]">8.2x</div>
            <div className="text-sm text-[var(--color-ink-muted)]">Faster than GPT-4</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ModelArchitectureVisual() {
  return (
    <div className="my-12">
      <h4 className="text-heading text-lg text-[var(--color-ink)] mb-4">
        Fine-tuning Architecture
      </h4>
      <div className="bg-[var(--color-white)] rounded-xl p-8 shadow-[var(--shadow-sm)]">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Base model */}
          <div className="text-center">
            <div className="w-24 h-24 rounded-2xl bg-[var(--color-paper)] flex items-center justify-center mb-3 mx-auto border-2 border-[var(--color-border)]">
              <span className="text-2xl">🤖</span>
            </div>
            <div className="font-medium text-[var(--color-ink)]">Qwen2.5-14B</div>
            <div className="text-xs text-[var(--color-ink-muted)]">Base Model</div>
          </div>

          {/* Arrow */}
          <div className="hidden lg:flex items-center">
            <div className="w-16 h-0.5 bg-[var(--color-border)]" />
            <svg width="12" height="12" viewBox="0 0 12 12" className="text-[var(--color-border)]">
              <path d="M0 6h12M7 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
          <div className="lg:hidden">
            <svg width="12" height="24" viewBox="0 0 12 24" className="text-[var(--color-border)]">
              <path d="M6 0v24M1 19l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          {/* Training data */}
          <div className="text-center">
            <div className="w-24 h-24 rounded-2xl flex items-center justify-center mb-3 mx-auto border-2 border-[var(--color-sage)]" style={{ background: "var(--color-sage-faint)" }}>
              <span className="text-2xl">📧</span>
            </div>
            <div className="font-medium text-[var(--color-ink)]">Gmail Dataset</div>
            <div className="text-xs text-[var(--color-ink-muted)]">47K agentic examples</div>
          </div>

          {/* Arrow */}
          <div className="hidden lg:flex items-center">
            <div className="w-16 h-0.5 bg-[var(--color-border)]" />
            <svg width="12" height="12" viewBox="0 0 12 12" className="text-[var(--color-border)]">
              <path d="M0 6h12M7 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
          <div className="lg:hidden">
            <svg width="12" height="24" viewBox="0 0 12 24" className="text-[var(--color-border)]">
              <path d="M6 0v24M1 19l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          {/* LoRA */}
          <div className="text-center">
            <div className="w-24 h-24 rounded-2xl flex items-center justify-center mb-3 mx-auto border-2 border-[var(--color-accent)]" style={{ background: "var(--color-accent-faint)" }}>
              <span className="text-2xl">⚡</span>
            </div>
            <div className="font-medium text-[var(--color-ink)]">LoRA + QLoRA</div>
            <div className="text-xs text-[var(--color-ink-muted)]">Efficient fine-tuning</div>
          </div>

          {/* Arrow */}
          <div className="hidden lg:flex items-center">
            <div className="w-16 h-0.5 bg-[var(--color-border)]" />
            <svg width="12" height="12" viewBox="0 0 12 12" className="text-[var(--color-border)]">
              <path d="M0 6h12M7 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
          <div className="lg:hidden">
            <svg width="12" height="24" viewBox="0 0 12 24" className="text-[var(--color-border)]">
              <path d="M6 0v24M1 19l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          {/* Result */}
          <div className="text-center">
            <div className="w-24 h-24 rounded-2xl flex items-center justify-center mb-3 mx-auto relative" style={{ background: "var(--gradient-primary)" }}>
              <span className="text-2xl">🏆</span>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-[var(--color-accent)] rounded-full flex items-center justify-center">
                <span className="text-xs text-white">✓</span>
              </div>
            </div>
            <div className="font-medium text-[var(--color-ink)]">Gmail Agent</div>
            <div className="text-xs text-[var(--color-ink-muted)]">91.8% accuracy</div>
          </div>
        </div>

        {/* Training specs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-[var(--color-border)]">
          <div className="text-center p-3 rounded-lg bg-[var(--color-paper)]">
            <div className="text-lg font-bold text-[var(--color-ink)]">4x A100</div>
            <div className="text-xs text-[var(--color-ink-muted)]">GPU Setup</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-[var(--color-paper)]">
            <div className="text-lg font-bold text-[var(--color-ink)]">18 hours</div>
            <div className="text-xs text-[var(--color-ink-muted)]">Training Time</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-[var(--color-paper)]">
            <div className="text-lg font-bold text-[var(--color-ink)]">$847</div>
            <div className="text-xs text-[var(--color-ink-muted)]">Total Cost</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-[var(--color-paper)]">
            <div className="text-lg font-bold text-[var(--color-ink)]">r=64</div>
            <div className="text-xs text-[var(--color-ink-muted)]">LoRA Rank</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ResultsSummaryCard() {
  return (
    <div className="my-12 p-8 rounded-2xl relative overflow-hidden" style={{ background: "var(--gradient-primary)" }}>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <h4 className="text-2xl font-serif text-white mb-6">Key Takeaways</h4>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur rounded-xl p-5">
            <div className="text-4xl font-bold text-white mb-2">91.8%</div>
            <div className="text-white/80 text-sm">Final accuracy on Gmail agentic tasks, surpassing both GPT-4 and Claude Sonnet</div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-xl p-5">
            <div className="text-4xl font-bold text-white mb-2">250x</div>
            <div className="text-white/80 text-sm">Cost reduction compared to GPT-4 API calls at production scale</div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-xl p-5">
            <div className="text-4xl font-bold text-white mb-2">8.2x</div>
            <div className="text-white/80 text-sm">Faster inference latency enabling real-time email processing</div>
          </div>
        </div>
      </div>
    </div>
  );
}
