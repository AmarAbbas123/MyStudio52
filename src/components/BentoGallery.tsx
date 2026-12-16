"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/siteData";

export default function BentoGallery() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <section className="site-section js-animate page-section section-gallery-layout5">
      <div className="gal5">
        <div className="gal5-body">
          <div className="gal5-grid-items items-wrapper">
            {GALLERY_ITEMS.map((item, idx) => (
              <div key={item.id} className="gallery-bento-item list-group-item js-animate">
                <div
                  className="gbento-frame"
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${item.alt}`}
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIdx(idx);
                    }
                  }}
                >
                  <img src={item.src} alt={item.alt} loading="lazy" />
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
            aria-label="Close image preview"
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
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIdx(
                (activeIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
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
            src={GALLERY_ITEMS[activeIdx].src}
            alt={GALLERY_ITEMS[activeIdx].alt}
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
              setActiveIdx((activeIdx + 1) % GALLERY_ITEMS.length);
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
