import Link from "next/link";
import { SERVICES } from "@/data/siteData";
import { ServiceGlyph } from "./Icons";

export default function ServicesAlternating() {
  return (
    <section className="site-section js-animate page-section section-servicesimages-layout6">
      <div className="srows">
        <div className="srows-head">
          <div className="srows-eyebrow-row">
            <span className="srows-line" />
            <div className="srows-eyebrow site-section-item-input">Tailored Framing Options</div>
          </div>
          <div className="srows-heading site-section-item-input">
            <h2>Our Services</h2>
          </div>
        </div>

        <div className="srows-list-items items-wrapper">
          {SERVICES.map((service) => (
            <article key={service.id} className="srow list-group-item js-animate">
              <div className="srow-grid">
                <div className="srow-media">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                  />
                </div>
                <div className="srow-body">
                  <div className="srow-top">
                    <span className="srow-num">{service.number}</span>
                    <span className="srow-rule" />
                    <span className="srow-icon">
                      <ServiceGlyph name={service.icon} size={26} />
                    </span>
                  </div>
                  <div className="srow-title">
                    <h3>{service.title}</h3>
                  </div>
                  <div className="srow-desc">
                    <p>{service.description}</p>
                  </div>
                  <div className="srow-ticks">
                    <ul>
                      {service.features.map((feat) => (
                        <li key={feat}>{feat}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="srow-cta">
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
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
