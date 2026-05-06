import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!headerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.5 }
      );
    });
    return () => ctx.revert();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 w-full z-[var(--z-header)] transition-all duration-500 ${
        scrolled
          ? "bg-dyai-bg/90 backdrop-blur-md border-b border-dyai-border"
          : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-6 lg:px-10 py-4 lg:py-5">
        <button
          onClick={() => scrollTo("hero")}
          className="font-mono text-xs tracking-widest uppercase text-dyai-text hover:text-dyai-accent transition-colors duration-200"
        >
          D.Y.A.I.
        </button>

        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollTo("projects")}
            className="font-mono text-[11px] tracking-widest uppercase text-dyai-muted hover:text-dyai-text transition-colors duration-200"
          >
            Projects
          </button>
          <button
            onClick={() => scrollTo("principles")}
            className="font-mono text-[11px] tracking-widest uppercase text-dyai-muted hover:text-dyai-text transition-colors duration-200"
          >
            Principles
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="font-mono text-[11px] tracking-widest uppercase text-dyai-muted hover:text-dyai-text transition-colors duration-200"
          >
            Contact
          </button>
        </nav>
      </div>
    </header>
  );
}
