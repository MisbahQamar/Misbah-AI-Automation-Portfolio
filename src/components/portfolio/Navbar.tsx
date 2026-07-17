import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { navigation } from "@/data/navigation";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 flex justify-center">
      <div
        className={`w-full max-w-5xl transition-all duration-300 rounded-full border ${
          scrolled ? "bg-white/70 border-white/60 shadow-[0_10px_40px_-20px_rgba(52,78,65,0.25)]" : "bg-white/40 border-white/50"
        }`}
        style={{ backdropFilter: "blur(20px) saturate(140%)" }}
      >
        <div className="px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-semibold text-[color:var(--color-brand-dark)]">
            <span className="w-8 h-8 rounded-full grid place-items-center bg-[color:var(--color-brand-dark)] text-white">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="font-[family-name:var(--font-display)] tracking-tight">Misbah Qamar</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-sm text-[color:var(--color-brand-text-secondary)]">
            {navigation.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-[color:var(--color-brand-tangerine)] transition-colors">
                {n.label}
              </a>
            ))}
          </nav>

          <a href="#contact" className="btn-primary btn-primary-hover hidden sm:inline-flex text-xs px-4 py-2">
            Let's Build AI Systems
          </a>

          <button
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden w-9 h-9 grid place-items-center rounded-full border border-[color:var(--color-brand-border)] bg-white"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden px-4 pb-4">
            <div className="glass-card p-4 flex flex-col gap-1">
              {navigation.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 rounded-lg hover:bg-[color:var(--color-brand-surface-muted)] text-sm text-[color:var(--color-brand-text)]"
                >
                  {n.label}
                </a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="btn-primary btn-primary-hover text-xs mt-2">
                Let's Build AI Systems
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
