import { ArrowUp, Sparkles } from "lucide-react";
import { navigation } from "@/data/navigation";
import { personalInfo } from "@/data/personalInfo";
import { contactInfo } from "@/data/contactInfo";

export function Footer() {
  return (
    <footer className="bg-[color:var(--color-brand-deep)] text-[color:var(--color-brand-sage-light)] relative">
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2 text-white font-semibold">
            <span className="w-8 h-8 rounded-full grid place-items-center bg-white/10">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="font-[family-name:var(--font-display)] text-lg">{personalInfo.name}</span>
          </div>
          <p className="text-sm mt-4 opacity-80 max-w-xs leading-relaxed">
            {personalInfo.professionalTitle}. Building intelligent automation systems for businesses that value clarity and impact.
          </p>
        </div>
        <div>
          <div className="text-white text-sm font-semibold mb-4">Quick Links</div>
          <ul className="space-y-2 text-sm opacity-80">
            {navigation.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-[color:var(--color-brand-tangerine-soft)] transition-colors">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-white text-sm font-semibold mb-4">Contact</div>
          <ul className="space-y-2 text-sm opacity-80">
            {contactInfo.email && <li><a href={`mailto:${contactInfo.email}`} className="hover:text-[color:var(--color-brand-tangerine-soft)]">{contactInfo.email}</a></li>}
            {contactInfo.phone && <li>{contactInfo.phone}</li>}
            <li>{contactInfo.location}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-3 text-xs opacity-70">
          <div>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</div>
          <a href="#top" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 hover:bg-white/10 transition">
            Back to top <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
