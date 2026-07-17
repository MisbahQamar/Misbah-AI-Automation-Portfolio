import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { TechBanner } from "@/components/portfolio/TechBanner";
import { About } from "@/components/portfolio/About";
import { Services } from "@/components/portfolio/Services";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";
import { Certifications } from "@/components/portfolio/Certifications";
import { Testimonials } from "@/components/portfolio/Testimonials";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { siteSettings } from "@/data/siteSettings";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: siteSettings.siteTitle },
      { name: "description", content: siteSettings.siteDescription },
    ],
  }),
});

function Home() {
  return (
    <div className="min-h-screen bg-[color:var(--color-brand-background)]">
      <Navbar />
      <main>
        <Hero />
        <TechBanner />
        <About />
        <Services />
        <Projects />
        <Skills />
        <Certifications />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
