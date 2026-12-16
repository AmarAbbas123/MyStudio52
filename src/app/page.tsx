import type { Metadata } from "next";
import HeroBanner from "@/components/HeroBanner";
import ContactBarStrip from "@/components/ContactBarStrip";
import ServicesGrid from "@/components/ServicesGrid";
import SocialIconsBar from "@/components/SocialIconsBar";
import WhyChooseUs from "@/components/WhyChooseUs";
import { ReviewsGridSection } from "@/components/ReviewsSection";
import ContactFormDark from "@/components/ContactFormDark";

export const metadata: Metadata = {
  title: {
    absolute: "Home | Team Valley Picture Framing",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <ContactBarStrip />
      <ServicesGrid />
      <SocialIconsBar />
      <WhyChooseUs />
      <ReviewsGridSection
        eyebrow="Hear from our happy clients"
        heading="Customer Reviews"
        showCta={true}
      />
      <ContactFormDark />
    </>
  );
}
