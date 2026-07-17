import { techBanner } from "@/data/skills";

export function TechBanner() {
  const items = [...techBanner, ...techBanner];
  return (
    <section aria-label="Technologies" className="py-10 border-y border-[color:var(--color-brand-border)] bg-[color:var(--color-brand-surface-muted)] overflow-hidden">
      <div className="marquee-track">
        {items.map((t, i) => (
          <span
            key={i}
            className="text-[color:var(--color-brand-dark)] font-[family-name:var(--font-display)] font-semibold text-xl md:text-2xl tracking-tight whitespace-nowrap flex items-center gap-3 opacity-80"
          >
            {t}
            <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--color-brand-tangerine)]" />
          </span>
        ))}
      </div>
    </section>
  );
}
