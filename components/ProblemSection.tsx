import { ScrollSection } from "./ScrollSection";
import { Card } from "./ui/Card";

function ProblemCard({
  icon,
  title,
  children,
}: {
  icon: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="p-8 shadow-sm">
      <span className="material-symbols-outlined text-4xl text-primary mb-4">
        {icon}
      </span>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400">{children}</p>
    </Card>
  );
}

export default function ProblemSection() {
  return (
    <ScrollSection className="py-20 border-t border-primary/5">
      <div className="w-full">
        <h2 className="text-3xl font-bold mb-12 text-center">
          The Problem with Local Loyalty Programs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ProblemCard icon="link_off" title="Fragmented rewards">
            Users struggle with 10+ disconnected apps and physical cards for
            every local cafe or shop.
          </ProblemCard>
          <ProblemCard icon="trending_down" title="Merchant disadvantage">
            Small independent shops lack the technical infrastructure and data
            insights of global chains.
          </ProblemCard>
          <ProblemCard icon="group_remove" title="Low retention">
            Individual shop incentives are often too weak to drive consistent
            repeat customer visits.
          </ProblemCard>
        </div>
      </div>
    </ScrollSection>
  );
}

