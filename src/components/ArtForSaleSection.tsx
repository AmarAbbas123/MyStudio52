import Link from "next/link";
import { ART_FOR_SALE } from "@/data/siteData";

export default function ArtForSaleSection() {
  return (
    <section className="site-section js-animate page-section section-dynamicreviews-layout3">
      <div className="rev3">
        <div className="rev3-head" style={{ maxWidth: 740 }}>
          <div className="rev3-eyebrow-row">
            <span className="rev3-line" />
            <div className="rev3-eyebrow site-section-item-input">
              Curated Collection · Local &amp; Global Delivery
            </div>
            <span className="rev3-line" />
          </div>
          <div className="rev3-heading site-section-item-input">
            <h2>Art for Sale</h2>
          </div>
          <div
            className="site-section-item-input"
            style={{
              color: "#6b655c",
              fontSize: 15,
              lineHeight: 1.65,
              marginTop: 16,
            }}
          >
            <p>
              Throughout the development of our business we have collected prints
              and a selection of photographs that we have framed and are now
              able to sell. Please call for specific details (artist, pricing,
              size). Delivery and collection locally within a 30-mile radius,
              international by UPS or FedEx.
            </p>
          </div>
        </div>

        <div className="rev3-grid items-wrapper">
          {ART_FOR_SALE.map((art, index) => (
            <article key={art.id} className="service-card list-group-item js-animate">
              <div className="sc-image">
                <img src={art.image} alt={art.title} loading="lazy" />
              </div>
              <div className="sc-body">
                <div className="sc-top">
                  <span className="sc-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    style={{
                      color: "#6b655c",
                      fontSize: 11,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      fontWeight: 500,
                    }}
                  >
                    {art.tag}
                  </span>
                </div>
                <div className="sc-title site-section-item-input">
                  <h3>{art.title}</h3>
                </div>
                <div className="sc-desc site-section-item-input">
                  <p>{art.details}</p>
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
                    Enquire Now
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="rev3-cta list-group-item js-animate">
          <Link
            href="/our-work"
            className="te-button"
            style={{
              background: "transparent",
              color: "#000000",
              border: "1px solid #000000",
            }}
          >
            View Our Work
          </Link>
        </div>
      </div>
    </section>
  );
}
