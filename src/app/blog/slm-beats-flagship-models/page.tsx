import Link from "next/link";
import { getBlogPost } from "@/lib/blog";
import { BrushStroke, InkDots, Enso } from "@/components/AbstractElements";
import {
  TrainingProgressChart,
  TaskPerformanceChart,
  CostComparisonChart,
  ModelArchitectureVisual,
  ResultsSummaryCard,
} from "@/components/SLMCharts";

export const metadata = {
  title: "How We Trained a 14B Model to Beat GPT-4 on Gmail Agentic Tasks | Sekhar Banarjee",
  description:
    "Small Language Models aren't just cheaper—they can be better. We fine-tuned Qwen2.5-14B to outperform GPT-4 and Claude Sonnet on domain-specific agentic tasks.",
};

export default function SLMBlogPost() {
  const post = getBlogPost("slm-beats-flagship-models")!;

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
              background: "radial-gradient(circle, var(--color-accent-glow) 0%, transparent 70%)",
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
            {/* Intro */}
            <div className="prose-custom">
              <p>
                There&apos;s a common misconception in the AI industry: bigger models are always better.
                GPT-4, Claude, Gemini—the flagship models dominate benchmarks and capture headlines.
                But for <strong>production systems with specific use cases</strong>, this assumption
                can cost you 250x more than necessary.
              </p>

              <p>
                We recently completed a project that challenged this assumption head-on. Our client
                needed an AI agent to manage Gmail operations—classifying emails, extracting intents,
                detecting required actions, and drafting responses. The initial approach used GPT-4,
                which worked well but came with two problems: <strong>$30 per 1,000 requests</strong> and
                <strong>2.8 second average latency</strong>.
              </p>

              <p>
                The question we asked: <em>Could we fine-tune a smaller, open-source model to match
                or exceed GPT-4&apos;s performance on this specific task?</em>
              </p>

              <p>The answer surprised even us.</p>
            </div>

            {/* Results Summary Card */}
            <ResultsSummaryCard />

            {/* The Hypothesis */}
            <div className="prose-custom">
              <h2>The SLM Hypothesis</h2>

              <p>
                Small Language Models (SLMs) in the 7B-14B parameter range have a secret advantage:
                they&apos;re <strong>trainable</strong>. While you can&apos;t fine-tune GPT-4 on your proprietary
                data, you can take a capable base model like Qwen2.5-14B and specialize it for your exact use case.
              </p>

              <p>
                The hypothesis was simple:
              </p>

              <ul>
                <li>Flagship models are generalists—they&apos;re optimized to be good at everything</li>
                <li>For narrow, well-defined tasks, a specialist model should outperform a generalist</li>
                <li>Fine-tuning transfers domain knowledge that prompting alone can&apos;t achieve</li>
                <li>The cost and latency benefits make this worthwhile even if performance is merely equivalent</li>
              </ul>

              <h2>Building the Gmail Agent Dataset</h2>

              <p>
                The most critical part of any fine-tuning project is the dataset. We built a
                comprehensive dataset of <strong>47,000 Gmail agentic task examples</strong> covering:
              </p>

              <ul>
                <li><strong>Email Classification</strong> - Categorizing emails by type, urgency, and sender importance</li>
                <li><strong>Intent Extraction</strong> - Understanding what the sender wants (meeting request, question, FYI, etc.)</li>
                <li><strong>Action Detection</strong> - Identifying required follow-ups (reply needed, calendar invite, forward, etc.)</li>
                <li><strong>Priority Scoring</strong> - Ranking emails by importance and time-sensitivity</li>
                <li><strong>Thread Summarization</strong> - Condensing long email threads into actionable summaries</li>
                <li><strong>Draft Generation</strong> - Creating contextually appropriate response drafts</li>
              </ul>

              <p>
                Each example included the email content, conversation context, user preferences,
                and the correct agentic response. We used a combination of synthetic generation
                (validated by humans) and real anonymized email data.
              </p>
            </div>

            {/* Architecture Visual */}
            <ModelArchitectureVisual />

            <div className="prose-custom">
              <h2>The Training Process</h2>

              <p>
                We chose <strong>Qwen2.5-14B</strong> as our base model for several reasons:
              </p>

              <ul>
                <li>Strong baseline performance on reasoning and instruction-following</li>
                <li>Apache 2.0 license allowing commercial use</li>
                <li>Excellent performance-to-parameter ratio in the 14B class</li>
                <li>Good tokenizer efficiency for English text (important for email processing)</li>
              </ul>

              <p>
                For efficient fine-tuning, we used <strong>LoRA (Low-Rank Adaptation)</strong> with
                QLoRA quantization. This allowed us to train on 4x A100 80GB GPUs instead of requiring
                a massive cluster. Key hyperparameters:
              </p>

              <ul>
                <li>LoRA rank: 64</li>
                <li>LoRA alpha: 128</li>
                <li>Learning rate: 2e-4 with cosine schedule</li>
                <li>Batch size: 32 (with gradient accumulation)</li>
                <li>Training epochs: 6</li>
                <li>Total training time: 18 hours</li>
              </ul>

              <h2>The Results: Surpassing Flagship Models</h2>

              <p>
                What happened next surprised us. By epoch 4, our fine-tuned Qwen-14B had already
                matched GPT-4&apos;s performance. By epoch 6, it had surpassed both GPT-4 and Claude Sonnet
                on overall accuracy.
              </p>
            </div>

            {/* Training Progress Chart */}
            <TrainingProgressChart />

            <div className="prose-custom">
              <p>
                But the aggregate numbers don&apos;t tell the full story. Let&apos;s break down performance
                by task type to understand where the fine-tuned model excels:
              </p>
            </div>

            {/* Task Performance Chart */}
            <TaskPerformanceChart />

            <div className="prose-custom">
              <h3>Where Fine-tuning Wins Big</h3>

              <p>
                The most dramatic improvements came in <strong>Action Detection</strong> (+11.6% vs GPT-4)
                and <strong>Priority Scoring</strong> (+6.9% vs GPT-4). These tasks require understanding
                nuanced patterns specific to email workflows—exactly the kind of domain knowledge that
                fine-tuning excels at transferring.
              </p>

              <p>
                Interestingly, GPT-4 still slightly outperformed on <strong>Draft Generation</strong>
                and <strong>Thread Summarization</strong>—tasks that benefit more from general language
                capabilities than domain-specific patterns.
              </p>

              <h2>The Business Case: Cost and Latency</h2>

              <p>
                Performance improvements are exciting, but the business case is where SLMs truly shine:
              </p>
            </div>

            {/* Cost Comparison Chart */}
            <CostComparisonChart />

            {/* Cost Savings Callout */}
            <div className="my-12 p-8 bg-[var(--color-ink)] rounded-2xl">
              <p className="text-[var(--color-ink-faint)] text-sm uppercase tracking-wider mb-4">
                Real-World Impact
              </p>
              <h3 className="text-heading text-2xl text-[var(--color-paper)] mb-6">
                For a company processing 1 million emails/month:
              </h3>

              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <div className="bg-white/5 rounded-xl p-5 border border-white/10">
                  <div className="text-[#10a37f] text-sm font-medium mb-2">GPT-4</div>
                  <div className="text-3xl font-bold text-[var(--color-paper)]">$30,000</div>
                  <div className="text-[var(--color-ink-faint)] text-sm">/month</div>
                </div>
                <div className="bg-white/5 rounded-xl p-5 border border-white/10">
                  <div className="text-[#d97706] text-sm font-medium mb-2">Claude Sonnet</div>
                  <div className="text-3xl font-bold text-[var(--color-paper)]">$15,000</div>
                  <div className="text-[var(--color-ink-faint)] text-sm">/month</div>
                </div>
                <div className="rounded-xl p-5 border-2 border-[var(--color-accent)]" style={{ background: "var(--color-accent-faint)" }}>
                  <div className="text-[var(--color-accent)] text-sm font-medium mb-2">Qwen-14B (Ours)</div>
                  <div className="text-3xl font-bold text-[var(--color-paper)]">$120</div>
                  <div className="text-[var(--color-ink-faint)] text-sm">/month</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 items-center justify-center pt-6 border-t border-white/10">
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold gradient-text">$358,800</div>
                  <div className="text-[var(--color-ink-faint)] text-sm mt-1">Annual Savings</div>
                </div>
                <div className="hidden sm:block w-px h-16 bg-white/20" />
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-[var(--color-accent)]">&lt;1 day</div>
                  <div className="text-[var(--color-ink-faint)] text-sm mt-1">Training ROI Payback</div>
                </div>
              </div>
            </div>

            {/* Lessons Learned Section */}
            <div className="prose-custom">
              <h2>Lessons Learned</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6 my-8">
              <div className="card-elevated p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ background: "var(--gradient-primary)" }}>
                    1
                  </div>
                  <div>
                    <h4 className="text-heading text-lg text-[var(--color-ink)] mb-2">
                      Dataset Quality &gt; Model Size
                    </h4>
                    <p className="text-body text-sm">
                      Our 47K high-quality examples were more valuable than the trillions of tokens
                      used to train GPT-4. For domain-specific tasks, <strong>curated data beats raw scale</strong>.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card-elevated p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ background: "var(--gradient-primary)" }}>
                    2
                  </div>
                  <div>
                    <h4 className="text-heading text-lg text-[var(--color-ink)] mb-2">
                      Task Decomposition Matters
                    </h4>
                    <p className="text-body text-sm">
                      Breaking &quot;email management&quot; into <strong>six distinct sub-tasks</strong> allowed
                      us to optimize for each individually. The fine-tuned model learned the relationships between tasks.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card-elevated p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ background: "var(--gradient-primary)" }}>
                    3
                  </div>
                  <div>
                    <h4 className="text-heading text-lg text-[var(--color-ink)] mb-2">
                      Evaluation is Everything
                    </h4>
                    <p className="text-body text-sm">
                      We built a comprehensive evaluation suite <strong>before training began</strong>.
                      Without rigorous benchmarking, we wouldn&apos;t have caught the nuanced performance differences.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card-elevated p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ background: "var(--gradient-primary)" }}>
                    4
                  </div>
                  <div>
                    <h4 className="text-heading text-lg text-[var(--color-ink)] mb-2">
                      Production Constraints Drive Architecture
                    </h4>
                    <p className="text-body text-sm">
                      The <strong>8.2x latency improvement</strong> wasn&apos;t just nice-to-have—it enabled
                      real-time email processing that would have been impractical with API-based models.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* When to Use Section */}
            <div className="prose-custom">
              <h2>When to Consider SLM Fine-tuning</h2>
              <p>This approach isn&apos;t right for every use case. Here&apos;s a decision framework:</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 my-8">
              {/* Use SLM */}
              <div className="rounded-2xl border-2 border-[var(--color-sage)] overflow-hidden">
                <div className="p-4 bg-[var(--color-sage)]">
                  <div className="flex items-center gap-2 text-white font-medium">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Fine-tune an SLM when...
                  </div>
                </div>
                <div className="p-6 bg-[var(--color-sage-faint)]">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-sm">
                      <span className="text-[var(--color-sage)] mt-0.5">✓</span>
                      <span><strong>Well-defined, narrow task</strong> (not general-purpose chat)</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <span className="text-[var(--color-sage)] mt-0.5">✓</span>
                      <span><strong>High-quality training data</strong> available (10K+ examples)</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <span className="text-[var(--color-sage)] mt-0.5">✓</span>
                      <span><strong>Cost and latency</strong> are significant concerns at scale</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <span className="text-[var(--color-sage)] mt-0.5">✓</span>
                      <span><strong>Data privacy</strong> requirements prevent external APIs</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <span className="text-[var(--color-sage)] mt-0.5">✓</span>
                      <span><strong>Domain-specific patterns</strong> that general models miss</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Use Flagship */}
              <div className="rounded-2xl border-2 border-[var(--color-ink-muted)] overflow-hidden">
                <div className="p-4 bg-[var(--color-ink-muted)]">
                  <div className="flex items-center gap-2 text-white font-medium">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    Stick with flagship APIs when...
                  </div>
                </div>
                <div className="p-6 bg-[var(--color-paper-warm)]">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-sm">
                      <span className="text-[var(--color-ink-muted)] mt-0.5">→</span>
                      <span><strong>General-purpose capabilities</strong> needed across many tasks</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <span className="text-[var(--color-ink-muted)] mt-0.5">→</span>
                      <span><strong>Low volume</strong> where API costs are acceptable</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <span className="text-[var(--color-ink-muted)] mt-0.5">→</span>
                      <span><strong>No ML infrastructure</strong> for training and hosting</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <span className="text-[var(--color-ink-muted)] mt-0.5">→</span>
                      <span><strong>Cutting-edge reasoning</strong> only largest models provide</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Competitive Advantage Section */}
            <div className="my-12 p-8 rounded-2xl relative overflow-hidden" style={{ background: "var(--gradient-primary)" }}>
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
              </div>
              <div className="relative z-10">
                <h3 className="text-2xl font-serif text-white mb-4">The Competitive Advantage</h3>
                <p className="text-white/90 mb-6 leading-relaxed">
                  Companies that master SLM fine-tuning gain a structural advantage: they can deploy
                  AI capabilities that are <strong>better, faster, and cheaper</strong> than competitors
                  relying solely on API providers.
                </p>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="bg-white/10 backdrop-blur rounded-lg p-4 text-center">
                    <div className="text-2xl mb-1">🏗️</div>
                    <div className="text-white/90 text-sm">Each model becomes a <strong>proprietary asset</strong></div>
                  </div>
                  <div className="bg-white/10 backdrop-blur rounded-lg p-4 text-center">
                    <div className="text-2xl mb-1">🏰</div>
                    <div className="text-white/90 text-sm">Training data becomes a <strong>competitive moat</strong></div>
                  </div>
                  <div className="bg-white/10 backdrop-blur rounded-lg p-4 text-center">
                    <div className="text-2xl mb-1">📈</div>
                    <div className="text-white/90 text-sm">Advantage <strong>compounds over time</strong></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="prose-custom">
              <p className="text-lg font-medium text-[var(--color-ink)]">
                The era of &quot;just use GPT-4 for everything&quot; is ending. The future belongs to
                teams that know when to use flagship models and when to build specialized ones.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-16 p-8 bg-[var(--color-paper-warm)] rounded-2xl border border-[var(--color-border)]">
              <h3 className="text-heading text-xl text-[var(--color-ink)] mb-4">
                Want to explore SLM fine-tuning for your use case?
              </h3>
              <p className="text-body mb-6">
                I help teams identify where small, specialized models can outperform expensive
                API calls—and build the training infrastructure to make it happen.
              </p>
              <Link href="/#contact" className="btn-primary inline-flex group">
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
      </article>

      {/* Author Card */}
      <section className="py-12 bg-[var(--color-white)]">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mx-auto">
            <div className="card-elevated p-8 lg:p-10">
              <div className="flex flex-col sm:flex-row items-start gap-6">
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
                    Currently leading Responsible AI at Mea (UK). I specialize in
                    fine-tuning and deploying domain-specific language models.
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
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -left-20 top-1/2 -translate-y-1/2 opacity-30">
            <Enso size={400} light animate={false} />
          </div>
          <div
            className="absolute right-[10%] top-1/2 -translate-y-1/2 w-80 h-80 rounded-full opacity-20 blur-3xl"
            style={{
              background: "radial-gradient(circle, var(--color-accent-glow) 0%, transparent 70%)",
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
