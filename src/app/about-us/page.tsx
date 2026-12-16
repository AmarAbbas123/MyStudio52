import type { Metadata } from "next";
import Link from "next/link";
import { Award, Frame, ShieldCheck, Layers } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import ContactFormDark from "@/components/ContactFormDark";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "With a rich history spanning over 8 years in picture framing, Mystudio52 takes pride in bespoke framing adhering to conservation and museum standards.",
};

const MOULDING_CHOICES = [
  {
    id: "extensive-mouldings",
    number: "01",
    icon: Frame,
    title: "Extensive Range of Mouldings",
    description:
      "Choose from an extensive array of both hand-finished and manufactured mouldings, allowing you to find the perfect frame that complements the style and essence of your artwork or photograph.",
    image:
      "https://mystudio52.com/wp-content/uploads/2024/08/122168327_3689005184457113_4030906886606073161_n.jpg",
  },
  {
    id: "premium-protection",
    number: "02",
    icon: ShieldCheck,
    title: "Premium Protection Options",
    description:
      "We offer a range of options, including standard glass, low reflection glass, UV blocking glass, acrylic, and more. These options are designed to suit various needs, and our team is here to provide guidance and help you make the best choice.",
    image:
      "https://mystudio52.com/wp-content/uploads/2024/08/117672262_3456541361036831_3410074664148916019_n.jpg",
  },
  {
    id: "conservation-standards",
    number: "03",
    icon: Layers,
    title: "Conservation & Museum Standards",
    description:
      "Every piece is framed with archival acid-free mounts and top-quality products to safeguard and present your treasured artworks, photographs, and memorabilia with precision and elegance.",
    image:
      "https://mystudio52.com/wp-content/uploads/2024/08/82411382_2899979770026329_4881353344062324736_n.jpg",
  },
];

export default function AboutUsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Over 8 Years of Bespoke Framing · Arbroath, UK"
        title="About Us"
        lead="Our History of Bespoke Framing — providing the highest quality bespoke framing service adhering to conservation and museum standards."
      />

      <section className="site-section js-animate page-section section-textimage-layout4" style={{ background: "#ffffff" }}>
        <div className="wcu">
          <div className="wcu-grid">
            <div className="wcu-media list-group-item js-animate">
              <div className="wcu-frame">
                <img
                  src="https://mystudio52.com/wp-content/uploads/2024/08/106799384_3316263978397904_607737543290494553_n.jpg"
                  alt="Mystudio52 Bespoke Picture Framing Workshop"
                  loading="lazy"
                />
              </div>

              <div className="wcu-promise">
                <div className="wcu-promise-head">
                  <Award size={18} strokeWidth={1.8} />
                  <div className="wcu-promise-label site-section-item-input">
                    Our standard
                  </div>
                </div>
                <div className="wcu-promise-text site-section-item-input">
                  Conservation &amp; museum standards on every frame.
                </div>
              </div>
            </div>

            <div className="wcu-content">
              <div className="wcu-eyebrow-row">
                <span className="wcu-line" />
                <div className="wcu-eyebrow site-section-item-input">
                  Our History of Bespoke Framing
                </div>
              </div>

              <div className="wcu-heading site-section-item-input">
                <h2>Our History of Bespoke Framing</h2>
              </div>

              <div className="wcu-lead site-section-item-input">
                <p>
                  With a rich history spanning over 8 years in the art of
                  picture framing, Mystudio52 takes immense pride in providing
                  the highest quality bespoke framing service adhering to
                  conservation and museum standards.
                </p>
                <p style={{ marginTop: 14 }}>
                  Our team of skilled framers possesses a wealth of experience
                  and expertise, ensuring that each cherished artwork,
                  photograph, or memorabilia receives the utmost care and
                  attention it deserves.
                </p>
                <p style={{ marginTop: 14 }}>
                  As your trusted framing partner, we offer an extensive range of
                  hand-finished and manufactured mouldings, acid-free mounts, and
                  a selection of top-quality products to safeguard and present
                  your precious memories with precision and elegance.
                </p>
              </div>

              <div className="wcu-stats items-wrapper" style={{ marginTop: 32 }}>
                <div className="wcu-stat list-group-item js-animate">
                  <div className="wcu-stat-num site-section-item-input">8+ Yrs</div>
                  <div className="wcu-stat-label site-section-item-input">
                    Framing history
                  </div>
                </div>
                <div className="wcu-stat list-group-item js-animate">
                  <div className="wcu-stat-num site-section-item-input">Acid-Free</div>
                  <div className="wcu-stat-label site-section-item-input">
                    Conservation mounts
                  </div>
                </div>
                <div className="wcu-stat list-group-item js-animate">
                  <div className="wcu-stat-num site-section-item-input">Museum</div>
                  <div className="wcu-stat-label site-section-item-input">
                    Standard glazing
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="site-section js-animate page-section section-servicesimages-layout5">
        <div className="services5">
          <div className="services5-head">
            <div className="services5-head-text">
              <div className="services5-eyebrow site-section-item-input">
                Mouldings &amp; Protection Choices
              </div>
              <div className="services5-heading site-section-item-input">
                <h2>Craftsmanship &amp; Glazing Options</h2>
              </div>
            </div>

            <div className="services5-btn-wrap site-section-item-input">
              <Link
                href="/contact"
                className="te-button"
                style={{
                  background: "transparent",
                  color: "#1B1B19",
                  border: "1px solid #1B1B19",
                }}
              >
                Request a Quote
              </Link>
            </div>
          </div>

          <div className="services5-grid-items items-wrapper">
            {MOULDING_CHOICES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.id}
                  className="service-card list-group-item js-animate"
                >
                  <div className="sc-image">
                    <img src={item.image} alt={item.title} loading="lazy" />
                  </div>
                  <div className="sc-body">
                    <div className="sc-top">
                      <span className="sc-num">{item.number}</span>
                      <span className="sc-icon">
                        <Icon size={26} strokeWidth={1.6} />
                      </span>
                    </div>
                    <div className="sc-title site-section-item-input">
                      <h3>{item.title}</h3>
                    </div>
                    <div className="sc-desc site-section-item-input">
                      <p>{item.description}</p>
                    </div>
                    <div className="sc-cta">
                      <Link
                        href="/contact"
                        className="te-button"
                        style={{
                          background: "transparent",
                          color: "#1B1B19",
                          border: "1px solid #1B1B19",
                        }}
                      >
                        Get a Quote
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Request a Framing Quote Today"
        subtext="Ready to frame your art & memories with care and precision? Get in touch for personalised advice or a framing quote. Our team at Mystudio52 is here to assist you every step of the way."
      />

      <ContactFormDark />
    </>
  );
}
