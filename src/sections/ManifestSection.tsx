import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ManifestSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "top 40%",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        bodyRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "top 30%",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[80vh] lg:min-h-[100vh] flex items-center bg-dyai-bg overflow-hidden py-24 lg:py-0"
    >
      {/* Background text */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display font-bold uppercase text-[15vw] leading-none tracking-tighter text-dyai-border/25 whitespace-nowrap">
          REVOLUTION
        </span>
      </div>

      <div className="relative w-full max-w-[1400px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
        {/* Headline */}
        <div className="lg:col-span-10 lg:col-start-2">
          <h2
            ref={headlineRef}
            className="font-display font-bold text-[clamp(2rem,5vw,4.5rem)] leading-[1.05] tracking-tight text-dyai-text"
            style={{ letterSpacing: "-0.02em" }}
          >
            Die Revolution ist psychologisch,
            <br className="hidden lg:block" />{" "}
            <span className="text-dyai-accent">nicht technologisch.</span>
          </h2>
        </div>

        {/* Body */}
        <div
          ref={bodyRef}
          className="lg:col-span-6 lg:col-start-2 mt-4 lg:mt-8"
        >
          <p className="font-body text-base lg:text-lg leading-relaxed text-dyai-muted">
            KI veraendert nicht nur Tools. Sie veraendert Selbstbilder,
            Entscheidungsraeume, Beziehungen, Organisationen und die Art, wie
            Menschen Bedeutung herstellen.
          </p>
          <p className="font-body text-base lg:text-lg leading-relaxed text-dyai-muted mt-4">
            DYAI baut Systeme, die diese Veraenderung nicht verdecken, sondern
            sichtbar, gestaltbar und nutzbar machen.
          </p>
        </div>
      </div>
    </section>
  );
}
