export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-dyai-bg border-t border-dyai-border py-12 lg:py-16">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4">
          {/* Brand */}
          <div className="lg:col-span-4">
            <span className="font-display font-bold text-xl text-dyai-text tracking-tight">
              D.Y.A.I.
            </span>
            <p className="font-mono text-[10px] tracking-wider text-dyai-muted mt-2">
              Design Your Augmented Intelligence
            </p>
          </div>

          {/* Nav */}
          <div className="lg:col-span-4 lg:col-start-6">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <button
                onClick={() => {
                  const el = document.getElementById("projects");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="font-mono text-[11px] tracking-wider text-dyai-muted hover:text-dyai-text transition-colors duration-200"
              >
                Projects
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById("principles");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="font-mono text-[11px] tracking-wider text-dyai-muted hover:text-dyai-text transition-colors duration-200"
              >
                Principles
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById("contact");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="font-mono text-[11px] tracking-wider text-dyai-muted hover:text-dyai-text transition-colors duration-200"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Copyright */}
          <div className="lg:col-span-3 lg:col-start-10 lg:text-right">
            <p className="font-mono text-[10px] tracking-wider text-dyai-muted/50">
              © {currentYear} DYAI. All rights reserved.
            </p>
            <p className="font-mono text-[10px] tracking-wider text-dyai-muted/50 mt-1">
              Augmented Intelligence Systems.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
