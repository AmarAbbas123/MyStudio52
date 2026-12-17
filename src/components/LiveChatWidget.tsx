"use client";

import { useState, useEffect, FormEvent } from "react";
import { MessageCircle, X, Send, CheckCircle2, User, Mail, Phone } from "lucide-react";
import { submitEnquiry } from "@/lib/submitEnquiry";

export default function LiveChatWidget() {
  const [open, setOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (captcha.trim() !== "11") {
      setError("Please answer the quick spam check correctly (7 + 4 = 11).");
      return;
    }
    setError("");
    setSubmitting(true);
    const result = await submitEnquiry({
      source: "Live Chat Widget",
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
    <div className="site-livechat">
      {open && (
        <div className="slc-panel" role="dialog" aria-label="Live chat">
          <div className="slc-header">
            <div className="slc-heading">
              <div className="slc-title">Chat with us</div>
              <div className="slc-sub">We usually reply within a few minutes</div>
            </div>
            <button
              type="button"
              aria-label="Close chat"
              className="slc-close"
              onClick={() => setOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          <div className="slc-body">
            {sent ? (
              <div className="slc-sent" style={{ textAlign: "center", padding: "14px 0" }}>
                <div
                  className="slc-sent-tick"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    background: "rgba(0,0,0,0.06)",
                    marginBottom: 12,
                  }}
                >
                  <CheckCircle2 size={28} color="#000" />
                </div>
                <p style={{ color: "#1b1b19", fontWeight: 600, marginBottom: 6 }}>
                  Message received!
                </p>
                <p style={{ color: "#6b655c", fontSize: 14 }}>
                  Thanks for contacting Mystudio52. We&apos;ll be in touch
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName("");
                    setEmail("");
                    setPhone("");
                    setMessage("");
                    setCaptcha("");
                  }}
                  style={{
                    marginTop: 14,
                    background: "transparent",
                    border: "1px solid #1b1b19",
                    padding: "8px 16px",
                    fontSize: 12,
                    cursor: "pointer",
                  }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="slc-form" onSubmit={handleSubmit}>
                <div className="dynamic-form-fields">
                  <div className="dynamic-form-field field-type-text">
                    <label className="field-label">
                      Your name<span className="required-marker">*</span>
                    </label>
                    <div className="input-icon-wrapper">
                      <User className="input-icon" size={16} strokeWidth={1.75} aria-hidden="true" />
                      <input
                        type="text"
                        required
                        className="has-icon"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="dynamic-form-field field-type-email">
                    <label className="field-label">
                      Email<span className="required-marker">*</span>
                    </label>
                    <div className="input-icon-wrapper">
                      <Mail className="input-icon" size={16} strokeWidth={1.75} aria-hidden="true" />
                      <input
                        type="email"
                        required
                        className="has-icon"
                        placeholder="you@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="dynamic-form-field field-type-phone">
                    <label className="field-label">Phone</label>
                    <div className="input-icon-wrapper">
                      <Phone className="input-icon" size={16} strokeWidth={1.75} aria-hidden="true" />
                      <input
                        type="tel"
                        className="has-icon"
                        placeholder="Your phone number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="dynamic-form-field field-type-textarea">
                    <label className="field-label">
                      Message<span className="required-marker">*</span>
                    </label>
                    <textarea
                      required
                      placeholder="How can we help?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>
                </div>
                <div className="slc-captcha">
                  <label className="field-label">Quick spam check</label>
                  <input
                    type="number"
                    required
                    placeholder="What is 7 + 4?"
                    value={captcha}
                    onChange={(e) => setCaptcha(e.target.value)}
                  />
                </div>
                {error && (
                  <p style={{ color: "#b91c1c", fontSize: 12, margin: 0 }}>
                    {error}
                  </p>
                )}
                <button type="submit" className="slc-submit" disabled={submitting}>
                  {submitting ? "Sending..." : "Send message"}
                  <Send size={15} />
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {!open && showIntro && (
        <div
          className="slc-intro"
          role="button"
          tabIndex={0}
          onClick={() => {
            setShowIntro(false);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              setShowIntro(false);
              setOpen(true);
            }
          }}
        >
          <span className="slc-intro-text">Got a question? 👋</span>
          <button
            type="button"
            className="slc-intro-close"
            aria-label="Dismiss chat prompt"
            onClick={(e) => {
              e.stopPropagation();
              setShowIntro(false);
            }}
          >
            <X size={12} />
          </button>
        </div>
      )}

      <button
        type="button"
        aria-label={open ? "Close live chat" : "Open live chat"}
        className={`slc-bubble ${open ? "slc-bubble-open" : ""}`}
        onClick={() => {
          setShowIntro(false);
          setOpen((v) => !v);
        }}
      >
        {!open && <span className="slc-pulse" />}
        <MessageCircle size={26} style={{ position: "relative", zIndex: 1 }} />
      </button>
    </div>
  );
}
