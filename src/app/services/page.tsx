import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ServicesAlternating from "@/components/ServicesAlternating";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Mystudio52 bespoke framing services in Arbroath: Traditional & Contemporary Framing, Mount Board Cutting, Canvas Stretched, Turnaround, and Bespoke Memorabilia & Art.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Comprehensive Picture Framing Solutions"
        title="Our Expertise"
        lead="Explore our range of bespoke framing services tailored to your needs."
      />
      <ServicesAlternating />
      <CtaBand
        heading="Get Started Today"
        subtext="Transform your artwork, memories, and treasured pieces into stunning displays. Contact us now to discuss your framing needs."
      />
    </>
  );
}
