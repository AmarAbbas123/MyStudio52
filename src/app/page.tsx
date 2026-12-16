import type { Metadata } from "next";
import HeroBanner from "@/components/HeroBanner";
import ContactBarStrip from "@/components/ContactBarStrip";
import ServicesGrid from "@/components/ServicesGrid";
import SocialIconsBar from "@/components/SocialIconsBar";
import WhyChooseUs from "@/components/WhyChooseUs";
import ArtForSaleSection from "@/components/ArtForSaleSection";
import ContactFormDark from "@/components/ContactFormDark";

export const metadata: Metadata = {
  title: {
    absolute: "Home | Mystudio52",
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
      <ArtForSaleSection />
      <ContactFormDark />
    </>
  );
}
