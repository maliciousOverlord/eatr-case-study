import { ScrollSection } from "./ScrollSection";

export default function Reflection() {
  return (
    <ScrollSection className="py-20 border-t border-primary/5">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Project Reflection
        </h2>
        <div className="space-y-8 text-slate-600 dark:text-slate-400 leading-relaxed">
          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 dark:text-slate-100">
              The Trade-off: Centralization vs Freedom
            </h3>
            <p>
              One of the hardest PM decisions was balancing merchant autonomy
              with network consistency. We eventually opted for a &quot;Universal
              Points Standard&quot; with configurable merchant tiers to ensure
              users felt the network was unified while shops still owned their
              brand identity.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 dark:text-slate-100">
              Future Improvements
            </h3>
            <p>
              Moving forward, the focus will shift from acquisition to deeper
              merchant utility—specifically providing better predictive
              analytics to help small shop owners forecast inventory needs based
              on loyalty trends.
            </p>
          </div>
        </div>
      </div>
    </ScrollSection>
  );
}

