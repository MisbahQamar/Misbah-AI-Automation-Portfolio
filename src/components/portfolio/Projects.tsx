import { CheckCircle2 } from "lucide-react";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" className="py-28 bg-[color:var(--color-brand-surface-muted)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <span className="brand-badge">Projects</span>
          <h2 className="section-heading text-3xl md:text-5xl mt-5 leading-[1.1]">
            AI systems shipped, in production.
          </h2>
          <p className="mt-4 text-[color:var(--color-brand-text-secondary)]">
            A selection of automations, voice agents, and intelligent workflows built for real operations.
          </p>
        </div>

        {/* Bento grid */}
        <div className="mt-14 grid md:grid-cols-6 gap-4">
          {projects.map((p, i) => {
            const span =
              i === 0 ? "md:col-span-4" :
              i === 1 ? "md:col-span-2" :
              i === 2 ? "md:col-span-2" :
              i === 3 ? "md:col-span-2" :
              i === 4 ? "md:col-span-2" :
              "md:col-span-6";
            return (
              <article key={p.title} className={`brand-card p-6 md:p-7 flex flex-col ${span}`}>
                <ProjectMockup index={i} label={p.mockupLabel} />
                <div className="mt-5 flex items-center gap-2">
                  <span className="tangerine-badge">{p.category}</span>
                </div>
                <h3 className="section-heading text-xl md:text-2xl mt-3">{p.title}</h3>
                <p className="text-sm text-[color:var(--color-brand-text-secondary)] mt-2 leading-relaxed">
                  {p.description}
                </p>
                <ul className="mt-4 grid sm:grid-cols-2 gap-x-4 gap-y-1.5">
                  {p.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-[color:var(--color-brand-text-secondary)]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[color:var(--color-brand-primary)] mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.technologies.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-[color:var(--color-brand-sage-light)] border border-[color:var(--color-brand-border)] text-[color:var(--color-brand-dark)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectMockup({ index, label }: { index: number; label: string }) {
  const variants = [
    "from-[#344E41] to-[#3A5A40]",
    "from-[#3A5A40] to-[#A3B18A]",
    "from-[#DAD7CD] to-[#A3B18A]",
    "from-[#22332a] to-[#344E41]",
    "from-[#3A5A40] to-[#22332a]",
    "from-[#344E41] to-[#F28500]",
  ];
  const cls = variants[index % variants.length];
  return (
    <div className={`aspect-[16/9] rounded-2xl bg-gradient-to-br ${cls} relative overflow-hidden`}>
      <div className="absolute inset-3 rounded-xl bg-white/10 border border-white/25 backdrop-blur-sm p-3 flex flex-col">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-white/60" />
          <span className="w-2 h-2 rounded-full bg-white/60" />
          <span className="w-2 h-2 rounded-full bg-white/60" />
        </div>
        <div className="mt-auto">
          <div className="h-1.5 w-1/2 rounded-full bg-white/50" />
          <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-white/30" />
        </div>
      </div>
      <div className="absolute bottom-2 right-3 text-[10px] uppercase tracking-widest text-white/80">
        {label}
      </div>
    </div>
  );
}
