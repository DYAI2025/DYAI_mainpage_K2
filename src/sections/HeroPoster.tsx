import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function HeroPoster() {
  const sectionRef = useRef<HTMLElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        brandRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.2 }
      )
        .fromTo(
          headlineRef.current,
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 1.4 },
          "-=0.8"
        )
        .fromTo(
          statementRef.current,
          { opacity: 0, x: 40 },
          { opacity: 1, x: 0, duration: 1 },
          "-=0.8"
        )
        .fromTo(
          bodyRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.5"
        )
        .fromTo(
          labelRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          "-=0.4"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100dvh] flex items-center bg-dyai-bg overflow-hidden"
    >
      {/* Background typography layer */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <span
          className="absolute top-[10%] left-[-5%] font-display font-bold uppercase text-[20vw] leading-[0.85] tracking-tighter text-dyai-border/40"
          style={{ letterSpacing: "-0.04em" }}
        >
          DYAI
        </span>
      </div>

      <div className="relative w-full max-w-[1600px] mx-auto px-6 lg:px-10 py-32 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
        {/* Brand block — top left */}
        <div
          ref={brandRef}
          className="lg:col-span-5 lg:col-start-1 flex flex-col gap-6"
        >
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-dyai-muted">
            Design Your Augmented Intelligence
          </span>
          <h1
            ref={headlineRef}
            className="font-display font-bold text-[clamp(3rem,8vw,7rem)] leading-[0.9] tracking-tight uppercase text-dyai-text"
            style={{ letterSpacing: "-0.03em" }}
          >
            D.Y.A.I.
          </h1>
        </div>

        {/* Statement — right middle */}
        <div
          ref={statementRef}
          className="lg:col-span-5 lg:col-start-8 flex flex-col gap-6"
        >
          <p className="font-display font-medium text-[clamp(1.25rem,2.5vw,1.75rem)] leading-snug text-dyai-text">
            Nicht kuenstlich. Augmentiert.
          </p>
          <p className="font-body text-base lg:text-lg leading-relaxed text-dyai-muted max-w-md">
            Systeme fuer Menschen, die mit KI nicht nur arbeiten, sondern neue
            Denkraeume bauen.
          </p>
        </div>

        {/* Body text — bottom left */}
        <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2 mt-8 lg:mt-24">
          <p
            ref={bodyRef}
            className="font-body text-sm lg:text-base leading-relaxed text-dyai-muted max-w-lg"
          >
            DYAI entwickelt AI-native Artefakte an der Grenze von Sprache,
            Entscheidung, Erinnerung, Beziehung, Kosmologie und operativer
            Automatisierung.
          </p>
        </div>

        {/* CTA — bottom middle/right */}
        <div className="lg:col-span-4 lg:col-start-8 lg:row-start-2 mt-8 lg:mt-24 flex flex-col items-start lg:items-end gap-4">
          <button
            ref={ctaRef}
            onClick={scrollToProjects}
            className="group inline-flex items-center gap-3 px-5 py-3 border border-dyai-border bg-dyai-surface hover:border-dyai-accent hover:bg-dyai-accent/10 transition-all duration-300"
          >
            <span className="font-mono text-[11px] tracking-widest uppercase text-dyai-text">
              Explore the projects
            </span>
            <svg
              className="w-4 h-4 text-dyai-accent group-hover:translate-y-1 transition-transform duration-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </button>
          <span
            ref={labelRef}
            className="font-mono text-[10px] tracking-wider text-dyai-muted/60"
          >
            Scroll to navigate
          </span>
        </div>
      </div>
    </section>
  );
}
