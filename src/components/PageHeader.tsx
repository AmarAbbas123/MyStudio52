export default function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead: string;
}) {
  return (
    <section className="site-section js-animate page-section section-pageheader-layout1">
      <div className="pgh">
        <div className="pgh-grid">
          <div className="pgh-left">
            <div className="pgh-eyebrow-row">
              <span className="pgh-line" />
              <div className="pgh-eyebrow site-section-item-input">
                <p>{eyebrow}</p>
              </div>
            </div>
            <div className="pgh-heading site-section-item-input">
              <h2>{title}</h2>
            </div>
          </div>
          <div className="pgh-right">
            <div className="pgh-lead site-section-item-input">
              <p>{lead}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
