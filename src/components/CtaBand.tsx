import Link from "next/link";
import { SITE_INFO } from "@/data/siteData";

export default function CtaBand({
  heading,
  subtext,
}: {
  heading: string;
  subtext: string;
}) {
  return (
    <section className="site-section js-animate page-section section-ctaband-layout1">
      <div className="ctaband">
        <div className="ctaband-inner">
          <div className="ctaband-text">
            <div className="ctaband-heading site-section-item-input">
              <h2>{heading}</h2>
            </div>
            <div className="ctaband-sub site-section-item-input">
              <p>{subtext}</p>
            </div>
          </div>

          <div className="ctaband-buttons">
            <div className="wbs-row">
              <Link
                href="/contact"
                className="te-button"
                style={{ background: "#ffffff", color: "#1B1B19" }}
              >
                Get in touch
              </Link>
              <a
                href={SITE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="te-button"
                style={{
                  background: "transparent",
                  color: "#ffffff",
                  border: "1px solid #ffffff",
                }}
              >
                Call us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
