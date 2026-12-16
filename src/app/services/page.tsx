import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ServicesAlternating from "@/components/ServicesAlternating";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore our range of bespoke framing services tailored to your needs: Custom Framing, Art Mounting, Canvas Stretching, Ready-Made Frames, and Matting Services.",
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
