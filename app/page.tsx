import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import GrowthLevers from "@/components/GrowthLevers";
import Platform from "@/components/Platform";
import HowItWorks from "@/components/HowItWorks";
import Frameworks from "@/components/Frameworks";
import NBS from "@/components/NBS";
import DashboardShowcase from "@/components/Dashboardshowcase";
import SatelliteComparison from "@/components/Comparison";
import BusinessValue from "@/components/BusinessValue";
import CaseStudies from "@/components/CaseStudies";
import Publications from "@/components/Publications";
import About from "@/components/About";
import Journey from "@/components/Journey";
import Closing from "@/components/Closing";
import Footer from "@/components/Footer";

import WhyThisExists from "@/components/WhyThisExists";
import Inside from "@/components/Inside";
import BuiltToBeChecked from "@/components/BuiltToBeChecked";
import AskYourData from "@/components/AskYourData";
import Nature from "@/components/Nature";
import Faq from "@/components/Faq";
import Plans from "@/components/Plans";
import Comparison from "@/components/Comparison";
import Blog from "@/components/Blog";
import WhoItsFor from "@/components/WhoItsFor";

const Webinars = dynamic(() => import("@/components/Webinars"), {
  ssr: false,
});

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F6F7ED]">
      <Hero />
      <WhyThisExists />
      <HowItWorks />
      <Inside />
      <BuiltToBeChecked />
      <AskYourData />
      <Nature />
      <WhoItsFor />
      <Plans />
      <Comparison />
      <About />
      <Webinars />
      <Blog />
      <Faq />
      <Closing />
      <Footer />
    </main>
  );
}
