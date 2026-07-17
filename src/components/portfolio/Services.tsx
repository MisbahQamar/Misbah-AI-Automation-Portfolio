import {
  Workflow, Phone, GitBranch, Puzzle, Sparkles, Code, Plug, Bot,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/data/services";

const iconMap: Record<string, LucideIcon> = {
  Workflow, Phone, GitBranch, Puzzle, Sparkles, Code, Plug, Bot,
};

export function Services() {
  return (
    <section id="services" className="py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <span className="brand-badge">Services</span>
          <h2 className="section-heading text-3xl md:text-5xl mt-5 leading-[1.1]">
            End-to-end AI & automation, built with intention.
          </h2>
          <p className="mt-4 text-[color:var(--color-brand-text-secondary)]">
            From voice agents and n8n pipelines to full business automations — every service is scoped around real, measurable outcomes.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((s) => {
            const Icon = iconMap[s.icon] ?? Sparkles;
            return (
              <div key={s.title} className="brand-card p-6 group">
                <span className="w-11 h-11 rounded-2xl grid place-items-center bg-[color:var(--color-brand-surface-muted)] text-[color:var(--color-brand-dark)] mb-4 group-hover:bg-[color:var(--color-brand-tangerine)]/10 group-hover:text-[color:var(--color-brand-tangerine)] transition-colors">
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="font-semibold text-[color:var(--color-brand-text)]">{s.title}</h3>
                <p className="text-sm text-[color:var(--color-brand-text-muted)] mt-2 leading-relaxed">
                  {s.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
