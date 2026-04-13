import { ScrollSection } from "./ScrollSection";

type RoadmapCardProps = {
  phaseLabel: string;
  title: string;
  items: string[];
  highlighted?: boolean;
};

function RoadmapCard({
  phaseLabel,
  title,
  items,
  highlighted,
}: RoadmapCardProps) {
  return (
    <div
      className={`relative bg-white dark:bg-slate-900 p-8 rounded-2xl ${
        highlighted
          ? "border border-primary/20 shadow-xl"
          : "border border-slate-200 dark:border-slate-800"
      }`}
    >
      <div
        className={`absolute -top-6 left-8 text-xs font-bold px-4 py-2 rounded-full ${
          highlighted
            ? "bg-primary text-white"
            : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
        }`}
      >
        {phaseLabel}
      </div>
      <h4 className="font-bold text-xl mb-4">{title}</h4>
      <ul className="text-sm text-slate-500 space-y-2">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function Roadmap() {
  return (
    <ScrollSection className="py-20">
      <div className="w-full">
        <h2 className="text-3xl font-bold mb-12">Product Roadmap</h2>
        <div className="relative py-12">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-primary/10 -translate-y-1/2 hidden md:block" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <RoadmapCard
              phaseLabel="PHASE 01"
              title="Restaurants"
              items={[
                "• Point-of-sale integration",
                "• Basic customer dashboard",
                "• Local reward redemptions",
              ]}
              highlighted
            />
            <RoadmapCard
              phaseLabel="PHASE 02"
              title="Retail Growth"
              items={[
                "• Inventory-linked points",
                "• Flash sale notifications",
                "• Merchant analytics Pro",
              ]}
            />
            <RoadmapCard
              phaseLabel="PHASE 03"
              title="Payments"
              items={[
                "• Direct crypto-points swap",
                "• Eatr Pay digital wallet",
                "• Automated tax reporting",
              ]}
            />
          </div>
        </div>
      </div>
    </ScrollSection>
  );
}

