import { Award, ShieldCheck } from "lucide-react";
import { certifications } from "@/data/certifications";

export function Certifications() {
  return (
    <section id="certifications" className="py-28 bg-[color:var(--color-brand-surface-muted)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <span className="brand-badge">Certifications</span>
          <h2 className="section-heading text-3xl md:text-5xl mt-5 leading-[1.1]">
            Verified credentials.
          </h2>
        </div>

        {certifications.length === 0 ? (
          <div className="mt-12 brand-card p-12 text-center max-w-2xl mx-auto">
            <span className="w-14 h-14 rounded-2xl grid place-items-center bg-[color:var(--color-brand-tangerine)]/10 text-[color:var(--color-brand-tangerine)] mx-auto">
              <Award className="w-6 h-6" />
            </span>
            <p className="mt-5 text-[color:var(--color-brand-text-secondary)]">
              Professional certifications will be added soon.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((c) => (
              <div key={c.title} className="brand-card p-6">
                <div className="flex items-start justify-between">
                  <div className="w-11 h-11 rounded-2xl grid place-items-center bg-[color:var(--color-brand-sage-light)] text-[color:var(--color-brand-dark)]">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="tangerine-badge text-[10px]">
                    <ShieldCheck className="w-3 h-3" /> Verified
                  </span>
                </div>
                <div className="mt-4 font-semibold text-[color:var(--color-brand-text)]">{c.title}</div>
                <div className="text-sm text-[color:var(--color-brand-primary)]">{c.organization}</div>
                <div className="text-xs text-[color:var(--color-brand-text-muted)] mt-1">{c.date}</div>
                {c.credentialId && (
                  <div className="text-[11px] text-[color:var(--color-brand-text-muted)] mt-2">
                    ID: {c.credentialId}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
