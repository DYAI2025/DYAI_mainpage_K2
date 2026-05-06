import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const principles = [
  {
    title: "Augmentation over automation",
    text: "KI ersetzt nicht den Menschen als Sinntraeger. Sie erweitert Wahrnehmung, Struktur, Erinnerung und Handlungsspielraeume.",
  },
  {
    title: "Systems before slogans",
    text: "Jedes Projekt muss als lauffaehiges Artefakt, API, Dashboard, Repository oder Prototyp greifbar sein.",
  },
  {
    title: "Human gates where it matters",
    text: "Wenn ein System Entscheidungen, Beziehungen oder sensible Outputs betrifft, bleibt menschliche Freigabe Teil der Architektur.",
  },
  {
    title: "Meaning is infrastructure",
    text: "Sprache, Kontext, Gedachtnis und Interpretation sind keine Oberflaeche. Sie sind Kern des Systems.",
  },
];

export function OperatingPrinciples() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );

      const cards = cardsRef.current?.querySelectorAll("[data-principle-card]");
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 75%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="principles"
      ref={sectionRef}
      className="relative min-h-[80vh] bg-dyai-bg py-24 lg:py-32 overflow-hidden"
    >
      {/* Background text */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <span className="absolute top-[20%] left-[-5%] font-display font-bold uppercase text-[14vw] leading-none tracking-tighter text-dyai-border/15 whitespace-nowrap">
          PRINCIPLES
        </span>
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-dyai-accent block mb-4">
          04 — Operating Principle
        </span>
        <h2
          ref={headlineRef}
          className="font-display font-bold text-[clamp(1.75rem,4vw,3.5rem)] leading-[1.1] tracking-tight text-dyai-text mb-16 lg:mb-24 max-w-4xl"
          style={{ letterSpacing: "-0.02em" }}
        >
          Jedes Projekt ist ein anderer Zugang zur{" "}
          <span className="text-dyai-accent">gleichen Frage.</span>
        </h2>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {principles.map((principle, idx) => (
            <div
              key={idx}
              data-principle-card
              className="group p-6 lg:p-8 border border-dyai-border bg-dyai-surface/30 hover:bg-dyai-surface/60 hover:border-dyai-accent/30 transition-all duration-300"
            >
              <span className="font-mono text-[10px] tracking-wider text-dyai-muted block mb-4">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display font-semibold text-lg lg:text-xl text-dyai-text mb-3 group-hover:text-dyai-accent transition-colors duration-200">
                {principle.title}
              </h3>
              <p className="font-body text-sm lg:text-base text-dyai-muted leading-relaxed">
                {principle.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
