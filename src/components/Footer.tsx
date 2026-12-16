import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import { FOOTER_SEO_LINKS, NAV_LINKS, SITE_INFO } from "@/data/siteData";

export default function Footer() {
  return (
    <footer className="site-footer-v2">
      <div className="footer2-inner">
        <div className="footer2-cols">
          <div className="footer2-brand">
            <div
              className="footer2-title"
              style={{
                fontFamily: "var(--heading-font)",
                fontSize: "26px",
                fontWeight: 600,
                color: "#1b1b19",
                lineHeight: 1.1,
              }}
            >
              {SITE_INFO.name}
            </div>
            <div className="footer2-tagline">{SITE_INFO.tagline}</div>
          </div>

          <div className="footer2-col">
            <h5 className="footer2-heading">Explore</h5>
            <ul>
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <div className="dynamic-link">
                    <Link href={item.href} className="link">
                      {item.label}
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer2-col footer2-contact">
            <h5 className="footer2-heading">Get in touch</h5>
            <ul>
              <li>
                <a href={`tel:${SITE_INFO.phoneHref}`}>
                  <Phone size={15} color="#9a9387" strokeWidth={1.75} />
                  <span>{SITE_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_INFO.email}`}>
                  <Mail size={15} color="#9a9387" strokeWidth={1.75} />
                  <span>{SITE_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer2-bar">
          <p>
            © {SITE_INFO.copyrightYear} {SITE_INFO.name} . All rights reserved.
          </p>
          <div className="footer2-bar-links">
            {FOOTER_SEO_LINKS.map((item) => (
              <div key={item.href} className="dynamic-link">
                <Link href={item.href} className="link">
                  {item.label}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
