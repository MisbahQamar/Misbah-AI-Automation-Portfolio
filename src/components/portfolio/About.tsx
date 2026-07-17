import { Brain, Layers, Building2, Target } from "lucide-react";
import { personalInfo } from "@/data/personalInfo";

const cards = [
  { icon: Brain, title: "AI Expertise", desc: "OpenAI, Claude, Gemini, LangChain, prompt engineering, RAG." },
  { icon: Layers, title: "Technologies", desc: "n8n, VAPI, Retell AI, Supabase, Pinecone, React, Node.js." },
  { icon: Building2, title: "Industries", desc: "Education, hospitality, clinics, agencies, small businesses." },
  { icon: Target, title: "Professional Focus", desc: "Practical automation with measurable operational impact." },
];

export function About() {
  return (
    <section id="about" className="py-28 mesh-bg relative">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <span className="brand-badge">About</span>
          <h2 className="section-heading text-3xl md:text-5xl mt-5 leading-[1.1]">
            AI systems that solve <span className="text-[color:var(--color-brand-tangerine)]">real</span> operational problems.
          </h2>
          <div className="mt-6 space-y-4 text-[color:var(--color-brand-text-secondary)] leading-relaxed">
            {personalInfo.aboutParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {cards.map((c) => (
            <div key={c.title} className="brand-card p-6">
              <span className="w-11 h-11 rounded-2xl grid place-items-center bg-[color:var(--color-brand-dark)] text-white mb-4">
                <c.icon className="w-5 h-5" />
              </span>
              <div className="font-semibold text-[color:var(--color-brand-text)]">{c.title}</div>
              <p className="text-sm text-[color:var(--color-brand-text-muted)] mt-2 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
