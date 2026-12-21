import './darkband.css';
import './recognition.css';

const CREDENTIALS = [
  {
    title: 'Certified Digital Public Good',
    desc: 'Recognized as an open, standards-compliant digital public good built in line with the DPG guidelines.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Listed in the DPG Registry',
    desc: 'Published in the global Digital Public Goods Registry, openly discoverable and reusable by anyone.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
      </svg>
    ),
  },
  {
    title: 'Aligned to Global Goals',
    desc: 'Supports progress toward the UN Sustainable Development Goals and the Paris Agreement on climate change.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
];

export default function Recognition() {
  return (
    <section className="recognition dark-band">
      <div className="container">
        <div className="rec-head">
          <div className="subtitle wow fadeInUp">Recognition &amp; Trust</div>
          <h2 className="wow fadeInUp" data-wow-delay=".1s">
            Built on open standards, trusted by institutions
          </h2>
          <p className="wow fadeInUp" data-wow-delay=".2s">
            DiCRA is a fully open-source platform, developed with public
            institutions and recognized for its commitment to open, accountable
            digital infrastructure for climate-resilient agriculture.
          </p>
        </div>

        <div className="rec-cards">
          {CREDENTIALS.map((c, i) => (
            <div className="rec-card wow fadeInUp" data-wow-delay={`${i * 0.1}s`} key={c.title}>
              <div className="rec-icon">{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="rec-trust wow fadeInUp">
          <div className="rec-trust-label">Recognized by</div>
          <div className="rec-logos">
            <img
              className="rec-dpga"
              src="/images/dicra/dpga-logo-white.svg"
              alt="Digital Public Goods Alliance"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
