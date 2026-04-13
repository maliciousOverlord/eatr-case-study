import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import MarketInsights from "@/components/MarketInsights";
import SolutionSection from "@/components/SolutionSection";
import HowItWorks from "@/components/HowItWorks";
import TechnicalImplementation from "@/components/TechnicalImplementation";
import MVPTable from "@/components/MVPTable";
import MetricsSection from "@/components/MetricsSection";
import Roadmap from "@/components/Roadmap";
import DemoCTA from "@/components/DemoCTA";
import Reflection from "@/components/Reflection";
import Footer from "@/components/Footer";
import DesignShowcase from "@/components/DesignShowcase";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="max-w-[1200px] mx-auto px-6">
        <Hero />
        <ProblemSection />
        <MarketInsights />
        <SolutionSection />
        <HowItWorks />
        <DesignShowcase />
        <TechnicalImplementation />
        <MVPTable />
        <MetricsSection />
        <Roadmap />
        <DemoCTA />
        <Reflection />
      </main>
      <Footer />
    </>
  );
}

