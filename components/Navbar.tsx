 "use client";

import Link from "next/link";
import { useTheme } from "./providers/ThemeProvider";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-xl">
              restaurant
            </span>
          </div>
          <span className="text-xl font-bold tracking-tight">Eatr</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="#product"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            Product
          </Link>
          <Link
            href="#case-study"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            Case Study
          </Link>
          <Link
            href="#demo"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            Demo
          </Link>
          <Link
            href="#code"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            GitHub
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="inline-flex size-9 items-center justify-center rounded-full border border-primary/20 bg-white/70 text-primary shadow-sm hover:bg-white dark:bg-slate-900 dark:text-slate-100"
          >
            <span className="material-symbols-outlined text-xl">
              {theme === "dark" ? "light_mode" : "dark_mode"}
            </span>
          </button>
          <button className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-primary/90 transition-all">
            View Demo
          </button>
        </div>
      </div>
    </nav>
  );
}


