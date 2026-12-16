import type { Metadata } from "next";
import SeoLandingPage from "@/components/SeoLandingPage";
import { SEO_PAGES } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Canvas Stretching in Newcastle Upon Tyne",
  description:
    "High-quality canvas stretching services in Newcastle Upon Tyne by Team Valley Picture Framing.",
};

export default function CanvasStretchingNewcastlePage() {
  return (
    <SeoLandingPage
      sections={SEO_PAGES["canvas-stretching-in-newcastle-upon-tyne"]}
    />
  );
}
