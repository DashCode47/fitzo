import Nav from "@/components/landing/Nav";
import Hero from "@/components/landing/Hero";
import AppTour from "@/components/landing/AppTour";
import Video from "@/components/landing/Video";
import Features from "@/components/landing/Features";
import BrandConfigurator from "@/components/landing/BrandConfigurator";
import CompletoPlan from "@/components/landing/CompletoPlan";
import Steps from "@/components/landing/Steps";
import Pricing from "@/components/landing/Pricing";
import Faq from "@/components/landing/Faq";
import FinalCta from "@/components/landing/FinalCta";
import Footer from "@/components/landing/Footer";
import JsonLd from "@/components/landing/JsonLd";

export default function LandingPage() {
  return (
    <div className="lp min-h-screen">
      <JsonLd />
      <Nav />
      <main>
        <Hero />
        <AppTour />
        <Video />
        <Features />
        <BrandConfigurator />
        <CompletoPlan />
        <Steps />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
