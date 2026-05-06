import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 60, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          },
        }
      );

      gsap.fromTo(
        bodyRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 50%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative min-h-[70vh] lg:min-h-[80vh] flex items-center bg-dyai-bg overflow-hidden py-24 lg:py-0"
    >
      {/* Background text */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display font-bold uppercase text-[20vw] leading-none tracking-tighter text-dyai-border/10 whitespace-nowrap">
          BUILD
        </span>
      </div>

      <div className="relative w-full max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4">
          <div className="lg:col-span-8 lg:col-start-3 text-center lg:text-left">
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-dyai-accent block mb-6">
              05 — Next Step
            </span>

            <h2
              ref={headlineRef}
              className="font-display font-bold text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] tracking-tight text-dyai-text mb-8"
              style={{ letterSpacing: "-0.03em" }}
            >
              Build the next layer.
            </h2>

            <div ref={bodyRef} className="max-w-xl mx-auto lg:mx-0">
              <p className="font-body text-base lg:text-lg text-dyai-muted leading-relaxed mb-10">
                Diese Projekte sind offene Eintrittspunkte. Manche sind
                Produkte. Manche sind Engines. Manche sind Work in Progress.
                Zusammen zeigen sie, wohin Augmented Intelligence praktisch
                fuehren kann.
              </p>

              <a
                href="mailto:hello@dyai.cloud"
                className="inline-flex items-center gap-3 px-6 py-4 border border-dyai-accent bg-dyai-accent/10 hover:bg-dyai-accent/20 transition-all duration-300 group"
              >
                <span className="font-mono text-xs tracking-widest uppercase text-dyai-accent">
                  Start a conversation
                </span>
                <svg
                  className="w-4 h-4 text-dyai-accent group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
