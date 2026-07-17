import { ArrowRight, Sparkles, Workflow, Phone, GitBranch, Plug } from "lucide-react";
import { personalInfo, capabilityCards } from "@/data/personalInfo";

const icons = [Workflow, Phone, GitBranch, Plug];

export function Hero() {
  return (
    <section id="top" className="hero-gradient relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
      {/* floating orbs */}
      <div className="pointer-events-none absolute -top-20 -left-20 w-80 h-80 rounded-full bg-[color:var(--color-brand-soft)]/20 blur-3xl float-slow" />
      <div className="pointer-events-none absolute top-40 -right-24 w-96 h-96 rounded-full bg-[color:var(--color-brand-tangerine)]/10 blur-3xl float-slow" style={{ animationDelay: "2s" }} />

      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative">
        <div className="fade-up">
          <span className="tangerine-badge">
            <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--color-brand-tangerine)]" />
            {personalInfo.heroBadge}
          </span>
          <h1 className="mt-6 text-4xl md:text-6xl lg:text-[4.2rem] font-semibold leading-[1.05]">
            {personalInfo.heroHeading}
          </h1>
          <p className="mt-6 text-lg text-[color:var(--color-brand-text-secondary)] max-w-xl leading-relaxed">
            {personalInfo.heroDescription}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary btn-primary-hover">
              View My Projects <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#contact" className="btn-secondary">
              Book a Consultation
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3">
            {capabilityCards.map((c, i) => {
              const Icon = icons[i] ?? Sparkles;
              return (
                <div key={c.title} className="brand-card p-4">
                  <div className="w-9 h-9 rounded-xl grid place-items-center bg-[color:var(--color-brand-surface-muted)] text-[color:var(--color-brand-primary)] mb-3">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="font-semibold text-sm text-[color:var(--color-brand-text)]">{c.title}</div>
                  <p className="text-xs text-[color:var(--color-brand-text-muted)] mt-1 leading-relaxed">{c.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        <HeroDashboard />
      </div>
    </section>
  );
}

function HeroDashboard() {
  return (
    <div className="relative fade-up" style={{ animationDelay: "0.15s" }}>
      <div className="glass-card p-5 relative">
        {/* window chrome */}
        <div className="flex items-center gap-1.5 pb-3 border-b border-[color:var(--color-brand-border)]">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
          <span className="ml-3 text-[11px] text-[color:var(--color-brand-text-muted)]">n8n • voice-agent-workflow</span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { label: "Trigger", sub: "VAPI Call" },
            { label: "AI Agent", sub: "OpenAI GPT-4" },
            { label: "Action", sub: "Calendar" },
          ].map((n) => (
            <div key={n.label} className="rounded-xl border border-[color:var(--color-brand-border)] bg-white p-3">
              <div className="w-6 h-6 rounded-md bg-[color:var(--color-brand-dark)] mb-2" />
              <div className="text-[11px] font-semibold text-[color:var(--color-brand-text)]">{n.label}</div>
              <div className="text-[10px] text-[color:var(--color-brand-text-muted)]">{n.sub}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl bg-[color:var(--color-brand-deep)] p-4 font-mono text-[11px] text-[color:var(--color-brand-sage-light)] overflow-hidden">
          <div><span className="text-[color:var(--color-brand-tangerine-soft)]">POST</span> /webhook/appointments</div>
          <div className="opacity-70">{"{"}</div>
          <div className="opacity-70 pl-3">"intent": "book",</div>
          <div className="opacity-70 pl-3">"slot": "2026-07-20T15:00",</div>
          <div className="opacity-70 pl-3">"status": <span className="text-[color:var(--color-brand-tangerine-soft)]">"confirmed"</span></div>
          <div className="opacity-70">{"}"}</div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[color:var(--color-brand-border)] p-3">
            <div className="text-[10px] text-[color:var(--color-brand-text-muted)]">Executions today</div>
            <div className="text-xl font-semibold text-[color:var(--color-brand-text)] font-[family-name:var(--font-display)]">128</div>
            <div className="mt-2 h-1.5 rounded-full bg-[color:var(--color-brand-sage-light)] overflow-hidden">
              <div className="h-full w-3/4 bg-[color:var(--color-brand-primary)]" />
            </div>
          </div>
          <div className="rounded-xl border border-[color:var(--color-brand-border)] p-3">
            <div className="text-[10px] text-[color:var(--color-brand-text-muted)]">Success rate</div>
            <div className="text-xl font-semibold text-[color:var(--color-brand-text)] font-[family-name:var(--font-display)]">98.4%</div>
            <div className="mt-2 h-1.5 rounded-full bg-[color:var(--color-brand-sage-light)] overflow-hidden">
              <div className="h-full w-[98%] bg-[color:var(--color-brand-tangerine)]" />
            </div>
          </div>
        </div>
      </div>

      {/* floating side card */}
      <div className="absolute -bottom-6 -left-6 hidden md:block glass-card p-3 float-slow" style={{ animationDelay: "1s" }}>
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg grid place-items-center bg-[color:var(--color-brand-tangerine)]/15 text-[color:var(--color-brand-tangerine)]">
            <Phone className="w-4 h-4" />
          </span>
          <div>
            <div className="text-[11px] font-semibold text-[color:var(--color-brand-text)]">Voice call live</div>
            <div className="text-[10px] text-[color:var(--color-brand-text-muted)]">VAPI • 00:42</div>
          </div>
        </div>
      </div>
    </div>
  );
}
