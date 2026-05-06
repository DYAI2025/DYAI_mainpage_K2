import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import type { Project } from "@/types/project";

interface ProjectCardCompactProps {
  project: Project;
  index: number;
  isActive: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
}

export function ProjectCardCompact({
  project,
  index,
  isActive,
  onClick,
  onMouseEnter,
}: ProjectCardCompactProps) {
  const cardRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      scale: isActive ? 1.02 : 1,
      duration: 0.4,
      ease: "power2.out",
    });
  }, [isActive]);

  const rotation = index % 2 === 0 ? -1.5 : 1.5;

  return (
    <button
      ref={cardRef}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      className={`group relative w-full text-left border transition-all duration-300 cursor-pointer ${
        isActive
          ? "border-dyai-accent/50 bg-dyai-surface/80"
          : "border-dyai-border bg-dyai-surface/40 hover:bg-dyai-surface/60"
      }`}
      style={{
        transform: `rotate(${isActive ? 0 : rotation}deg)`,
      }}
      aria-expanded={isActive}
    >
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 p-5 lg:p-6">
        {/* Thumbnail */}
        <div className="relative w-full lg:w-48 h-32 lg:h-28 flex-shrink-0 overflow-hidden bg-dyai-bg border border-dyai-border">
          <img
            src={project.thumbnail.src}
            alt={project.thumbnail.alt}
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
            loading="lazy"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col gap-2 flex-1 min-w-0">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] tracking-wider text-dyai-accent">
              {project.number}
            </span>
            <span className="font-mono text-[10px] tracking-wider text-dyai-muted">
              {project.category}
            </span>
          </div>

          <h3 className="font-display font-semibold text-lg lg:text-xl text-dyai-text group-hover:text-dyai-accent transition-colors duration-200 truncate">
            {project.title}
          </h3>

          <p className="font-body text-sm text-dyai-muted line-clamp-2 leading-relaxed">
            {project.claim}
          </p>

          <div className="flex flex-wrap gap-2 mt-2">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="font-mono text-[9px] tracking-wider uppercase px-2 py-1 border border-dyai-border text-dyai-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Arrow */}
        <div className="hidden lg:flex items-center justify-center flex-shrink-0">
          <svg
            className={`w-5 h-5 transition-all duration-300 ${
              isActive
                ? "text-dyai-accent translate-x-0"
                : "text-dyai-muted -translate-x-1 group-hover:translate-x-0"
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
            />
          </svg>
        </div>
      </div>
    </button>
  );
}
