import { ScrollSection } from "./ScrollSection";

export default function DemoCTA() {
  return (
    <ScrollSection id="demo" className="py-24">
      <div className="bg-gradient-to-r from-primary to-primary/80 rounded-[2.5rem] p-12 md:p-20 text-center text-white w-full">
        <h2 className="text-4xl md:text-5xl font-black mb-6">
          Try the Eatr Prototype
        </h2>
        <p className="text-lg opacity-90 mb-10 max-w-2xl mx-auto">
          Experience how the unified loyalty network feels in the palm of your
          hand. Open to feedback for the V2 release.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button className="bg-white text-primary px-10 py-4 rounded-2xl font-black text-lg hover:scale-105 transition-transform">
            Open Demo
          </button>
          <button className="bg-white/10 text-white border border-white/20 px-10 py-4 rounded-2xl font-black text-lg hover:bg-white/20 transition-all">
            View Code
          </button>
        </div>
      </div>
    </ScrollSection>
  );
}

