"use client";

import { useState } from "react";
import Link from "next/link";
import { Award, Check, Frame, X } from "lucide-react";

const FRAME_CATEGORIES = [
  {
    id: "raw-wood",
    number: "01",
    title: "Raw Wood Frames",
    description:
      "Here is a selection of raw wood frames in oak, ash and walnut. Other timbers and shapes available.",
    image:
      "https://mystudio52.com/wp-content/uploads/2024/08/page_26-qhj3iofnu99gyybr1zjm3psoy04rqg6jyl233wz2ko.png",
  },
  {
    id: "painted",
    number: "02",
    title: "Painted Frames",
    description:
      "Here is a selection of painted frames. Other shapes available and in any colour combination.",
    image:
      "https://mystudio52.com/wp-content/uploads/2024/08/page_30-2-qhj3jbxmubp98sg8t6d32eh2l8w4x74o9hefvjtcim.png",
  },
  {
    id: "stained",
    number: "03",
    title: "Stained Frames",
    description:
      "Here is a selection of stained frames. More shapes and colours available.",
    image:
      "https://mystudio52.com/wp-content/uploads/2024/08/page_22-1-qhj3j4ex3r8flhyb5hhok466gxoptebju78bfj5y1o.png",
  },
  {
    id: "tray",
    number: "04",
    title: "Tray Frames",
    description:
      "Here is a selection of tray frames for canvas painting. More colours and shapes available.",
    image:
      "https://mystudio52.com/wp-content/uploads/2024/08/page_18-qhj3igwyoatpbqdr921d5xnfgs3b8v8vl86niegrms.png",
  },
  {
    id: "pre-finished",
    number: "05",
    title: "Pre-Finished Frames",
    description:
      "Here are a selection of pre-finished frames in gold, white gold and silver. More samples available in store.",
    image:
      "https://mystudio52.com/wp-content/uploads/2024/08/page_22-1-qhj3j4ex3r8flhyb5hhok466gxoptebju78bfj5y1o.png",
  },
];

export default function FramesMirrorsContent() {
  const [preview, setPreview] = useState<{ src: string; title: string } | null>(
    null
  );

  return (
    <>
      {/* 1. Intro Split Showcase (#ffffff) */}
      <section
        className="site-section js-animate page-section section-textimage-layout4"
        style={{ background: "#ffffff" }}
      >
        <div className="wcu">
          <div className="wcu-grid">
            <div className="wcu-media list-group-item js-animate">
              <div className="wcu-frame">
                <img
                  src="https://mystudio52.com/wp-content/uploads/2024/08/106799384_3316263978397904_607737543290494553_n.jpg"
                  alt="Explore Our Wide Range of Frames at Mystudio52"
                  loading="lazy"
                />
              </div>

              <div className="wcu-promise">
                <div className="wcu-promise-head">
                  <Award size={18} strokeWidth={1.8} />
                  <div className="wcu-promise-label site-section-item-input">
                    In-store samples
                  </div>
                </div>
                <div className="wcu-promise-text site-section-item-input">
                  More shapes, timbers &amp; samples available in store.
                </div>
              </div>
            </div>

            <div className="wcu-content">
              <div className="wcu-eyebrow-row">
                <span className="wcu-line" />
                <div className="wcu-eyebrow site-section-item-input">
                  Mouldings &amp; Finishes
                </div>
              </div>

              <div className="wcu-heading site-section-item-input">
                <h2>Explore Our Wide Range of Frames</h2>
              </div>

              <div className="wcu-lead site-section-item-input">
                <p>
                  From raw wood mouldings with different timbers and shapes, to
                  painted frames in any shape and color, and stained frames with
                  a variety of timbers and shades, we have a diverse selection
                  to suit your preferences. Additionally, you&apos;ll find
                  hand-finished, gesso and gilded frames, machine gilded frames,
                  tray frames for canvases, and manufactured frames to cater to
                  all your framing needs.
                </p>
                <p style={{ marginTop: 14 }}>
                  Take your time to browse through the images and find the
                  perfect frame for your artwork or photographs.
                </p>
              </div>

              <div className="wcu-stats items-wrapper" style={{ marginTop: 32 }}>
                <div className="wcu-stat list-group-item js-animate">
                  <div className="wcu-stat-num site-section-item-input">
                    Oak &amp; Walnut
                  </div>
                  <div className="wcu-stat-label site-section-item-input">
                    Raw &amp; stained timbers
                  </div>
                </div>
                <div className="wcu-stat list-group-item js-animate">
                  <div className="wcu-stat-num site-section-item-input">
                    Any Colour
                  </div>
                  <div className="wcu-stat-label site-section-item-input">
                    Bespoke painted frames
                  </div>
                </div>
                <div className="wcu-stat list-group-item js-animate">
                  <div className="wcu-stat-num site-section-item-input">
                    Gold &amp; Silver
                  </div>
                  <div className="wcu-stat-label site-section-item-input">
                    Gilded &amp; pre-finished
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Frame Styles Grid (#f4f3f0) */}
      <section className="site-section js-animate page-section section-servicesimages-layout5">
        <div className="services5">
          <div className="services5-head">
            <div className="services5-head-text">
              <div className="services5-eyebrow site-section-item-input">
                Browse Moulding Collections
              </div>
              <div className="services5-heading site-section-item-input">
                <h2>Frame Styles &amp; Sample Sheets</h2>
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
                Get a Quote
              </Link>
            </div>
          </div>

          <div className="services5-grid-items items-wrapper">
            {FRAME_CATEGORIES.map((cat) => (
              <article
                key={cat.id}
                className="service-card list-group-item js-animate"
              >
                <div
                  className="sc-image"
                  style={{ cursor: "zoom-in" }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${cat.title} sample sheet`}
                  onClick={() => setPreview({ src: cat.image, title: cat.title })}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setPreview({ src: cat.image, title: cat.title });
                    }
                  }}
                >
                  <img src={cat.image} alt={cat.title} loading="lazy" />
                </div>
                <div className="sc-body">
                  <div className="sc-top">
                    <span className="sc-num">{cat.number}</span>
                    <span className="sc-icon">
                      <Frame size={24} strokeWidth={1.6} />
                    </span>
                  </div>
                  <div className="sc-title site-section-item-input">
                    <h3>{cat.title}</h3>
                  </div>
                  <div className="sc-desc site-section-item-input">
                    <p>{cat.description}</p>
                  </div>
                  <div className="sc-cta">
                    <button
                      type="button"
                      className="te-button"
                      onClick={() =>
                        setPreview({ src: cat.image, title: cat.title })
                      }
                      style={{
                        background: "transparent",
                        color: "#1B1B19",
                        border: "1px solid #1B1B19",
                      }}
                    >
                      View Samples
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Mirrors Section — Reflect Your Style (#ffffff) */}
      <section
        className="site-section js-animate page-section section-textimage-layout4"
        style={{ background: "#ffffff" }}
      >
        <div className="wcu">
          <div className="wcu-grid">
            <div className="wcu-content">
              <div className="wcu-eyebrow-row">
                <span className="wcu-line" />
                <div className="wcu-eyebrow site-section-item-input">
                  Mirrors
                </div>
              </div>

              <div className="wcu-heading site-section-item-input">
                <h2>Reflect Your Style</h2>
              </div>

              <div className="wcu-lead site-section-item-input">
                <p>
                  At Mystudio52, we offer custom framing for mirrors, providing
                  you with the choice to bring in your own mirror for
                  professional framing or have us provide one from our
                  selection. We tailor the framing to fit any size (within
                  reason) and accommodate your choice of beveled edges.
                  Personalize the look to perfectly suit your decor and taste,
                  and let us bring new life to your mirrors with our precision
                  framing expertise.
                </p>
              </div>

              <div className="wcu-features items-wrapper">
                {[
                  "Bring your own mirror or choose from our store selection",
                  "Custom-fitted framing made to fit any size within reason",
                  "Choice of clean bevelled edges to match your decor",
                  "Available in raw wood, painted, stained, or gilded profiles",
                ].map((pt) => (
                  <div
                    key={pt}
                    className="wcu-feature list-group-item js-animate"
                  >
                    <span className="wcu-feature-ico">
                      <Check size={20} strokeWidth={1.8} />
                    </span>
                    <div className="wcu-feature-body">
                      <div className="wcu-feature-title site-section-item-input">
                        {pt}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="wcu-media list-group-item js-animate">
              <div className="wcu-frame">
                <img
                  src="https://mystudio52.com/wp-content/uploads/2024/08/117672262_3456541361036831_3410074664148916019_n.jpg"
                  alt="Custom framed mirrors at Mystudio52"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {preview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={preview.title}
          onClick={() => setPreview(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.88)",
            zIndex: 2100,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
          }}
        >
          <button
            type="button"
            aria-label="Close sample preview"
            onClick={() => setPreview(null)}
            style={{
              position: "absolute",
              top: 20,
              right: 20,
              background: "rgba(255, 255, 255, 0.12)",
              border: 0,
              color: "#ffffff",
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
          <p
            style={{
              color: "#ffffff",
              fontSize: 16,
              fontWeight: 600,
              marginBottom: 14,
            }}
          >
            {preview.title}
          </p>
          <img
            src={preview.src}
            alt={preview.title}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxHeight: "82vh",
              maxWidth: "90vw",
              objectFit: "contain",
              background: "#ffffff",
            }}
          />
        </div>
      )}
    </>
  );
}
