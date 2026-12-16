import { Award, BadgeCheck, HeartHandshake, ShieldCheck, Truck } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";

const FEATURES = [
  {
    icon: BadgeCheck,
    title: "Experience",
    text: "With 8 years of experience we possess in-depth knowledge of framing techniques and materials ensuring the preservation of cherished pieces for generations to come.",
  },
  {
    icon: ShieldCheck,
    title: "Conservation & Museum Standards",
    text: "All our mount boards are acid free to protect your artwork. We are dedicated to providing a professional, archival result.",
  },
  {
    icon: HeartHandshake,
    title: "Personalisation",
    text: "We understand that every piece has its own story, and we work closely with you to provide personalised framing solutions that complement your style.",
  },
  {
    icon: Truck,
    title: "Delivery & Collection",
    text: "Local delivery and collection within a 30-mile radius of Arbroath, plus global shipping via UPS and FedEx.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="site-section js-animate page-section section-textimage-layout4">
      <div className="wcu">
        <div className="wcu-grid">
          <div className="wcu-media list-group-item js-animate">
            <div className="wcu-frame">
              <img
                src={SITE_INFO.whyChooseUsImageUrl}
                alt="Mystudio52 bespoke framing craftsmanship"
                loading="lazy"
              />
            </div>

            <div className="wcu-promise">
              <div className="wcu-promise-head">
                <Award size={18} strokeWidth={1.8} />
                <div className="wcu-promise-label site-section-item-input">Our promise</div>
              </div>
              <div className="wcu-promise-text site-section-item-input">
                Quality will never be compromised.
              </div>
            </div>
          </div>

          <div className="wcu-content">
            <div className="wcu-eyebrow-row">
              <span className="wcu-line" />
              <div className="wcu-eyebrow site-section-item-input">
                Trustworthy Framing Solutions
              </div>
            </div>

            <div className="wcu-heading site-section-item-input">
              <h2>Bespoke Framing with 8 Plus Years of Experience</h2>
            </div>

            <div className="wcu-lead site-section-item-input">
              <p>
                At Mystudio52, we offer bespoke solutions in framing all types of
                art, including photographs, posters, original canvas oil
                paintings, needlework and football memorabilia. We treat every
                piece with the utmost care and attention it deserves.
              </p>
            </div>

            <div className="wcu-features items-wrapper">
              {FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div key={feat.title} className="wcu-feature list-group-item js-animate">
                    <span className="wcu-feature-ico">
                      <Icon size={24} strokeWidth={1.6} />
                    </span>
                    <div className="wcu-feature-body">
                      <div className="wcu-feature-title site-section-item-input">{feat.title}</div>
                      <div className="wcu-feature-text site-section-item-input">{feat.text}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="wcu-stats items-wrapper">
              <div className="wcu-stat list-group-item js-animate">
                <div className="wcu-stat-num site-section-item-input">8+ Yrs</div>
                <div className="wcu-stat-label site-section-item-input">Framing experience</div>
              </div>
              <div className="wcu-stat list-group-item js-animate">
                <div className="wcu-stat-num site-section-item-input">Acid-Free</div>
                <div className="wcu-stat-label site-section-item-input">Museum standards</div>
              </div>
              <div className="wcu-stat list-group-item js-animate">
                <div className="wcu-stat-num site-section-item-input">Up to 2m</div>
                <div className="wcu-stat-label site-section-item-input">Canvas stretching</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
