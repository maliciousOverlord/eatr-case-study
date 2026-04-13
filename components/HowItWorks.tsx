import { ScrollSection } from "./ScrollSection";

export default function HowItWorks() {
  return (
    <ScrollSection className="py-20 border-t border-primary/5">
      <div className="w-full">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden">
          <div className="flex border-b border-slate-200 dark:border-slate-800">
            <button className="flex-1 py-4 font-bold text-primary border-b-2 border-primary bg-primary/5">
              Customer Journey
            </button>
            <button className="flex-1 py-4 font-bold text-slate-400 hover:text-slate-600 transition-colors">
              Merchant Journey
            </button>
          </div>
          <div className="p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold mx-auto text-xl shadow-lg shadow-primary/30">
                  1
                </div>
                <h4 className="font-bold">Scan at POS</h4>
                <p className="text-sm text-slate-500">Universal QR code at checkout</p>
              </div>
              <div className="text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold mx-auto text-xl shadow-lg shadow-primary/30">
                  2
                </div>
                <h4 className="font-bold">Earn Points</h4>
                <p className="text-sm text-slate-500">Instant credit to shop wallet</p>
              </div>
              <div className="text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold mx-auto text-xl shadow-lg shadow-primary/30">
                  3
                </div>
                <h4 className="font-bold">Discover Local</h4>
                <p className="text-sm text-slate-500">Suggested shops based on habits</p>
              </div>
              <div className="text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold mx-auto text-xl shadow-lg shadow-primary/30">
                  4
                </div>
                <h4 className="font-bold">Redeem Any</h4>
                <p className="text-sm text-slate-500">
                  Flex rewards across network
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ScrollSection>
  );
}

