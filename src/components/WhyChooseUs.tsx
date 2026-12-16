import { Award, BadgeCheck, HeartHandshake, MapPin, Sparkles } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";

const FEATURES = [
  {
    icon: BadgeCheck,
    title: "Expert Craftsmanship",
    text: "Our skilled team has decades of experience in bespoke framing.",
  },
  {
    icon: HeartHandshake,
    title: "Personalised Service",
    text: "We prioritise your vision and work closely with you throughout the framing process.",
  },
  {
    icon: MapPin,
    title: "Quality Materials",
    text: "We use only the highest quality materials to ensure longevity and durability.",
  },
  {
    icon: Sparkles,
    title: "Local Business",
    text: "Established in Newcastle, we’re proud to serve our community with passion.",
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
                alt="Team Valley Picture Framing craftsmanship"
                loading="lazy"
              />
            </div>

            <div className="wcu-promise">
              <div className="wcu-promise-head">
                <Award size={18} strokeWidth={1.8} />
                <div className="wcu-promise-label site-section-item-input">Our promise</div>
              </div>
              <div className="wcu-promise-text site-section-item-input">
                We stand behind everything we do.
              </div>
            </div>
          </div>

          <div className="wcu-content">
            <div className="wcu-eyebrow-row">
              <span className="wcu-line" />
              <div className="wcu-eyebrow site-section-item-input">
                Experience and quality you can trust
              </div>
            </div>

            <div className="wcu-heading site-section-item-input">
              <h2>Why Choose Us?</h2>
            </div>

            <div className="wcu-lead site-section-item-input">
              <p>
                At Team Valley Picture Framing, we are dedicated to providing an
                exceptional framing experience tailored to your needs. Here are
                four reasons to choose us.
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
                <div className="wcu-stat-num site-section-item-input">100%</div>
                <div className="wcu-stat-label site-section-item-input">Would recommend</div>
              </div>
              <div className="wcu-stat list-group-item js-animate">
                <div className="wcu-stat-num site-section-item-input">5★</div>
                <div className="wcu-stat-label site-section-item-input">Customer rated</div>
              </div>
              <div className="wcu-stat list-group-item js-animate">
                <div className="wcu-stat-num site-section-item-input">Local</div>
                <div className="wcu-stat-label site-section-item-input">&amp; independent</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
