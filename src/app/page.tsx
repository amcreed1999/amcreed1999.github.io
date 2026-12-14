import Navbar from "@/components/Navbar";
import HeroSystem from "@/components/HeroSystem";
import ImpactRail from "@/components/ImpactRail";
import WorkShowcase from "@/components/WorkShowcase";
import CareerEvidence from "@/components/CareerEvidence";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <HeroSystem />

        <ImpactRail />
        <WorkShowcase />

        <CareerEvidence />
      </main>
      <ContactFooter />
    </>
  );
}
