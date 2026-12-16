"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/data/siteData";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="site-nav-v2">
      <div className="nav2-inner">
        <div className="site-logo">
          <Link href="/" className="link" aria-label={SITE_INFO.name}>
            <span
              style={{
                fontFamily: "var(--heading-font)",
                fontSize: "24px",
                fontWeight: 700,
                letterSpacing: "0.04em",
                color: "#000000",
                lineHeight: 1,
                display: "inline-block",
              }}
            >
              {SITE_INFO.name}
            </span>
          </Link>
        </div>

        <button
          type="button"
          className="nav2-burger"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={28} strokeWidth={1.8} />
        </button>

        {menuOpen && (
          <div
            className="nav2-backdrop"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
        )}

        <div className={`nav2-menu ${menuOpen ? "menu-active" : ""}`}>
          <button
            type="button"
            className="nav2-closer"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <X size={26} strokeWidth={1.8} />
          </button>

          <div className="nav2-links">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <div
                  key={item.href}
                  className={`nav2-link ${isActive ? "link-active" : ""}`}
                >
                  <div className="dynamic-link">
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <a
            href={`tel:${SITE_INFO.phoneHref}`}
            className="nav2-cta nav2-phone"
            onClick={() => setMenuOpen(false)}
          >
            <Phone size={20} strokeWidth={1.75} />
            <span>{SITE_INFO.phone}</span>
          </a>
        </div>

        <a
          href={`tel:${SITE_INFO.phoneHref}`}
          className="nav2-mobile-phone"
          aria-label={`Call ${SITE_INFO.phone}`}
        >
          <Phone size={24} fill="currentColor" strokeWidth={1.5} />
        </a>
      </div>
    </nav>
  );
}
