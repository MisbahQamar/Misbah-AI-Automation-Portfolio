import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section id="testimonials" className="py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <span className="brand-badge">Testimonials</span>
          <h2 className="section-heading text-3xl md:text-5xl mt-5 leading-[1.1]">
            Professional feedback.
          </h2>
        </div>

        {testimonials.length === 0 ? (
          <div className="mt-12 brand-card p-12 text-center max-w-2xl mx-auto">
            <span className="w-14 h-14 rounded-2xl grid place-items-center bg-[color:var(--color-brand-sage-light)] text-[color:var(--color-brand-dark)] mx-auto">
              <Quote className="w-6 h-6" />
            </span>
            <p className="mt-5 text-[color:var(--color-brand-text-secondary)]">
              Client testimonials and professional recommendations will appear here as projects are completed.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid md:grid-cols-3 gap-4">
            {testimonials.map((t) => (
              <div key={t.name} className="brand-card p-6">
                <Quote className="w-5 h-5 text-[color:var(--color-brand-tangerine)]" />
                <p className="mt-3 text-sm text-[color:var(--color-brand-text-secondary)] leading-relaxed">"{t.quote}"</p>
                <div className="mt-4">
                  <div className="font-semibold text-[color:var(--color-brand-text)]">{t.name}</div>
                  <div className="text-xs text-[color:var(--color-brand-text-muted)]">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
