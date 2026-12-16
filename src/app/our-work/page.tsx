import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import BentoGallery from "@/components/BentoGallery";
import CtaBand from "@/components/CtaBand";
import { SITE_INFO } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore Mystudio52's portfolio of bespoke picture framing projects, memorabilia, needlework, prints, and archival canvas frames.",
};

export default function OurWorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Work"
        title="Bespoke Framing Showcase"
        lead="Explore our collection of bespoke picture framing projects at Mystudio52, showcasing over 8 years of craftsmanship and museum-standard presentation."
      />
      <section className="site-section js-animate section-hero-layout1">
        <div className="active-slide">
          <div className="hero-item">
            <div className="hero-image">
              <img
                src={SITE_INFO.galleryHeroImageUrl}
                alt="Mystudio52 bespoke framed artwork showcase"
                loading="eager"
              />
            </div>
            <div className="hero-content">
              <div>
                <div className="hero-text">
                  <h1>Framing Artwork &amp; Memorabilia With Care.</h1>
                </div>
                <div className="hero-text delayed">
                  <h2>
                    Photographs, posters, original oils, needlework, and signed
                    jerseys — framed to conservation and museum standards.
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
        subtext="Contact us today to discuss your framing needs and see how Mystudio52 can help."
      />
    </>
  );
}
