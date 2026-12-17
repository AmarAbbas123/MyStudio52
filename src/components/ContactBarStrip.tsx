import { PhoneCall, Mail, MapPin } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";

export default function ContactBarStrip() {
  return (
    <section className="site-section js-animate page-section section-contactbar layout-layout5">
      <div className="section-contactbar-layout5">
        <div className="cb5-strip items-wrapper">
          <div className="cb5-item list-group-item js-animate">
            <PhoneCall size={26} strokeWidth={1.6} className="cb5-ico" />
            <div className="cb5-detail">
              <div className="site-section-item-input cb5-label">Call us</div>
              <div className="site-section-item-input cb5-value">
                <a
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {SITE_INFO.phoneDashed}
                </a>
              </div>
            </div>
          </div>

          <div className="cb5-item list-group-item js-animate">
            <Mail size={26} strokeWidth={1.6} className="cb5-ico" />
            <div className="cb5-detail">
              <div className="site-section-item-input cb5-label">Email us</div>
              <div className="site-section-item-input cb5-value">
                <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
              </div>
            </div>
          </div>

          <div className="cb5-item list-group-item js-animate">
            <MapPin size={26} strokeWidth={1.6} className="cb5-ico" />
            <div className="cb5-detail">
              <div className="site-section-item-input cb5-label">Visit us</div>
              <div className="site-section-item-input cb5-value">
                <p>{SITE_INFO.address}</p>
                <p>{SITE_INFO.addressNote}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
