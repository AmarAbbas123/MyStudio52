"use client";

import { useState } from "react";
import Link from "next/link";
import { Award, Check, ChevronDown } from "lucide-react";
import {
  SERVICES,
  ServiceDetailData,
  ServiceItem,
} from "@/data/siteData";
import PageHeader from "./PageHeader";
import CtaBand from "./CtaBand";
import ContactFormDark from "./ContactFormDark";
import { ServiceGlyph } from "./Icons";

export default function ServiceDetailView({
  service,
  detail,
}: {
  service: ServiceItem;
  detail: ServiceDetailData;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const otherServices = SERVICES.filter((s) => s.id !== service.id);

  return (
    <>
      <PageHeader
        eyebrow={`Service ${service.number} · Mystudio52 Arbroath`}
        title={service.title}
        lead={service.description}
      />

      {/* Split Editorial Showcase (#ffffff) */}
      <section
        className="site-section js-animate page-section section-textimage-layout4"
        style={{ background: "#ffffff" }}
      >
        <div className="wcu">
          <div className="wcu-grid">
            <div className="wcu-media list-group-item js-animate">
              <div className="wcu-frame">
                <img src={service.image} alt={service.title} loading="lazy" />
              </div>

              <div className="wcu-promise">
                <div className="wcu-promise-head">
                  <Award size={18} strokeWidth={1.8} />
                  <div className="wcu-promise-label site-section-item-input">
                    Our standard
                  </div>
                </div>
                <div className="wcu-promise-text site-section-item-input">
                  {detail.promiseText}
                </div>
              </div>
            </div>

            <div className="wcu-content">
              <div className="wcu-eyebrow-row">
                <span className="wcu-line" />
                <div className="wcu-eyebrow site-section-item-input">
                  {detail.eyebrow}
                </div>
              </div>

              <div className="wcu-heading site-section-item-input">
                <h2>{detail.splitHeading}</h2>
              </div>

              <div className="wcu-lead site-section-item-input">
                {detail.paragraphs.map((p, idx) => (
                  <p key={idx} style={idx > 0 ? { marginTop: 14 } : undefined}>
                    {p}
                  </p>
                ))}
              </div>

              <div className="wcu-features items-wrapper">
                {service.features.map((feat) => (
                  <div
                    key={feat}
                    className="wcu-feature list-group-item js-animate"
                  >
                    <span className="wcu-feature-ico">
                      <Check size={20} strokeWidth={1.8} />
                    </span>
                    <div className="wcu-feature-body">
                      <div className="wcu-feature-title site-section-item-input">
                        {feat}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="wcu-stats items-wrapper">
                {detail.stats.map((st) => (
                  <div
                    key={st.label}
                    className="wcu-stat list-group-item js-animate"
                  >
                    <div className="wcu-stat-num site-section-item-input">
                      {st.value}
                    </div>
                    <div className="wcu-stat-label site-section-item-input">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Specifications & Options (#f4f3f0) */}
      <section className="site-section js-animate page-section section-servicesimages-layout5">
        <div className="services5">
          <div className="services5-head">
            <div className="services5-head-text">
              <div className="services5-eyebrow site-section-item-input">
                {detail.optionsEyebrow}
              </div>
              <div className="services5-heading site-section-item-input">
                <h2>{detail.optionsHeading}</h2>
              </div>
            </div>

            <div className="services5-btn-wrap site-section-item-input">
              <Link
                href="/contact"
                className="te-button"
                style={{
                  background: "transparent",
                  color: "#1B1B19",
                  border: "1px solid #1B1B19",
                }}
              >
                Request a Quote
              </Link>
            </div>
          </div>

          <div className="services5-grid-items items-wrapper">
            {detail.specs.map((spec) => (
              <article
                key={spec.number}
                className="service-card list-group-item js-animate"
              >
                <div className="sc-body">
                  <div className="sc-top">
                    <span className="sc-num">{spec.number}</span>
                    <span className="sc-icon">
                      <ServiceGlyph name={service.icon} size={24} />
                    </span>
                  </div>
                  <div className="sc-title site-section-item-input">
                    <h3>{spec.title}</h3>
                  </div>
                  <div className="sc-desc site-section-item-input">
                    <p>{spec.description}</p>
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
        </div>
      </section>

      {/* Other Framing Services Links (#ffffff) */}
      <section
        className="site-section js-animate page-section section-servicesimages-layout5"
        style={{ background: "#ffffff" }}
      >
        <div className="services5">
          <div className="services5-head">
            <div className="services5-head-text">
              <div className="services5-eyebrow site-section-item-input">
                Explore All Services
              </div>
              <div className="services5-heading site-section-item-input">
                <h2>More Framing Services</h2>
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
                All Services
              </Link>
            </div>
          </div>

          <div className="seo-other-links items-wrapper">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                href={other.link}
                className="seo-other-link list-group-item js-animate"
              >
                <span>{other.title}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQs (#f4f3f0 editorial accordion matching all pages) */}
      <section className="site-section js-animate page-section seo-faq-band">
        <div className="seo-band-inner">
          <div className="rev3-head">
            <div className="rev3-eyebrow-row">
              <span className="rev3-line" />
              <div className="rev3-eyebrow site-section-item-input">FAQs</div>
              <span className="rev3-line" />
            </div>
            <div className="rev3-heading site-section-item-input">
              <h2>Common Questions</h2>
            </div>
          </div>

          <div className="seo-faq-list items-wrapper">
            {detail.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className={`seo-faq-card list-group-item js-animate ${
                    isOpen ? "is-open" : ""
                  }`}
                >
                  <button
                    type="button"
                    className="seo-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span className="seo-faq-num">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="seo-faq-q">{faq.question}</span>
                    <ChevronDown
                      size={20}
                      strokeWidth={1.75}
                      className="seo-faq-chev"
                    />
                  </button>
                  {isOpen && (
                    <div className="seo-faq-body">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Request a Framing Quote Today"
        subtext="Bring your project to 12 Princes St, Arbroath for personalised advice, or send us a message to get started."
      />

      <ContactFormDark />
    </>
  );
}
