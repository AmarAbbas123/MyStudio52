import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Team Valley Picture Framing.",
};

export default function PrivacyPolicyPage() {
  return (
    <section
      className="site-section js-animate page-section section-textblock"
      style={{ background: "#ffffff" }}
    >
      <div className="container">
        <div className="section-textblock-layout1">
          <div className="site-section-item-input">
            <p>
              At Team Valley Picture Framing, we are committed to protecting your
              privacy. This policy outlines how we collect, use, and safeguard
              your personal information when you engage with our services. We
              ensure that any data collected is handled responsibly and in
              accordance with applicable data protection laws.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
