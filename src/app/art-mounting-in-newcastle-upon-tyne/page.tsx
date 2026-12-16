import type { Metadata } from "next";
import SeoLandingPage from "@/components/SeoLandingPage";
import { SEO_PAGES } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Art Mounting in Newcastle Upon Tyne",
  description:
    "Professional art mounting services in Newcastle Upon Tyne by Team Valley Picture Framing.",
};

export default function ArtMountingNewcastlePage() {
  return (
    <SeoLandingPage
      sections={SEO_PAGES["art-mounting-in-newcastle-upon-tyne"]}
    />
  );
}
