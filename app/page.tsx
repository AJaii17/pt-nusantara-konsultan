import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Footer from "@/components/Footer";
import CoreValues from "@/components/CoreValues";
import Clients from "@/components/Clients";
import VisionMission from "@/components/VisionMission";
import Approach from "@/components/Approach";
import WhyChooseUs from "@/components/WhyChooseUs";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <VisionMission />
      <Approach />
      <Services />
      <WhyChooseUs />
      <Clients />
      <CTA />
      <Footer />
    </>
  );
}
