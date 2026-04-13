import { ScrollSection } from "./ScrollSection";

type MetricCardProps = {
  value: string;
  label: string;
};

function MetricCard({ value, label }: MetricCardProps) {
  return (
    <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
      <span className="text-3xl font-bold block">{value}</span>
      <span className="text-slate-400 text-sm">{label}</span>
    </div>
  );
}

export default function MetricsSection() {
  return (
    <ScrollSection className="py-20">
      <div className="bg-slate-900 text-white rounded-3xl p-12 overflow-hidden relative w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-1">
            <h2 className="text-lg font-bold text-primary mb-2 uppercase tracking-widest">
              The North Star
            </h2>
            <div className="flex flex-col gap-1">
              <span className="text-5xl font-black">1.2M+</span>
              <span className="text-slate-400 font-medium">
                Total Loyalty Transactions
              </span>
            </div>
          </div>
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            <MetricCard value="42%" label="Retention Increase" />
            <MetricCard value="15 min" label="Avg. Merchant Onboarding" />
            <MetricCard value="28%" label="Cross-store discovery" />
            <MetricCard value="4.9" label="App Store Rating" />
          </div>
        </div>
      </div>
    </ScrollSection>
  );
}

