import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { contactInfo } from "@/data/contactInfo";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 900);
  };

  return (
    <section id="contact" className="py-28 mesh-bg">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-start">
        <div>
          <span className="brand-badge">Contact</span>
          <h2 className="section-heading text-3xl md:text-5xl mt-5 leading-[1.05]">
            Let's build an AI system that <span className="text-[color:var(--color-brand-tangerine)]">actually</span> works.
          </h2>
          <p className="mt-4 text-[color:var(--color-brand-text-secondary)] max-w-lg">
            Voice agents, n8n pipelines, document automation, or a full AI operations stack — happy to scope what fits best.
          </p>

          <div className="mt-8 space-y-3">
            {contactInfo.email && (
              <ContactRow icon={Mail} label="Email" value={contactInfo.email} href={`mailto:${contactInfo.email}`} />
            )}
            {contactInfo.phone && (
              <ContactRow icon={Phone} label="Phone" value={contactInfo.phone} href={`tel:${contactInfo.phone.replace(/\s/g, "")}`} />
            )}
            <ContactRow icon={MapPin} label="Location" value={contactInfo.location} />
          </div>
        </div>

        <form onSubmit={onSubmit} className="brand-card p-6 md:p-8 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Name" name="name" placeholder="Your name" />
            <Field label="Email" name="email" type="email" placeholder="you@company.com" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Company" name="company" placeholder="Company (optional)" required={false} />
            <Field label="Project Type" name="project" placeholder="Voice agent, n8n, RAG…" />
          </div>
          <div>
            <label className="text-xs font-medium text-[color:var(--color-brand-text)]">Message</label>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Tell me about the problem you'd like to automate."
              className="mt-1.5 w-full rounded-2xl border border-[color:var(--color-brand-border)] bg-white px-4 py-3 text-sm outline-none focus:border-[color:var(--color-brand-soft)] focus:ring-2 focus:ring-[color:var(--color-brand-soft)]/30 transition"
            />
          </div>
          <button
            type="submit"
            disabled={loading || sent}
            className="btn-tangerine w-full disabled:opacity-70"
          >
            {sent ? (
              <>
                <CheckCircle2 className="w-4 h-4" /> Message sent
              </>
            ) : loading ? (
              "Sending…"
            ) : (
              <>
                Send Message <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const Comp = href ? "a" : "div";
  return (
    <Comp
      {...(href ? { href } : {})}
      className="brand-card p-4 flex items-center gap-3 no-underline"
    >
      <span className="w-10 h-10 rounded-xl grid place-items-center bg-[color:var(--color-brand-sage-light)] text-[color:var(--color-brand-dark)]">
        <Icon className="w-4 h-4" />
      </span>
      <div>
        <div className="text-[11px] text-[color:var(--color-brand-text-muted)] uppercase tracking-wide">{label}</div>
        <div className="text-sm font-medium text-[color:var(--color-brand-text)]">{value}</div>
      </div>
    </Comp>
  );
}

function Field({
  label,
  name,
  placeholder,
  type = "text",
  required = true,
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-medium text-[color:var(--color-brand-text)]">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-2xl border border-[color:var(--color-brand-border)] bg-white px-4 py-3 text-sm outline-none focus:border-[color:var(--color-brand-soft)] focus:ring-2 focus:ring-[color:var(--color-brand-soft)]/30 transition"
      />
    </div>
  );
}
