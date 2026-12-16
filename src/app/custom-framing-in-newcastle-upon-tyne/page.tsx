import type { Metadata } from "next";
import SeoLandingPage from "@/components/SeoLandingPage";
import { SEO_PAGES } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Custom Framing in Newcastle Upon Tyne",
  description:
    "Bespoke custom framing services in Newcastle Upon Tyne by Team Valley Picture Framing.",
};

export default function CustomFramingNewcastlePage() {
  return (
    <SeoLandingPage
      sections={SEO_PAGES["custom-framing-in-newcastle-upon-tyne"]}
    />
  );
}
