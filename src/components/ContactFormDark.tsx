"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";
import { submitEnquiry } from "@/lib/submitEnquiry";

export default function ContactFormDark() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (captcha.trim() !== "11") {
      setError("Please answer the spam check correctly (1 + 10 = 11).");
      return;
    }
    setError("");
    setSubmitting(true);
    const result = await submitEnquiry({
      source: "Home Enquiry Form",
      name,
      email,
      phone,
      message,
    });
    setSubmitting(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setSent(true);
  }

  return (
    <section className="site-section js-animate page-section section-contactform-layout5">
      <div className="cf5">
        <div className="cf5-grid">
          <div className="cf5-info">
            <div className="cf5-eyebrow-row">
              <span className="cf5-line" />
              <div className="cf5-eyebrow site-section-item-input">Get in touch</div>
            </div>

            <div className="cf5-heading site-section-item-input">
              <h2>Request a Framing Quote Today</h2>
            </div>

            <div className="cf5-lead site-section-item-input">
              <p>
                Ready to frame your art &amp; memories with care and precision?
                Get in touch for personalised advice or a framing quote. Our
                team at Mystudio52 is here to assist you every step of the way.
              </p>
            </div>

            <div className="cf5-methods items-wrapper">
              <div className="cf5-method list-group-item js-animate">
                <span className="cf5-method-ico">
                  <Phone size={18} strokeWidth={1.75} />
                </span>
                <span className="cf5-method-detail">
                  <span className="cf5-method-label">Call</span>
                  <a
                    href={SITE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cf5-method-value"
                  >
                    {SITE_INFO.phone}
                  </a>
                </span>
              </div>

              <div className="cf5-method list-group-item js-animate">
                <span className="cf5-method-ico">
                  <Mail size={18} strokeWidth={1.75} />
                </span>
                <span className="cf5-method-detail">
                  <span className="cf5-method-label">Email</span>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="cf5-method-value"
                  >
                    {SITE_INFO.email}
                  </a>
                </span>
              </div>

              <div className="cf5-method list-group-item js-animate">
                <span className="cf5-method-ico">
                  <MapPin size={18} strokeWidth={1.75} />
                </span>
                <span className="cf5-method-detail">
                  <span className="cf5-method-label">Visit</span>
                  <span className="cf5-method-value">
                    {SITE_INFO.shortLocation}
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="cf5-form-wrap list-group-item js-animate">
            {sent ? (
              <div style={{ padding: "24px 0", textAlign: "center" }}>
                <CheckCircle2
                  size={40}
                  color="#000"
                  style={{ margin: "0 auto 12px" }}
                />
                <h3 style={{ fontSize: 22, marginBottom: 8 }}>
                  Request received
                </h3>
                <p style={{ color: "#6b655c", fontSize: 15 }}>
                  Thank you, {name || "friend"}. Mystudio52 will reply to your
                  enquiry shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName("");
                    setPhone("");
                    setEmail("");
                    setMessage("");
                    setCaptcha("");
                  }}
                  className="cf5-submit"
                  style={{ marginTop: 22 }}
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form className="cf5-form" onSubmit={handleSubmit}>
                <div className="dynamic-form-fields">
                  <div className="dynamic-form-field field-type-text">
                    <label className="field-label">Full name</label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="dynamic-form-field field-type-phone">
                    <label className="field-label">Phone</label>
                    <input
                      type="tel"
                      placeholder="Your phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div className="dynamic-form-field field-type-email">
                    <label className="field-label">Email</label>
                    <input
                      type="email"
                      required
                      placeholder="you@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="dynamic-form-field field-type-textarea">
                    <label className="field-label">Your message</label>
                    <textarea
                      placeholder="Tell us a few details…"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>
                </div>

                <div className="cf5-captcha">
                  <label className="field-label">Quick spam check</label>
                  <input
                    required
                    type="number"
                    placeholder="What is 1 + 10?"
                    value={captcha}
                    onChange={(e) => setCaptcha(e.target.value)}
                  />
                </div>

                {error && (
                  <p
                    style={{
                      color: "#b91c1c",
                      fontSize: 13,
                      marginTop: 10,
                    }}
                  >
                    {error}
                  </p>
                )}

                <p className="site-form-privacy-notice">
                  {SITE_INFO.name} will only use these details to reply to your
                  enquiry. <Link href="/privacy-policy">Privacy policy</Link>
                </p>

                <button
                  type="submit"
                  className="cf5-submit"
                  disabled={submitting}
                >
                  {submitting ? "Sending..." : "Send my request"}
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
