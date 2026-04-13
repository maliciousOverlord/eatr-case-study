import { ScrollSection } from "./ScrollSection";

export default function MVPTable() {
  return (
    <ScrollSection className="py-20">
      <div className="w-full">
        <h2 className="text-3xl font-bold mb-12">Product Scope (MVP)</h2>
        <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b-2 border-slate-200 dark:border-slate-800">
              <th className="py-4 px-6 font-bold text-primary">
                Must Have (V1)
              </th>
              <th className="py-4 px-6 font-bold text-slate-500">Should Have</th>
              <th className="py-4 px-6 font-bold text-slate-500">
                Future (V2+)
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            <tr>
              <td className="py-4 px-6 text-sm">• Shared point ledger</td>
              <td className="py-4 px-6 text-sm">• Custom merchant branding</td>
              <td className="py-4 px-6 text-sm">• In-app direct payments</td>
            </tr>
            <tr>
              <td className="py-4 px-6 text-sm">• QR Scan functionality</td>
              <td className="py-4 px-6 text-sm">• Social sharing rewards</td>
              <td className="py-4 px-6 text-sm">• AI Personalized deals</td>
            </tr>
            <tr>
              <td className="py-4 px-6 text-sm">• Basic shop analytics</td>
              <td className="py-4 px-6 text-sm">• Tiered loyalty levels</td>
              <td className="py-4 px-6 text-sm">
                • Smart neighborhood alerts
              </td>
            </tr>
          </tbody>
        </table>
        </div>
      </div>
    </ScrollSection>
  );
}

