"use client";

import { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { REVIEWS, ReviewItem } from "@/data/siteData";
import { GoogleBadgeIcon, StarRow } from "./Icons";

export function ReviewsGridSection({
  eyebrow = "Hear from our happy clients",
  heading = "Customer Reviews",
  showCta = true,
  limit,
}: {
  eyebrow?: string;
  heading?: string;
  showCta?: boolean;
  limit?: number;
}) {
  const [selectedReview, setSelectedReview] = useState<ReviewItem | null>(null);
  const displayed = limit ? REVIEWS.slice(0, limit) : REVIEWS;

  return (
    <section className="site-section js-animate page-section section-dynamicreviews-layout3">
      <div className="rev3">
        <div className="rev3-head">
          <div className="rev3-eyebrow-row">
            <span className="rev3-line" />
            <div className="rev3-eyebrow site-section-item-input">{eyebrow}</div>
            <span className="rev3-line" />
          </div>
          <div className="rev3-heading site-section-item-input">
            <h2>{heading}</h2>
          </div>
        </div>

        <div className="rev3-grid items-wrapper">
          {displayed.map((review) => {
            const isLong = review.text.length > 180;
            return (
              <div key={review.id} className="review-card list-group-item js-animate">
                <StarRow rating={review.rating} />
                <p className="rc-quote">{review.text}</p>
                {isLong && (
                  <button
                    type="button"
                    className="rc-more"
                    onClick={() => setSelectedReview(review)}
                  >
                    Read more
                  </button>
                )}
                <div className="rc-footer">
                  {review.profilePhotoUrl ? (
                    <img
                      src={review.profilePhotoUrl}
                      alt={review.authorName}
                      referrerPolicy="no-referrer"
                      className="rc-avatar"
                    />
                  ) : (
                    <div className="rc-avatar rc-avatar-placeholder">
                      {review.authorName.charAt(0)}
                    </div>
                  )}
                  <div className="rc-meta">
                    <p className="rc-author">{review.authorName}</p>
                    <p className="rc-detail">
                      {review.relativePublishTimeDescription}
                    </p>
                  </div>
                  <GoogleBadgeIcon />
                </div>
              </div>
            );
          })}
        </div>

        {showCta && (
          <div className="rev3-cta list-group-item js-animate">
            <Link
              href="/reviews"
              className="te-button"
              style={{
                background: "transparent",
                color: "#000000",
                border: "1px solid #000000",
              }}
            >
              Read Reviews
            </Link>
          </div>
        )}
      </div>

      {selectedReview && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedReview(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
            zIndex: 2000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
          }}
        >
          <div
            className="rc-modal"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#ffffff",
              maxWidth: 560,
              width: "100%",
              padding: 32,
              position: "relative",
              border: "1px solid #e8e4dc",
            }}
          >
            <button
              type="button"
              aria-label="Close review"
              onClick={() => setSelectedReview(null)}
              style={{
                position: "absolute",
                top: 16,
                right: 16,
                background: "transparent",
                border: 0,
                cursor: "pointer",
                color: "#1b1b19",
              }}
            >
              <X size={20} />
            </button>
            <StarRow rating={selectedReview.rating} />
            <p
              className="rc-modal-quote"
              style={{
                color: "#1b1b19",
                fontSize: 17,
                lineHeight: 1.7,
                margin: "0 0 8px",
              }}
            >
              {selectedReview.text}
            </p>
            <div className="rc-footer" style={{ marginTop: 22 }}>
              {selectedReview.profilePhotoUrl && (
                <img
                  src={selectedReview.profilePhotoUrl}
                  alt={selectedReview.authorName}
                  referrerPolicy="no-referrer"
                  className="rc-avatar"
                />
              )}
              <div>
                <p className="rc-author">{selectedReview.authorName}</p>
                <p className="rc-detail">
                  {selectedReview.relativePublishTimeDescription}
                </p>
              </div>
              <GoogleBadgeIcon />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
