export default function Footer() {
  return (
    <footer className="py-12 border-t border-primary/5 bg-background-light dark:bg-background-dark">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start">
          <div className="flex items-center gap-2 mb-2">
            <div className="size-6 bg-primary rounded flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-sm">
                restaurant
              </span>
            </div>
            <span className="font-bold">Eatr</span>
          </div>
          <p className="text-xs text-slate-400">
            Design &amp; Implementation by John Doe • PM &amp; Full-Stack
            Developer
          </p>
        </div>
        <div className="flex gap-6">
          <a
            href="#"
            aria-label="External link"
            className="text-slate-400 hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">link</span>
          </a>
          <a
            href="#"
            aria-label="Email"
            className="text-slate-400 hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">alternate_email</span>
          </a>
          <a
            href="#code"
            aria-label="Source code"
            className="text-slate-400 hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">code</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

