"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { ChevronDown, ChevronLeft, ChevronRight, Mail, Phone, X } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";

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

function LandingHeroForm({ section }: { section: SeoSection }) {
  const [sent, setSent] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const [err, setErr] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (captcha.trim() !== "14") {
      setErr("Please enter 14 (6 + 8).");
      return;
    }
    setErr("");
    setSent(true);
  }

  return (
    <section className="site-section js-animate page-section section-contactform">
      <div className="section-contactform-layout3">
        <div className="landing-form">
          <div className="responsive-image contact-background">
            <img
              src={(section.content.image as string) || SITE_INFO.heroImageUrl}
              alt={stripTags((section.content.heading as string) || "Framing")}
            />
          </div>
          <div className="two-columns form-layout3-wrapper">
            <div className="form-layout3-content col">
              <div
                className="site-section-item-input"
                dangerouslySetInnerHTML={{
                  __html: (section.content.heading as string) || "",
                }}
              />
              <div
                className="site-section-item-input"
                dangerouslySetInnerHTML={{
                  __html: (section.content.content as string) || "",
                }}
              />
            </div>

            <div className="col form-wrapper">
              {sent ? (
                <div
                  style={{
                    background: "hsla(0,0%,100%,.85)",
                    borderRadius: 10,
                    padding: 28,
                    textAlign: "center",
                  }}
                >
                  <h3 style={{ marginBottom: 8 }}>Enquiry Sent</h3>
                  <p style={{ color: "#3a3733" }}>
                    Thanks for contacting {SITE_INFO.name}. We will reply shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit}>
                  <div className="two-columns">
                    <div className="col">
                      <input required type="text" placeholder="First Name" />
                    </div>
                    <div className="col">
                      <input type="text" placeholder="Last Name" />
                    </div>
                  </div>
                  <div className="two-columns">
                    <div className="col">
                      <input required type="email" placeholder="Email Address" />
                    </div>
                    <div className="col">
                      <input required type="tel" placeholder="Phone Number" />
                    </div>
                  </div>
                  <textarea rows={3} placeholder="Enter your message" />
                  <div className="input-wrapper captcha">
                    <input
                      required
                      type="number"
                      placeholder="What is 6 + 8?"
                      value={captcha}
                      onChange={(e) => setCaptcha(e.target.value)}
                    />
                  </div>
                  {err && (
                    <p style={{ color: "#b91c1c", fontSize: 12, margin: "4px 5px" }}>
                      {err}
                    </p>
                  )}
                  <div className="send-enquiry">
                    <p className="site-form-privacy-notice">
                      {SITE_INFO.name} will only use these details to reply to
                      your enquiry. <Link href="/privacy-policy">Privacy policy</Link>
                    </p>
                    <button type="submit" className="btn">
                      Send Enquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqAccordion({ section }: { section: SeoSection }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  return (
    <section
      className="site-section js-animate page-section section-accordion"
      style={{ background: section.background || "#f7f7f7" }}
    >
      <div className="section-accordion-layout1">
        <div className="padding-tb-large">
          <div className="align-center justify-center border-wrapper">
            <div className="border-decoration border-dark" />
            <div className="site-section-item-input has-decoration">
              <h2>FAQs</h2>
            </div>
            <div className="border-decoration border-dark" />
          </div>
          <div className="centered">
            <div className="site-section-item-input">
              <h3>Frequently Asked Questions</h3>
            </div>
          </div>
          <div className="container">
            <div className="margin-tb-large">
              <div className="items-wrapper">
                {section.items.map((item, idx) => {
                  const contentObj = item.content as
                    | { title?: string; content?: string }
                    | undefined;
                  const titleHtml =
                    (item.title as string) || contentObj?.title || "";
                  const bodyHtml =
                    typeof item.content === "string"
                      ? item.content
                      : contentObj?.content || "";
                  const isOpen = openIdx === idx;
                  return (
                    <div
                      key={idx}
                      className={`accordion-item list-group-item js-animate ${
                        isOpen ? "is-active" : ""
                      }`}
                    >
                      <button
                        type="button"
                        className="accordion-heading"
                        onClick={() => setOpenIdx(isOpen ? null : idx)}
                      >
                        <span
                          className="site-section-item-input"
                          dangerouslySetInnerHTML={{ __html: titleHtml }}
                        />
                        <ChevronDown
                          size={32}
                          strokeWidth={1.75}
                          className="accordion-arrow"
                        />
                      </button>
                      {isOpen && (
                        <div
                          className="accordion-content"
                          dangerouslySetInnerHTML={{ __html: bodyHtml }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GalleryLayout2({ section }: { section: SeoSection }) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const items = section.items.slice(0, 5);

  return (
    <section
      className="site-section js-animate page-section section-gallery"
      style={{ background: section.background || "#2B2B2B" }}
    >
      <div className="section-gallery-layout2">
        <div className="gallery-wrapper container">
          <div className="items-wrapper">
            {items.map((item, idx) => (
              <div key={idx} className="template-item list-group-item js-animate">
                <div
                  className="gallery-clickable"
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIdx(idx);
                    }
                  }}
                >
                  <div className="responsive-image">
                    <img
                      src={
                        (item.image as string) || SITE_INFO.whyChooseUsImageUrl
                      }
                      alt={(item.imgAltText as string) || `Gallery ${idx + 1}`}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {activeIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveIdx(null)}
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
            onClick={() => setActiveIdx(null)}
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
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIdx((activeIdx - 1 + items.length) % items.length);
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
            src={(items[activeIdx].image as string) || SITE_INFO.whyChooseUsImageUrl}
            alt={(items[activeIdx].imgAltText as string) || "Gallery preview"}
            onClick={(e) => e.stopPropagation()}
            style={{ maxHeight: "86vh", maxWidth: "86vw", objectFit: "contain" }}
          />
          <button
            type="button"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIdx((activeIdx + 1) % items.length);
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
    </section>
  );
}

function DarkBottomForm({ background }: { background?: string }) {
  const [sent, setSent] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const [err, setErr] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (captcha.trim() !== "18") {
      setErr("Please enter 18 (10 + 8).");
      return;
    }
    setErr("");
    setSent(true);
  }

  return (
    <section
      className="site-section js-animate page-section section-contactform"
      style={{ background: background || "#303030" }}
    >
      <div className="section-contactform-layout1">
        <div className="container">
          <div className="align-center justify-center padding-tb-large border-wrapper">
            <div className="border-decoration border-light" />
            <div className="site-section-item-input has-decoration">
              <h2>
                <span style={{ color: "#fff" }}>Get In Touch</span>
              </h2>
            </div>
            <div className="border-decoration border-light" />
          </div>

          <div className="form-wrapper">
            {sent ? (
              <p style={{ textAlign: "center", fontWeight: 600, color: "#fff", padding: "24px 0" }}>
                Thank you! Your enquiry has been received.
              </p>
            ) : (
              <form className="margin-b-medium" onSubmit={onSubmit}>
                <div className="two-columns">
                  <div className="col">
                    <input required type="text" placeholder="First Name" />
                  </div>
                  <div className="col">
                    <input type="text" placeholder="Last Name" />
                  </div>
                </div>
                <div className="two-columns">
                  <div className="col">
                    <input required type="email" placeholder="Email Address" />
                  </div>
                  <div className="col">
                    <input required type="tel" placeholder="Phone Number" />
                  </div>
                </div>
                <textarea rows={4} placeholder="Enter your message" />
                <div className="input-wrapper captcha">
                  <input
                    required
                    type="number"
                    placeholder="What is 10 + 8?"
                    value={captcha}
                    onChange={(e) => setCaptcha(e.target.value)}
                  />
                </div>
                {err && (
                  <p style={{ color: "#fca5a5", fontSize: 12, margin: "4px 5px" }}>
                    {err}
                  </p>
                )}
                <div className="send-enquiry">
                  <p className="site-form-privacy-notice" style={{ color: "#fff" }}>
                    {SITE_INFO.name} will only use these details to reply to your
                    enquiry. <Link href="/privacy-policy">Privacy policy</Link>
                  </p>
                  <button type="submit" className="btn">
                    Send Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function SeoLandingPage({ sections }: { sections: SeoSection[] }) {
  return (
    <div>
      {sections.map((sec) => {
        if (sec.type === "contactform" && sec.layout === "layout3") {
          return <LandingHeroForm key={sec.id} section={sec} />;
        }

        if (
          sec.type === "textimage" &&
          (sec.layout === "layout1" || sec.layout === "layout2")
        ) {
          return (
            <section
              key={sec.id}
              className={`site-section js-animate page-section section-textimage section-textimage-${sec.layout}`}
              style={{ background: sec.background || "#FFF" }}
            >
              <div className="two-columns">
                <div className="col content">
                  <div
                    className="site-section-item-input"
                    dangerouslySetInnerHTML={{
                      __html: (sec.content.heading as string) || "",
                    }}
                  />
                  <div className="p-margin">
                    <div
                      className="site-section-item-input justify-text"
                      dangerouslySetInnerHTML={{
                        __html: (sec.content.content as string) || "",
                      }}
                    />
                  </div>
                </div>
                <div className="col">
                  <div className="responsive-image">
                    <img
                      src={
                        (sec.content.image as string) || SITE_INFO.heroImageUrl
                      }
                      alt={
                        (sec.content.imgAltText as string) || "Framing example"
                      }
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </section>
          );
        }

        if (sec.type === "contactbar" && sec.layout === "layout1") {
          return (
            <section
              key={sec.id}
              className="site-section js-animate page-section section-contactbar layout-layout1"
              style={{ background: sec.background || "#404040" }}
            >
              <div className="section-contactbar-layout1">
                <div className="contact-bar-wrapper">
                  <div className="contact-options">
                    <div className="site-section-item-input">
                      <h3>Contact Us Today!</h3>
                    </div>
                    <div className="contact-triangle" />
                  </div>
                  <div className="contact-options">
                    <div className="align-center">
                      <Mail className="sprite" size={32} strokeWidth={1.75} />
                      <a
                        href={`mailto:${SITE_INFO.email}`}
                        className="site-section-item-input"
                      >
                        {SITE_INFO.email}
                      </a>
                    </div>
                  </div>
                  <div className="contact-options">
                    <Phone className="sprite" size={32} strokeWidth={1.75} />
                    <a
                      href={`tel:${SITE_INFO.phone}`}
                      className="site-section-item-input"
                    >
                      {SITE_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>
            </section>
          );
        }

        if (sec.type === "accordion") {
          return <FaqAccordion key={sec.id} section={sec} />;
        }

        if (sec.type === "gallery" && sec.layout === "layout2") {
          return <GalleryLayout2 key={sec.id} section={sec} />;
        }

        if (sec.type === "textblock") {
          return (
            <section
              key={sec.id}
              className="site-section js-animate page-section section-textblock"
              style={{ background: sec.background || "#ffffff" }}
            >
              <div className="container">
                <div className="section-textblock-layout1">
                  <div
                    className="site-section-item-input"
                    dangerouslySetInnerHTML={{
                      __html: (sec.content.content as string) || "",
                    }}
                  />
                </div>
              </div>
            </section>
          );
        }

        if (sec.type === "contactform" && sec.layout === "layout1") {
          return (
            <DarkBottomForm
              key={sec.id}
              background={sec.background || "#303030"}
            />
          );
        }

        return null;
      })}
    </div>
  );
}
