import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import type { Project } from "@/types/project";

interface ProjectCardExpandedProps {
  project: Project;
  onClose: () => void;
}

export function ProjectCardExpanded({ project, onClose }: ProjectCardExpandedProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const handleClose = useCallback(() => {
    if (!cardRef.current || !overlayRef.current) return;

    const tl = gsap.timeline({
      onComplete: onClose,
    });

    tl.to(cardRef.current, {
      y: 40,
      opacity: 0,
      scale: 0.98,
      duration: 0.4,
      ease: "power3.in",
    }).to(
      overlayRef.current,
      {
        opacity: 0,
        duration: 0.3,
      },
      "-=0.2"
    );
  }, [onClose]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleClose]);

  useEffect(() => {
    if (!cardRef.current || !overlayRef.current) return;

    gsap.set(cardRef.current, { y: 60, opacity: 0, scale: 0.98 });
    gsap.set(overlayRef.current, { opacity: 0 });

    const tl = gsap.timeline();
    tl.to(overlayRef.current, {
      opacity: 1,
      duration: 0.3,
      ease: "power2.out",
    }).to(
      cardRef.current,
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.6,
        ease: "power3.out",
      },
      "-=0.1"
    );

    // Focus trap
    closeButtonRef.current?.focus();

    // Prevent body scroll
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const linkTypeIcon = (type: string) => {
    switch (type) {
      case "repo":
        return "<>";
      case "live":
        return "↗";
      case "docs":
        return "{}";
      case "dashboard":
        return "◫";
      case "subrepo":
        return "⊂";
      default:
        return "→";
    }
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[var(--z-expanded-card)] bg-black/80 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === overlayRef.current) handleClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="expanded-title"
    >
      <div className="absolute inset-0 overflow-y-auto">
        <div className="min-h-full flex items-start justify-center p-4 lg:p-8 pt-16 lg:pt-24">
          <div
            ref={cardRef}
            className="relative w-full max-w-4xl bg-dyai-bg border border-dyai-border shadow-2xl"
          >
            {/* Close button */}
            <button
              ref={closeButtonRef}
              onClick={handleClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center border border-dyai-border bg-dyai-surface hover:border-dyai-accent transition-colors duration-200"
              aria-label="Detailkarte schliessen"
            >
              <svg
                className="w-5 h-5 text-dyai-text"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Thumbnail */}
            <div className="relative w-full h-48 lg:h-64 overflow-hidden border-b border-dyai-border">
              <img
                src={project.thumbnail.src}
                alt={project.thumbnail.alt}
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dyai-bg via-transparent to-transparent" />
            </div>

            {/* Content */}
            <div className="p-6 lg:p-10">
              {/* Meta */}
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="font-mono text-[10px] tracking-wider text-dyai-accent">
                  {project.number}
                </span>
                <span className="font-mono text-[10px] tracking-wider text-dyai-muted">
                  {project.category}
                </span>
                <span className="font-mono text-[10px] tracking-wider px-2 py-0.5 border border-dyai-border text-dyai-muted">
                  {project.status}
                </span>
              </div>

              {/* Title */}
              <h2
                id="expanded-title"
                className="font-display font-bold text-2xl lg:text-4xl text-dyai-text mb-4"
                style={{ letterSpacing: "-0.02em" }}
              >
                {project.title}
              </h2>

              {/* Claim */}
              <p className="font-body text-base lg:text-lg text-dyai-muted leading-relaxed mb-8 border-l-2 border-dyai-accent pl-4">
                {project.claim}
              </p>

              {/* Description */}
              <p className="font-body text-sm lg:text-base text-dyai-text leading-relaxed mb-10">
                {project.description}
              </p>

              {/* Sections grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-10">
                {/* How it works */}
                <div>
                  <h3 className="font-mono text-[10px] tracking-[0.2em] uppercase text-dyai-accent mb-4">
                    Wie es funktioniert
                  </h3>
                  <ul className="space-y-3">
                    {project.howItWorks.map((item, i) => (
                      <li
                        key={i}
                        className="font-body text-sm text-dyai-muted leading-relaxed flex gap-3"
                      >
                        <span className="font-mono text-dyai-border flex-shrink-0">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* For whom */}
                <div>
                  <h3 className="font-mono text-[10px] tracking-[0.2em] uppercase text-dyai-accent mb-4">
                    Fuer wen
                  </h3>
                  <ul className="space-y-3">
                    {project.forWhom.map((item, i) => (
                      <li
                        key={i}
                        className="font-body text-sm text-dyai-muted leading-relaxed flex gap-3"
                      >
                        <span className="text-dyai-accent flex-shrink-0 mt-0.5">
                          ›
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Capabilities */}
                <div>
                  <h3 className="font-mono text-[10px] tracking-[0.2em] uppercase text-dyai-accent mb-4">
                    Was es kann
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="font-mono text-[10px] tracking-wider uppercase px-2.5 py-1.5 border border-dyai-border text-dyai-muted"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>

                {/* AI Layer */}
                {project.aiLayer && (
                  <div>
                    <h3 className="font-mono text-[10px] tracking-[0.2em] uppercase text-dyai-accent mb-4">
                      AI Layer
                    </h3>
                    <ul className="space-y-3">
                      {project.aiLayer.map((item, i) => (
                        <li
                          key={i}
                          className="font-body text-sm text-dyai-muted leading-relaxed flex gap-3"
                        >
                          <span className="text-dyai-accent2 flex-shrink-0 mt-0.5">
                            ◆
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Links */}
              <div className="border-t border-dyai-border pt-6">
                <h3 className="font-mono text-[10px] tracking-[0.2em] uppercase text-dyai-muted mb-4">
                  Links & Repositories
                </h3>
                <div className="flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 px-4 py-2.5 border border-dyai-border bg-dyai-surface hover:border-dyai-accent hover:bg-dyai-accent/5 transition-all duration-200"
                    >
                      <span className="font-mono text-xs text-dyai-accent">
                        {linkTypeIcon(link.type)}
                      </span>
                      <span className="font-mono text-xs text-dyai-text">
                        {link.label}
                      </span>
                      <svg
                        className="w-3 h-3 text-dyai-muted group-hover:text-dyai-accent transition-colors duration-200"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
