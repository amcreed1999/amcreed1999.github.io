import Navbar from "@/components/Navbar";
import HeroSystem from "@/components/HeroSystem";
import WorkShowcase from "@/components/WorkShowcase";
import CareerEvidence from "@/components/CareerEvidence";
import ContactFooter from "@/components/ContactFooter";
import { getAvailableOrbitProjects } from "@/lib/orbit-projects";
import "@/app/legacy-fonts.css";

export default function LegacyPortfolio() {
  const orbitProjects = getAvailableOrbitProjects();

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <HeroSystem orbitProjects={orbitProjects} />
        <WorkShowcase />
        <CareerEvidence />
      </main>
      <ContactFooter />
    </>
  );
}
