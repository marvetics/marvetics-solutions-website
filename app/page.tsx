import Hero from "@/components/sections/hero";
import Intro from "@/components/sections/intro";
import ServicesOverview from "@/components/sections/services-overview";
import Process from "@/components/sections/process";
import PerformanceStats from "@/components/sections/performance-stats";
import PortfolioTeaser from "@/components/sections/portfolio-teaser";
import AcademyTeaser from "@/components/sections/academy-teaser";
import CTASection from "@/components/sections/cta-section";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <ServicesOverview />
      <Process />
      <PerformanceStats />
      <PortfolioTeaser />
      <AcademyTeaser />
      <CTASection />
    </>
  );
}
