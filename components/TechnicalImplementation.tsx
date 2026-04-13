import { MotionSection } from "./MotionSection";
import { Card } from "./ui/Card";

function TechCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
      <h5 className="font-bold text-primary mb-2">{title}</h5>
      <p className="text-sm">{children}</p>
    </div>
  );
}

export default function TechnicalImplementation() {
  return (
    <MotionSection className="py-20 border-t border-primary/5">
      <h2 className="text-3xl font-bold mb-12">Technical Implementation</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <Card className="p-8 flex flex-col items-center justify-center">
          <div className="text-center space-y-6">
            <span className="material-symbols-outlined text-6xl text-primary">
              schema
            </span>
            <h4 className="text-lg font-bold">Architecture Overview</h4>
            <p className="text-slate-500 text-sm max-w-sm">
              Event-driven microservices handling real-time point distribution
              and secure transactional integrity across the network.
            </p>
            <div className="flex gap-2 justify-center">
              <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded text-xs">
                REST API
              </span>
              <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded text-xs">
                Websockets
              </span>
              <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded text-xs">
                Cloud Native
              </span>
            </div>
          </div>
        </Card>
        <div className="grid grid-cols-2 gap-4">
          <TechCard title="Frontend">
            React Native, Tailwind CSS, Framer Motion
          </TechCard>
          <TechCard title="Backend">
            Node.js, Express, Redis for Caching
          </TechCard>
          <TechCard title="Database">
            PostgreSQL (Relational), MongoDB (Logs)
          </TechCard>
          <TechCard title="Auth/Security">
            OAuth 2.0, AES-256 Encryption, Stripe Connect
          </TechCard>
        </div>
      </div>
    </MotionSection>
  );
}

