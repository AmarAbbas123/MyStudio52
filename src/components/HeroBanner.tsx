import Link from "next/link";
import { HERO_TRUST_AVATARS, SITE_INFO } from "@/data/siteData";
import { StarRow } from "./Icons";

export default function HeroBanner() {
  return (
    <section className="site-section js-animate page-section section-hero">
      <div className="section-hero-layout4">
        <div className="hero-banner-layout items-wrapper">
          <div className="hero-banner list-group-item js-animate">
            <div className="responsive-image hero-banner-image">
              <img
                src={SITE_INFO.heroImageUrl}
                alt="Expert Custom Framing Services"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div className="hero-banner-scrim" />
            <div className="hero-banner-inner">
              <div className="hero-banner-content">
                <div className="hero-eyebrow-row">
                  <span className="hero-line" />
                  <div className="hero-eyebrow site-section-item-input">
                    Based in Newcastle Upon Tyne
                  </div>
                </div>

                <div className="hero-heading site-section-item-input">
                  <h1>Expert Custom Framing Services</h1>
                </div>

                <div className="hero-sub site-section-item-input">
                  <p>
                    At Team Valley Picture Framing, we offer high-quality
                    bespoke framing solutions that enhance your treasured
                    artworks and memorabilia. With over 40 years of experience,
                    our expert craftsmanship ensures every piece is beautifully
                    framed to last.
                  </p>
                </div>

                <div className="hero-banner-buttons site-section-item-input">
                  <div className="wbs-row">
                    <Link
                      href="/contact"
                      className="te-button"
                      style={{ background: "#000000", color: "#ffffff" }}
                    >
                      Get in touch
                    </Link>
                    <Link
                      href="/services"
                      className="te-button"
                      style={{
                        background: "transparent",
                        color: "#ffffff",
                        border: "1px solid #ffffff",
                      }}
                    >
                      Services
                    </Link>
                  </div>
                </div>

                <div className="hero-banner-trust site-section-item-input">
                  <div className="hero-avatars">
                    {HERO_TRUST_AVATARS.map((person) => (
                      <img
                        key={person.name}
                        src={person.url}
                        alt={person.name}
                        referrerPolicy="no-referrer"
                        className="hero-avatar"
                      />
                    ))}
                  </div>
                  <div className="hero-trust-detail">
                    <StarRow rating={5} className="hero-stars" starClass="star" />
                    <p className="hero-trust-label">4.8/5 · 104+ reviews</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
