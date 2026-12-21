import './about.css';

const POINTS = [
  {
    title: 'Open & DPG-certified',
    desc: 'A recognized digital public good, free for anyone to use, adapt and build upon.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Curated geospatial data',
    desc: 'Publicly validated datasets that strengthen evidence-based policy making.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 6 3 9v9l6-3 6 3 6-3V6l-6 3-6-3z" />
        <path d="M9 6v9M15 9v9" />
      </svg>
    ),
  },
  {
    title: 'Built for climate resilience',
    desc: "Turning complex climate data into insights that protect farmers' livelihoods.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22c5-2 8-6 8-12V4l-8 3-8-3v6c0 6 3 10 8 12z" />
        <path d="M12 22V8" />
      </svg>
    ),
  },
];

export default function About() {
  return (
    <section id="about" className="bg-light about-redesign">
      <div className="container">
        <div className="about-grid">
          {/* visual, branded illustration panel (matches the footer motif) */}
          <div className="about-visual wow fadeInUp" aria-hidden="true">
            <div className="about-art">
              <svg viewBox="0 0 440 470" fill="none" stroke="currentColor"
                strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                {/* sun */}
                <circle cx="220" cy="98" r="34" />
                <path d="M220 38V22M220 174v16M158 98h-16M298 98h16M177 55 166 44M263 55l11-11M177 141l-11 11M263 141l11 11" />
                {/* contoured field furrows */}
                <path d="M16 252C120 210 320 210 424 252" opacity="0.9" />
                <path d="M16 298C120 254 320 254 424 298" opacity="0.74" />
                <path d="M16 344C120 300 320 300 424 344" opacity="0.58" />
                <path d="M16 390C120 346 320 346 424 390" opacity="0.42" />
                <path d="M16 436C120 394 320 394 424 436" opacity="0.28" />
                {/* seedling */}
                <g strokeWidth="2.6">
                  <path d="M220 302V206" />
                  <path d="M220 246c-26-12-44 2-49 20 23 3 43-8 49-20Z" />
                  <path d="M220 228c26-14 46-2 50 16-22 4-44-4-50-16Z" />
                </g>
              </svg>
            </div>
          </div>

          {/* content */}
          <div className="about-content">
            <div className="subtitle id-color wow fadeInUp">About DiCRA</div>
            <h2 className="wow fadeInUp" data-wow-delay=".1s">
              Open data for climate-resilient agriculture
            </h2>
            <p className="about-lead wow fadeInUp" data-wow-delay=".15s">
              <strong>Data in Climate Resilient Agriculture (DiCRA)</strong> is a
              collaborative digital public good that mainstreams data-driven
              decision-making for climate adaptation in agriculture, providing
              open access to curated geospatial datasets validated through public
              sources.
            </p>

            <ul className="about-points">
              {POINTS.map((p, i) => (
                <li className="about-point wow fadeInUp" data-wow-delay={`${0.2 + i * 0.1}s`} key={p.title}>
                  <span className="pt-icon" aria-hidden="true">{p.icon}</span>
                  <div>
                    <h4>{p.title}</h4>
                    <p>{p.desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="about-initiative wow fadeInUp">
              <span className="ai-label">An initiative of</span>
              <div className="ai-logos">
                <img className="ai-nabard" src="/images/dicra/nabard-logo.webp" alt="NABARD" loading="lazy" decoding="async" width="144" height="46" />
                <span className="ai-divider" aria-hidden="true" />
                <img className="ai-undp" src="/images/dicra/undp.svg" alt="UNDP" loading="lazy" decoding="async" width="25" height="52" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
