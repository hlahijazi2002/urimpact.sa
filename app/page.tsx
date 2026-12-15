import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import GrowthLevers from "@/components/GrowthLevers";
import Platform from "@/components/Platform";
import HowItWorks from "@/components/HowItWorks";
import Frameworks from "@/components/Frameworks";
import NBS from "@/components/NBS";
import DashboardShowcase from "@/components/Dashboardshowcase";
import SatelliteComparison from "@/components/Satellitecomparison";
import BusinessValue from "@/components/BusinessValue";
import CaseStudies from "@/components/CaseStudies";
import Publications from "@/components/Publications";
import About from "@/components/About";
import Journey from "@/components/Journey";
import Closing from "@/components/Closing";
import Footer from "@/components/Footer";

const Webinars = dynamic(() => import("@/components/Webinars"), {
  ssr: false,
});

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#050D0A]">
      <Hero />
      <Problem />
      <GrowthLevers />
      <Platform />
      <Frameworks />
      <NBS />
      <DashboardShowcase />
      <SatelliteComparison />
      <CaseStudies />
      <Webinars />
      <Publications />
      <About />
      <Closing />
      <Footer />
    </main>
  );
}
