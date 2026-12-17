import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import { SITE_INFO } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Mystudio52.",
};

const POLICY_SECTIONS = [
  {
    number: "01",
    title: "Our Commitment to Your Privacy",
    body: "At Mystudio52, we are committed to protecting your privacy. This policy outlines how we collect, use, and safeguard your personal information when you engage with our services. We ensure that any data collected is handled responsibly and in accordance with applicable data protection laws.",
  },
  {
    number: "02",
    title: "Information We Collect",
    body: "When you submit an enquiry through our website, request a framing quote, or contact our workshop by phone or email, we may collect your name, email address, phone number, and details relating to your artwork or framing project.",
  },
  {
    number: "03",
    title: "How We Use Your Details",
    body: "We only use your personal details to reply to your enquiry, provide accurate framing quotes, keep you updated on orders in our workshop, and deliver the bespoke framing services you have requested. We never sell or rent your personal information to third parties.",
  },
  {
    number: "04",
    title: "Data Retention & Your Rights",
    body: "We retain enquiry and order details only for as long as necessary to fulfil our services and meet legal or accounting obligations. You may request access to, correction of, or deletion of your personal data at any time by contacting us directly.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal & Data Protection"
        title="Privacy Policy"
        lead={`How ${SITE_INFO.name} collects, uses, and safeguards your personal information.`}
      />

      <section className="site-section js-animate page-section privacy-editorial">
        <div className="privacy-inner">
          <div className="privacy-grid items-wrapper">
            {POLICY_SECTIONS.map((item) => (
              <article
                key={item.number}
                className="privacy-card list-group-item js-animate"
              >
                <div className="privacy-card-top">
                  <span className="privacy-num">{item.number}</span>
                  <span className="privacy-rule" />
                </div>
                <h2 className="site-section-item-input">{item.title}</h2>
                <p className="site-section-item-input">{item.body}</p>
              </article>
            ))}
          </div>

          <div className="privacy-contact-box">
            <div>
              <div className="privacy-contact-eyebrow">Questions about privacy?</div>
              <h3>Contact {SITE_INFO.name}</h3>
              <p>
                {SITE_INFO.address} ·{" "}
                <a
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {SITE_INFO.phone}
                </a>{" "}
                ·{" "}
                <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
              </p>
            </div>
            <Link
              href="/contact"
              className="te-button"
              style={{ background: "#000000", color: "#ffffff" }}
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Ready to Transform Your Art?"
        subtext="Contact our Arbroath workshop today to discuss your bespoke framing, mount board cutting, or canvas stretching project."
      />
    </>
  );
}
