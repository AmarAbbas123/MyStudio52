import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import BentoGallery from "@/components/BentoGallery";
import SocialIconsBar from "@/components/SocialIconsBar";
import CtaBand from "@/components/CtaBand";
import { SITE_INFO } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Browse through a variety of our framing projects at Mystudio52 to get a glimpse of the different types of frames we offer.",
};

export default function OurWorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Work"
        title="Explore Our Frame Work in Detail"
        lead="Browse through a variety of our framing projects to get a glimpse of the different types of frames we offer. From artwork to photographs, we take pride in providing quality framing solutions that enhance and protect your precious memories. Take a look and find the perfect framing inspiration for your cherished pieces."
      />
      <section className="site-section js-animate section-hero-layout1">
        <div className="active-slide">
          <div className="hero-item">
            <div className="hero-image">
              <img
                src={SITE_INFO.galleryHeroImageUrl}
                alt="Explore Our Frame Work in Detail at Mystudio52"
                loading="eager"
              />
            </div>
            <div className="hero-content">
              <div>
                <div className="hero-text">
                  <h1>Explore Our Frame Work in Detail</h1>
                </div>
                <div className="hero-text delayed">
                  <h2>
                    Quality framing solutions that enhance and protect your
                    precious memories — find the perfect inspiration for your
                    cherished pieces.
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <BentoGallery />
      <CtaBand
        heading="Follow Our Instagram · @Mystudio52"
        subtext="Stay up-to-date with our latest framing projects and explore an ever-growing collection of our work on Instagram. Discover a diverse array of beautifully framed artworks, photographs, and more."
      />
      <SocialIconsBar />
    </>
  );
}
