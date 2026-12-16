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
                alt="Framing and Protecting your Treasured Artwork & Memories"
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
                    Based in Arbroath · 12 Princes St
                  </div>
                </div>

                <div className="hero-heading site-section-item-input">
                  <h1 style={{ fontSize: "clamp(38px, 4.8vw, 66px)" }}>
                    Framing and Protecting your Treasured Artwork &amp; Memories
                  </h1>
                </div>

                <div className="hero-sub site-section-item-input">
                  <p>
                    At Mystudio52, we offer bespoke solutions in framing all
                    types of art, including photographs, posters, original
                    canvas oil paintings, needlework and football memorabilia.
                    We treat every piece with the utmost care and attention it
                    deserves.
                  </p>
                </div>

                <div className="hero-banner-buttons site-section-item-input">
                  <div className="wbs-row">
                    <Link
                      href="/contact"
                      className="te-button"
                      style={{ background: "#000000", color: "#ffffff" }}
                    >
                      Get a Quote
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
                      Our Services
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
                    <p className="hero-trust-label">
                      8+ Years Experience · Conservation Standards
                    </p>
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
