import type { Metadata } from "next";
import BusinessFlow from "@/components/commercial/BusinessFlow";
import AgentTeamSection from "@/components/commercial/AgentTeamSection";
import CommercialHero from "@/components/commercial/CommercialHero";
import ContactCallout from "@/components/commercial/ContactCallout";
import LiveWork from "@/components/commercial/LiveWork";
import MotionReveal from "@/components/commercial/MotionReveal";
import QuickDiagnostic from "@/components/commercial/QuickDiagnostic";
import ServiceAreas from "@/components/commercial/ServiceAreas";
import SolutionsSection from "@/components/commercial/SolutionsSection";

import "@/components/commercial/studio-home.css";
import "@/components/commercial/pet-care-demo.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <div className="commercial-page studio-home">
      <CommercialHero />
      <div id="soluciones" tabIndex={-1}>
        <SolutionsSection />
        <MotionReveal>
          <ServiceAreas />
        </MotionReveal>
      </div>
      <MotionReveal>
        <AgentTeamSection />
      </MotionReveal>
      <MotionReveal>
        <BusinessFlow />
      </MotionReveal>
      <MotionReveal>
        <LiveWork />
      </MotionReveal>
      <MotionReveal>
        <QuickDiagnostic />
      </MotionReveal>
      <MotionReveal>
        <ContactCallout />
      </MotionReveal>
    </div>
  );
}
