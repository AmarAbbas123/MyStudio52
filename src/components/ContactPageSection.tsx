"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Send, CheckCircle2, User } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";
import { submitEnquiry } from "@/lib/submitEnquiry";

export default function ContactPageSection() {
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
    if (captcha.trim() !== "8") {
      setError("Please answer the quick spam check correctly (4 + 4 = 8).");
      return;
    }
    setError("");
    setSubmitting(true);
    const result = await submitEnquiry({
      source: "Contact Page Form",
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
    <section className="site-section js-animate page-section section-contactform-layout6">
      <div className="cf6">
        <div className="cf6-grid">
          <div className="cf6-info">
            <div className="cf6-heading site-section-item-input">
              <h2>Get in Touch</h2>
            </div>
            <div className="cf6-lead site-section-item-input">
              <p>
                We&apos;d love to hear from you! Reach out with any questions or
                to discuss your framing needs.
              </p>
            </div>

            <div className="cf6-cards">
              <div className="cf6-card">
                <span className="cf6-card-ico">
                  <Phone size={20} strokeWidth={1.75} />
                </span>
                <div className="cf6-card-body">
                  <span className="cf6-card-label">Call us</span>
                  <a
                    href={SITE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cf6-card-value"
                  >
                    <p>{SITE_INFO.phone}</p>
                  </a>
                  <span className="cf6-card-note">
                    <p>{SITE_INFO.addressNote}</p>
                  </span>
                </div>
              </div>

              <div className="cf6-card">
                <span className="cf6-card-ico">
                  <Mail size={20} strokeWidth={1.75} />
                </span>
                <div className="cf6-card-body">
                  <span className="cf6-card-label">Email us</span>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="cf6-card-value"
                    style={{ wordBreak: "break-word" }}
                  >
                    {SITE_INFO.email}
                  </a>
                  <span className="cf6-card-note">
                    <p>We reply within a day</p>
                  </span>
                </div>
              </div>

              <div className="cf6-card">
                <span className="cf6-card-ico">
                  <MapPin size={20} strokeWidth={1.75} />
                </span>
                <div className="cf6-card-body">
                  <span className="cf6-card-label">Visit us</span>
                  <span className="cf6-card-value">
                    <p>{SITE_INFO.addressShort}</p>
                  </span>
                </div>
              </div>
            </div>

            <div className="cf6-map">
              <iframe
                title="Team Valley Picture Framing Location Map"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  SITE_INFO.mapQuery
                )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="cf6-form-wrap form-wrapper">
            <div className="cf6-form-heading site-section-item-input">
              <h2>Request a free quote.</h2>
            </div>
            <div className="cf6-form-lead site-section-item-input">
              <p>Fill in the form and we’ll be in touch shortly.</p>
            </div>

            {sent ? (
              <div style={{ padding: "32px 0", textAlign: "center" }}>
                <CheckCircle2
                  size={42}
                  color="#000"
                  style={{ margin: "0 auto 12px" }}
                />
                <h3 style={{ fontSize: 22, marginBottom: 8 }}>
                  Request received!
                </h3>
                <p style={{ color: "#6b655c", fontSize: 15 }}>
                  Thank you for contacting {SITE_INFO.name}. We will reply to
                  your enquiry shortly.
                </p>
                <button
                  type="button"
                  className="cf6-submit"
                  style={{ background: "#000", marginTop: 22 }}
                  onClick={() => {
                    setSent(false);
                    setName("");
                    setPhone("");
                    setEmail("");
                    setMessage("");
                    setCaptcha("");
                  }}
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form className="cf6-form" onSubmit={handleSubmit}>
                <div className="dynamic-form-fields">
                  <div className="dynamic-form-field field-type-text">
                    <label className="field-label">
                      Full name<span className="required-marker">*</span>
                    </label>
                    <div className="input-icon-wrapper">
                      <User className="input-icon" size={16} />
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="has-icon"
                      />
                    </div>
                  </div>

                  <div className="dynamic-form-field field-type-phone">
                    <label className="field-label">Phone</label>
                    <div className="input-icon-wrapper">
                      <Phone className="input-icon" size={16} />
                      <input
                        type="tel"
                        placeholder="Your phone number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="has-icon"
                      />
                    </div>
                  </div>

                  <div className="dynamic-form-field field-type-email">
                    <label className="field-label">
                      Email<span className="required-marker">*</span>
                    </label>
                    <div className="input-icon-wrapper">
                      <Mail className="input-icon" size={16} />
                      <input
                        type="email"
                        required
                        placeholder="you@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="has-icon"
                      />
                    </div>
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

                <div className="cf6-captcha">
                  <label className="field-label">Quick spam check</label>
                  <input
                    required
                    type="number"
                    placeholder="What is 4 + 4?"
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
                  className="cf6-submit"
                  disabled={submitting}
                  style={{ background: "#000000" }}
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
