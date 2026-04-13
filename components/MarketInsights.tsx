import { ScrollSection } from "./ScrollSection";

export default function MarketInsights() {
  return (
    <ScrollSection className="py-20">
      <div className="bg-primary rounded-3xl text-white px-12 overflow-hidden relative w-full">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        </div>
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center text-center md:text-left">
          <div>
            <h2 className="text-4xl font-black mb-4">Market Insights</h2>
            <p className="text-primary/10 text-lg opacity-90">
              Validating the need for a unified loyalty infrastructure.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div className="flex flex-col">
              <span className="text-6xl font-black">73%</span>
              <span className="text-sm uppercase tracking-widest font-bold opacity-80">
                Prefer Rewards
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-6xl font-black">79%</span>
              <span className="text-sm uppercase tracking-widest font-bold opacity-80">
                Return for Incentives
              </span>
            </div>
          </div>
        </div>
      </div>
    </ScrollSection>
  );
}

