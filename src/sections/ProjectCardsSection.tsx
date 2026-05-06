import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/data/projects";
import type { Project } from "@/types/project";
import { ProjectCardCompact } from "@/components/ProjectCardCompact";
import { ProjectCardExpanded } from "@/components/ProjectCardExpanded";

gsap.registerPlugin(ScrollTrigger);

export function ProjectCardsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedProject, setExpandedProject] = useState<Project | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Scroll animations
  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 60 },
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

      gsap.fromTo(
        introRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          },
        }
      );

      // Card stagger reveal
      const cards = cardsContainerRef.current?.querySelectorAll("[data-project-card]");
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 60, rotateX: 5 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsContainerRef.current,
              start: "top 75%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const openProject = useCallback((project: Project) => {
    setExpandedProject(project);
  }, []);

  const closeProject = useCallback(() => {
    setExpandedProject(null);
  }, []);

  const displayIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;
  const activeProject = projects[displayIndex];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative min-h-[100vh] bg-dyai-bg py-24 lg:py-32 overflow-hidden"
    >
      {/* Background typography */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <span className="absolute top-[5%] right-[-10%] font-display font-bold uppercase text-[18vw] leading-none tracking-tighter text-dyai-border/20 whitespace-nowrap">
          PROJECTS
        </span>
        <span className="absolute bottom-[10%] left-[-5%] font-display font-bold uppercase text-[12vw] leading-none tracking-tighter text-dyai-border/15 whitespace-nowrap">
          SYSTEMS
        </span>
      </div>

      <div className="relative max-w-[1600px] mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="mb-16 lg:mb-24">
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-dyai-accent block mb-4">
            03 — Project Archive
          </span>
          <h2
            ref={headlineRef}
            className="font-display font-bold text-[clamp(2rem,5vw,4rem)] leading-[1.05] tracking-tight text-dyai-text mb-6"
            style={{ letterSpacing: "-0.02em" }}
          >
            Keine Theorie.
            <br />
            <span className="text-dyai-accent">Systeme, die bereits arbeiten.</span>
          </h2>
          <div ref={introRef} className="max-w-2xl">
            <p className="font-body text-base lg:text-lg text-dyai-muted leading-relaxed mb-4">
              DYAI baut konkrete Artefakte an der Grenze von Mensch und KI:
              Apps, APIs, Dashboards, semantische Speicher, Beziehungswerkzeuge
              und autonome Agenten-Meshes.
            </p>
            <p className="font-mono text-xs text-dyai-muted/60">
              Open the card. Follow the repo. Read the system.
            </p>
          </div>
        </div>

        {/* Desktop: Index + Cards layout */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Project Index — Desktop */}
          {!isMobile && (
            <div className="lg:w-64 flex-shrink-0 hidden lg:block">
              <div className="sticky top-32">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-dyai-muted mb-6 block">
                  Index
                </span>
                <ul className="space-y-1">
                  {projects.map((project, idx) => (
                    <li key={project.id}>
                      <button
                        onClick={() => setActiveIndex(idx)}
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        className={`w-full text-left py-2 px-3 font-mono text-sm transition-all duration-200 border-l-2 ${
                          displayIndex === idx
                            ? "border-dyai-accent text-dyai-text bg-dyai-surface/60"
                            : "border-dyai-border text-dyai-muted hover:text-dyai-text hover:border-dyai-muted"
                        }`}
                      >
                        <span className="text-[10px] mr-3 opacity-50">
                          {project.number}
                        </span>
                        {project.title}
                      </button>
                    </li>
                  ))}
                </ul>

                {/* Hover thumbnail preview */}
                {hoveredIndex !== null && activeProject && (
                  <div className="mt-6 border border-dyai-border overflow-hidden">
                    <img
                      src={activeProject.thumbnail.src}
                      alt={activeProject.thumbnail.alt}
                      className="w-full h-32 object-cover opacity-80"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Cards */}
          <div ref={cardsContainerRef} className="flex-1 space-y-6 lg:space-y-8">
            {projects.map((project, idx) => (
              <div key={project.id} data-project-card>
                <ProjectCardCompact
                  project={project}
                  index={idx}
                  isActive={displayIndex === idx}
                  onClick={() => openProject(project)}
                  onMouseEnter={() => setHoveredIndex(idx)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Expanded Card */}
      {expandedProject && (
        <ProjectCardExpanded
          project={expandedProject}
          onClose={closeProject}
        />
      )}
    </section>
  );
}
