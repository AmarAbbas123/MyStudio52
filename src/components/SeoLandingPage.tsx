"use client";

import { useState } from "react";
import Link from "next/link";
import { Award, ChevronDown, ChevronLeft, ChevronRight, Mail, MapPin, Phone, X } from "lucide-react";
import { HERO_TRUST_AVATARS, SITE_INFO } from "@/data/siteData";
import { StarRow } from "./Icons";
import ContactBarStrip from "./ContactBarStrip";

interface SeoSection {
  id: string;
  type: string;
  layout: string;
  background?: string;
  content: Record<string, unknown>;
  items: Array<Record<string, unknown>>;
}

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, "").trim();
}

const OTHER_SEO_LINKS = [
  {
    label: "Custom Framing in Newcastle Upon Tyne",
    href: "/custom-framing-in-newcastle-upon-tyne",
  },
  {
    label: "Art Mounting in Newcastle Upon Tyne",
    href: "/art-mounting-in-newcastle-upon-tyne",
  },
  {
    label: "Canvas Stretching in Newcastle Upon Tyne",
    href: "/canvas-stretching-in-newcastle-upon-tyne",
  },
];

export default function SeoLandingPage({ sections }: { sections: SeoSection[] }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const heroSec = sections.find(
    (s) => s.type === "contactform" && s.layout === "layout3"
  );
  const textImageSecs = sections.filter((s) => s.type === "textimage");
  const faqSec = sections.find((s) => s.type === "accordion");
  const gallerySec = sections.find((s) => s.type === "gallery");
  const textBlocks = sections.filter((s) => s.type === "textblock");

  const heroTitle = stripTags((heroSec?.content.heading as string) || "");
  const heroCopy = stripTags((heroSec?.content.content as string) || "");
  const heroImage =
    (heroSec?.content.image as string) || SITE_INFO.heroImageUrl;

  const firstSplit = textImageSecs[0];
  const secondSplit = textImageSecs[1];
  const galleryItems = (gallerySec?.items || []).slice(0, 5);

  // Separate address block from editorial text blocks
  const editorialBlocks = textBlocks.filter(
    (tb) => !((tb.content.content as string) || "").includes("<address")
  );
  const mainArticleBlocks = editorialBlocks.filter(
    (tb) => !((tb.content.content as string) || "").includes("Other services")
  );

  return (
    <>
      {/* 1. Editorial Hero Banner matching homepage design */}
      <section className="site-section js-animate page-section section-hero">
        <div className="section-hero-layout4">
          <div className="hero-banner-layout items-wrapper">
            <div className="hero-banner list-group-item js-animate">
              <div className="responsive-image hero-banner-image">
                <img
                  src={heroImage}
                  alt={heroTitle}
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
                      Newcastle Upon Tyne · Bespoke Framing
                    </div>
                  </div>

                  <div className="hero-heading site-section-item-input">
                    <h1>{heroTitle}</h1>
                  </div>

                  <div className="hero-sub site-section-item-input">
                    <p>{heroCopy}</p>
                  </div>

                  <div className="hero-banner-buttons">
                    <div className="wbs-row">
                      <Link
                        href="/contact"
                        className="te-button"
                        style={{ background: "#000000", color: "#ffffff" }}
                      >
                        Get in touch
                      </Link>
                      <Link
                        href="/our-work"
                        className="te-button"
                        style={{
                          background: "transparent",
                          color: "#ffffff",
                          border: "1px solid #ffffff",
                        }}
                      >
                        View Our Work
                      </Link>
                    </div>
                  </div>

                  <div className="hero-banner-trust">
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
                      <StarRow
                        rating={5}
                        className="hero-stars"
                        starClass="star"
                      />
                      <p className="hero-trust-label">4.8/5 · 104+ reviews</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Contact Strip (#404040) */}
      <ContactBarStrip />

      {/* 3. First Editorial Split (#ffffff) */}
      {firstSplit && (
        <section
          className="site-section js-animate page-section section-textimage-layout4"
          style={{ background: "#ffffff" }}
        >
          <div className="wcu">
            <div className="wcu-grid">
              <div className="wcu-media">
                <div className="wcu-frame">
                  <img
                    src={
                      (firstSplit.content.image as string) ||
                      SITE_INFO.whyChooseUsImageUrl
                    }
                    alt={
                      (firstSplit.content.imgAltText as string) || heroTitle
                    }
                    loading="lazy"
                  />
                </div>
                <div className="wcu-promise">
                  <div className="wcu-promise-head">
                    <Award size={18} strokeWidth={1.8} />
                    <div className="wcu-promise-label site-section-item-input">
                      Our promise
                    </div>
                  </div>
                  <div className="wcu-promise-text site-section-item-input">
                    Over 40 years of craftsmanship.
                  </div>
                </div>
              </div>

              <div className="wcu-content">
                <div className="wcu-eyebrow-row">
                  <span className="wcu-line" />
                  <div className="wcu-eyebrow site-section-item-input">
                    Tailored Craftsmanship
                  </div>
                </div>

                <div className="wcu-heading site-section-item-input">
                  <h2>
                    {stripTags((firstSplit.content.heading as string) || "")}
                  </h2>
                </div>

                <div className="wcu-lead site-section-item-input">
                  <p>
                    {stripTags((firstSplit.content.content as string) || "")}
                  </p>
                </div>

                <div style={{ marginTop: 28 }}>
                  <Link
                    href="/contact"
                    className="te-button"
                    style={{
                      background: "transparent",
                      color: "#1B1B19",
                      border: "1px solid #1B1B19",
                    }}
                  >
                    Request a free quote
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. Second Editorial Split (#f4f3f0, reversed) */}
      {secondSplit && (
        <section
          className="site-section js-animate page-section section-textimage-layout4"
          style={{ background: "#f4f3f0" }}
        >
          <div className="wcu">
            <div className="wcu-grid">
              <div className="wcu-content">
                <div className="wcu-eyebrow-row">
                  <span className="wcu-line" />
                  <div className="wcu-eyebrow site-section-item-input">
                    Serving Newcastle Upon Tyne
                  </div>
                </div>

                <div className="wcu-heading site-section-item-input">
                  <h2>
                    {stripTags((secondSplit.content.heading as string) || "")}
                  </h2>
                </div>

                <div className="wcu-lead site-section-item-input">
                  <p>
                    {stripTags((secondSplit.content.content as string) || "")}
                  </p>
                </div>

                <div style={{ marginTop: 28 }}>
                  <Link
                    href="/services"
                    className="te-button"
                    style={{ background: "#000000", color: "#ffffff" }}
                  >
                    Explore all services
                  </Link>
                </div>
              </div>

              <div className="wcu-media">
                <div className="wcu-frame">
                  <img
                    src={
                      (secondSplit.content.image as string) ||
                      SITE_INFO.heroImageUrl
                    }
                    alt={
                      (secondSplit.content.imgAltText as string) || heroTitle
                    }
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. 5-Photo Editorial Gallery Grid (#ffffff) */}
      {galleryItems.length > 0 && (
        <section className="site-section js-animate page-section seo-gallery-band">
          <div className="seo-band-inner">
            <div className="services5-head">
              <div className="services5-head-text">
                <div className="services5-eyebrow site-section-item-input">
                  Our work
                </div>
                <div className="services5-heading site-section-item-input">
                  <h2>Recent Framing Projects</h2>
                </div>
              </div>
              <div className="services5-btn-wrap">
                <Link
                  href="/our-work"
                  className="te-button"
                  style={{
                    background: "transparent",
                    color: "#1B1B19",
                    border: "1px solid #1B1B19",
                  }}
                >
                  View Our Work
                </Link>
              </div>
            </div>

            <div className="seo-mosaic items-wrapper">
              {galleryItems.map((item, idx) => (
                <div
                  key={idx}
                  className="seo-mosaic-item list-group-item js-animate"
                >
                  <div
                    className="gbento-frame"
                    role="button"
                    tabIndex={0}
                    aria-label={`View gallery image ${idx + 1}`}
                    onClick={() => setLightboxIdx(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setLightboxIdx(idx);
                      }
                    }}
                  >
                    <img
                      src={
                        (item.image as string) || SITE_INFO.whyChooseUsImageUrl
                      }
                      alt={
                        (item.imgAltText as string) ||
                        `Framing project ${idx + 1}`
                      }
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Editorial FAQs (#f4f3f0) */}
      {faqSec && (
        <section className="site-section js-animate page-section seo-faq-band">
          <div className="seo-band-inner">
            <div className="rev3-head">
              <div className="rev3-eyebrow-row">
                <span className="rev3-line" />
                <div className="rev3-eyebrow site-section-item-input">FAQs</div>
                <span className="rev3-line" />
              </div>
              <div className="rev3-heading site-section-item-input">
                <h2>Frequently Asked Questions</h2>
              </div>
            </div>

            <div className="seo-faq-list items-wrapper">
              {faqSec.items.map((item, idx) => {
                const contentObj = item.content as
                  | { title?: string; content?: string }
                  | undefined;
                const question = stripTags(
                  (item.title as string) || contentObj?.title || ""
                );
                const answerHtml =
                  typeof item.content === "string"
                    ? item.content
                    : contentObj?.content || "";
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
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
                      <span className="seo-faq-q">{question}</span>
                      <ChevronDown size={20} className="seo-faq-chev" />
                    </button>
                    {isOpen && (
                      <div
                        className="seo-faq-body"
                        dangerouslySetInnerHTML={{ __html: answerHtml }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 7. Local Newcastle Editorial Guide & Service Info (#ffffff) */}
      <section className="site-section js-animate page-section seo-article-band">
        <div className="seo-band-inner">
          <div className="seo-article-grid">
            <div className="seo-article-main">
              <div className="wcu-eyebrow-row">
                <span className="wcu-line" />
                <div className="wcu-eyebrow site-section-item-input">
                  Local Expertise
                </div>
              </div>
              {mainArticleBlocks.map((tb) => (
                <div
                  key={tb.id}
                  className="seo-prose site-section-item-input"
                  dangerouslySetInnerHTML={{
                    __html: (tb.content.content as string) || "",
                  }}
                />
              ))}
            </div>

            <aside className="seo-article-aside">
              <div className="seo-aside-card">
                <div className="seo-aside-eyebrow">Workshop Details</div>
                <h3>Team Valley Picture Framing</h3>
                <p className="seo-aside-sub">
                  Serving Newcastle Upon Tyne and surrounding areas
                </p>

                <ul className="seo-aside-contact">
                  <li>
                    <Phone size={16} />
                    <a
                      href={SITE_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {SITE_INFO.phone}
                    </a>
                  </li>
                  <li>
                    <Mail size={16} />
                    <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
                  </li>
                  <li>
                    <MapPin size={16} />
                    <span>{SITE_INFO.address}</span>
                  </li>
                </ul>

                <div className="seo-aside-divider" />

                <div className="seo-aside-eyebrow">Other Services</div>
                <ul className="seo-aside-links">
                  {OTHER_SEO_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for gallery preview */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.88)",
            zIndex: 2100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
          }}
        >
          <button
            type="button"
            aria-label="Close preview"
            onClick={() => setLightboxIdx(null)}
            style={{
              position: "absolute",
              top: 20,
              right: 20,
              background: "rgba(255,255,255,0.12)",
              border: 0,
              color: "#fff",
              borderRadius: "50%",
              width: 44,
              height: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <X size={22} />
          </button>
          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(
                (lightboxIdx - 1 + galleryItems.length) % galleryItems.length
              );
            }}
            style={{
              position: "absolute",
              left: 16,
              background: "rgba(255,255,255,0.12)",
              border: 0,
              color: "#fff",
              borderRadius: "50%",
              width: 44,
              height: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <ChevronLeft size={24} />
          </button>
          <img
            src={
              (galleryItems[lightboxIdx].image as string) ||
              SITE_INFO.whyChooseUsImageUrl
            }
            alt={
              (galleryItems[lightboxIdx].imgAltText as string) ||
              "Framing preview"
            }
            onClick={(e) => e.stopPropagation()}
            style={{
              maxHeight: "86vh",
              maxWidth: "86vw",
              objectFit: "contain",
            }}
          />
          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % galleryItems.length);
            }}
            style={{
              position: "absolute",
              right: 16,
              background: "rgba(255,255,255,0.12)",
              border: 0,
              color: "#fff",
              borderRadius: "50%",
              width: 44,
              height: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </>
  );
}
