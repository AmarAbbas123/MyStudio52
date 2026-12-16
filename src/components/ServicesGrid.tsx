import Link from "next/link";
import { SERVICES } from "@/data/siteData";
import { ServiceGlyph } from "./Icons";

export default function ServicesGrid() {
  return (
    <section className="site-section js-animate page-section section-servicesimages-layout5">
      <div className="services5">
        <div className="services5-head">
          <div className="services5-head-text">
            <div className="services5-eyebrow site-section-item-input">
              Services We Offer
            </div>
            <div className="services5-heading site-section-item-input">
              <h2>Bespoke Framing &amp; Craftsmanship</h2>
            </div>
          </div>

          <div className="services5-btn-wrap site-section-item-input">
            <Link
              href="/services"
              className="te-button"
              style={{
                background: "transparent",
                color: "#1B1B19",
                border: "1px solid #1B1B19",
              }}
            >
              View Services
            </Link>
          </div>
        </div>

        <div className="services5-grid-items items-wrapper">
          {SERVICES.map((service) => (
            <article key={service.id} className="service-card list-group-item js-animate">
              <Link
                href={service.link}
                className="overlay-link"
                aria-label={service.title}
              />
              <div className="sc-image">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                />
              </div>
              <div className="sc-body">
                <div className="sc-top">
                  <span className="sc-num">{service.number}</span>
                  <span className="sc-icon">
                    <ServiceGlyph name={service.icon} size={26} />
                  </span>
                </div>
                <div className="sc-title site-section-item-input">
                  <h3>{service.title}</h3>
                </div>
                <div className="sc-desc site-section-item-input">
                  <p>{service.description}</p>
                </div>
                <div className="sc-cta">
                  <Link
                    href="/contact"
                    className="te-button"
                    style={{
                      background: "transparent",
                      color: "#1B1B19",
                      border: "1px solid #1B1B19",
                    }}
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
