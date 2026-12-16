import { User } from "lucide-react";
import { REVIEWS } from "@/data/siteData";
import { StarRow } from "./Icons";

export function ReviewsSummary() {
  const breakdown = [
    { stars: "5★", pct: 100 },
    { stars: "4★", pct: 0 },
    { stars: "3★", pct: 0 },
    { stars: "2★", pct: 0 },
    { stars: "1★", pct: 0 },
  ];

  return (
    <section className="site-section js-animate page-section section-dynamicreviews-layout5">
      <div className="revsum">
        <div className="revsum-grid">
          <div className="revsum-text">
            <div className="revsum-eyebrow-row">
              <span className="revsum-line" />
              <div className="revsum-eyebrow site-section-item-input">Reviews</div>
            </div>
            <div className="revsum-heading site-section-item-input">
              <h2>Customer Reviews</h2>
            </div>
            <div className="revsum-lead site-section-item-input">
              <p>
                Discover what our satisfied customers have to say about their
                experience with Team Valley Picture Framing. Quality
                craftsmanship and excellent service are our top priorities.
              </p>
            </div>
            <a href="#all-reviews" className="revsum-write-btn">
              Write a review
            </a>
          </div>

          <div className="revsum-card">
            <div className="revsum-score">5.0</div>
            <StarRow
              rating={5}
              className="revsum-stars"
              starClass="revsum-star"
            />
            <p className="revsum-count">Based on {REVIEWS.length} reviews</p>
            <div className="revsum-bars">
              {breakdown.map((row) => (
                <div key={row.stars} className="revsum-bar-row">
                  <span className="revsum-bar-label">{row.stars}</span>
                  <span className="revsum-bar-track">
                    <span
                      className="revsum-bar-fill"
                      style={{ width: `${row.pct}%` }}
                    />
                  </span>
                  <span className="revsum-bar-pct">{row.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ReviewsSimpleGrid() {
  return (
    <section id="all-reviews" className="site-section js-animate page-section section-dynamicreviews-layout1">
      <div className="border-wrapper">
        <div className="border-decoration" />
        <div className="has-decoration site-section-item-input">Reviews</div>
        <div className="border-decoration" />
      </div>

      <div style={{ textAlign: "center" }} className="site-section-item-input">
        <h2 style={{ fontSize: 32, margin: "8px 0 0" }}>
          What our customers say
        </h2>
      </div>

      <div className="dynamic-reviews-grid items-wrapper">
        {REVIEWS.map((r) => (
          <div key={r.id} className="dynamic-review-item list-group-item js-animate">
            <div className="review-stars">{"★".repeat(r.rating)}</div>
            <p className="review-text">{r.text}</p>
            <div className="review-footer">
              <div className="review-avatar-placeholder">
                <User size={16} />
              </div>
              <strong>{r.authorName}</strong>
            </div>
          </div>
        ))}
      </div>

      <div className="dynamic-reviews-cta">
        <a href="/contact" className="dynamic-reviews-write-btn">
          Write a review
        </a>
      </div>
    </section>
  );
}
