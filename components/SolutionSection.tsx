import Image from "next/image";
import { ScrollSection } from "./ScrollSection";
import { IconBadge } from "./ui/IconBadge";

export default function SolutionSection() {
  return (
    <ScrollSection className="py-24 space-y-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEbx47czLft8dQYnZoH_uPLefbydkd_JabOe1vffwQYbtLxn1wGdadRDDLxt50TRpqu-bZkjUIhcsJrJstJTNQEp5mgrS0T5vEqEElmi_kFAsTp6KiF5rVNDcYx3dshdYb0V6OpV24D8ZD-1eDUe89tYoFmQafrENVS6eh4WXFSFJALk8gfl7pLWLB5MqLidudYKw_fOHBl9B5A-FNkn3zFedHyWIVpPLnkBBC1c4_PX_Bxpx9CZmHk8bmGo-EQ5HaEyPeXVuvppz9"
            alt="Analytics dashboard visualizing merchant revenue and loyalty trends"
            className="rounded-2xl shadow-xl border border-primary/10"
            width={800}
            height={600}
          />
        </div>
        <div className="order-1 lg:order-2 space-y-6">
          <IconBadge>
            <span className="material-symbols-outlined text-3xl">
              account_balance_wallet
            </span>
          </IconBadge>
          <h3 className="text-3xl font-bold">Shared Loyalty Wallet</h3>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            A single digital home for all local business points. Customers can
            track balances, earn rewards across different categories, and manage
            memberships without clutter.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <IconBadge>
            <span className="material-symbols-outlined text-3xl">hub</span>
          </IconBadge>
          <h3 className="text-3xl font-bold">Balanced Merchant Network</h3>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Our proprietary algorithm distributes traffic from high-density
            shops to emerging local businesses, creating a symbiotic ecosystem
            that benefits the entire neighborhood.
          </p>
        </div>
        <div>
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFJTGAywr_1HBe1EFLRUqIGEt9UycGkq1y39r0HyNlmgQs8w8RCJVGpltAGTq66vbtbJxY3og1x3I4OgdIqEnzLUjk_8AEmY0L6V0YCSkWm6rYdYhVIWJCQkdznilf5oh-Sm96Yh2-XkKhKBuXH5u-pw7XGed2S6t-yQtRN-CPBcz-m_uWf5uIZcRt1uf1DKfw-BExdMsABtrVJwpOWVCkVLUT35RAsfM06ZCgtTcVzYvHLGj7TNFVNrEhSfP4vRDUvjfeTvMwQ3Ul"
            alt="Abstract network visualization of interconnected local businesses"
            className="rounded-2xl shadow-xl border border-primary/10"
            width={800}
            height={600}
          />
        </div>
      </div>
    </ScrollSection>
  );
}

