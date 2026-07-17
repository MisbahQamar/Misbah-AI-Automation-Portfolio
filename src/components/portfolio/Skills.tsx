import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <span className="brand-badge">Skills</span>
          <h2 className="section-heading text-3xl md:text-5xl mt-5 leading-[1.1]">
            The stack behind every system.
          </h2>
        </div>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((g) => (
            <div key={g.group} className="brand-card p-6">
              <h3 className="font-semibold text-[color:var(--color-brand-text)]">{g.group}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span key={s} className="skill-pill">
                    <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--color-brand-tangerine)]" />
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
