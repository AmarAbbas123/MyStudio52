import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import { FOOTER_SEO_LINKS, NAV_LINKS, SERVICES, SITE_INFO } from "@/data/siteData";

export default function Footer() {
  return (
    <footer className="site-footer-v2">
      <div className="footer2-inner">
        <div className="footer2-cols">
          <div className="footer2-brand">
            <img
              src={SITE_INFO.logoSmallUrl}
              alt={`${SITE_INFO.name} logo`}
              className="footer2-logo"
              loading="lazy"
            />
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

          <div className="footer2-col">
            <h5 className="footer2-heading">Services</h5>
            <ul>
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <div className="dynamic-link">
                    <Link href={service.link} className="link">
                      {service.title}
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
                <a
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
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
