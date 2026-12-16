import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import BentoGallery from "@/components/BentoGallery";
import CtaBand from "@/components/CtaBand";
import { SITE_INFO } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore our stunning gallery of bespoke picture framing projects, showcasing our craftsmanship and creativity.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Gallery"
        title="Inspiring Designs"
        lead="Explore our stunning gallery of bespoke picture framing projects, showcasing our craftsmanship and creativity."
      />
      <section className="site-section js-animate section-hero-layout1">
        <div className="active-slide">
          <div className="hero-item">
            <div className="hero-image">
              <img
                src={SITE_INFO.galleryHeroImageUrl}
                alt="Craftsmanship for every corner of home"
                loading="eager"
              />
            </div>
            <div className="hero-content">
              <div>
                <div className="hero-text">
                  <h1>Craftsmanship for every corner of home.</h1>
                </div>
                <div className="hero-text delayed">
                  <h2>
                    Trusted local trades and meticulous home services — on time,
                    on budget, immaculately finished.
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <BentoGallery />
      <CtaBand
        heading="Ready to Transform Your Art?"
        subtext="Contact us today to discuss your framing needs and see how we can help."
      />
    </>
  );
}
