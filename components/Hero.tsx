import Image from "next/image";
import { ScrollSection } from "./ScrollSection";
import { Button } from "./ui/Button";

export default function Hero() {
  return (
    <ScrollSection id="product" className="py-16 md:py-24" pin>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <h1 className="text-5xl md:text-6xl font-black leading-[1.1] tracking-tight text-slate-900 dark:text-slate-50">
              Eatr — A Collaborative Loyalty Network for Local Businesses
            </h1>
            <ul className="flex flex-col gap-3">
              <li className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <span className="material-symbols-outlined text-primary">
                  check_circle
                </span>
                Shared ecosystem for merchants
              </li>
              <li className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <span className="material-symbols-outlined text-primary">
                  check_circle
                </span>
                Balanced traffic distribution
              </li>
              <li className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <span className="material-symbols-outlined text-primary">
                  check_circle
                </span>
                Cross-store discovery protocol
              </li>
            </ul>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button>View Case Study</Button>
            <Button variant="secondary">Live Demo</Button>
          </div>
        </div>
        <div className="relative aspect-square rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 p-4 overflow-hidden border border-primary/10">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXGlRDoJnSKRPlXV5JRphBR2HXOiWLqDwH8wY4n9TeHoFwv_XF2V77rxTk-r4hDJmhYCljRAkEyw-vd0ywo-OL7PGKLCXF0l07qc4qRNq0Bhzk-iCvjuRKoqrtjdcnTOH04QxuSkuj4JhRDMnNB6TZfgkRyUziQ7aFaCyJtHAyIZiGRP4zrIccX4E-A2P5E_8xCknoqWZNPxtJZzCXyOe_xYRXKhYDNSUGAncjsf5lpMmL3PDDdKtVvqswb3sCfobb2rgHXNfJsjzc"
            alt="Eatr mobile app interface showing loyalty cards and restaurant rewards"
            className="w-full h-full object-cover rounded-2xl shadow-2xl"
            width={800}
            height={800}
            priority
          />
        </div>
      </div>
    </ScrollSection>
  );
}

