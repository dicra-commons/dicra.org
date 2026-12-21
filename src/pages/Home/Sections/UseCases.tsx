import { PORTAL_LINKS } from '@/config/urls';
import './usecases.css';

type Platform = {
  name: string;
  tag: string;
  img: string;
  icon: string;
  href: string;
  desc: string;
  soon?: boolean;
};

const PLATFORMS: Platform[] = [
  {
    name: 'Geospatial Dashboard',
    tag: 'Flagship',
    img: 'geospatial',
    icon: 'layers',
    href: PORTAL_LINKS.geospatial,
    desc: 'Explore, visualize and analyze climate, agriculture and rural-development data on an advanced interactive map.',
  },
  {
    name: 'Climate Dashboard',
    tag: 'Climate',
    img: 'climate',
    icon: 'globe',
    href: PORTAL_LINKS.climateMap,
    desc: 'Unified climate analytics powered by open DiCRA datasets.',
  },
  {
    name: 'Crop Yield Estimation',
    tag: 'Agriculture',
    img: 'yield',
    icon: 'crop',
    href: PORTAL_LINKS.cropYield,
    desc: 'Predictive analytics for estimating crop yields across regions.',
  },
  {
    name: 'Weather',
    tag: 'Weather',
    img: 'weather',
    icon: 'weather',
    href: PORTAL_LINKS.weather,
    desc: 'Reliable, open-access meteorological and weather insights.',
  },
  {
    name: 'Livestock',
    tag: 'Livestock',
    img: 'livstock',
    icon: 'cow',
    href: PORTAL_LINKS.livestock,
    desc: 'Map-based insights on climate and livestock systems.',
  },
  {
    name: 'Insights',
    tag: 'Planning',
    img: 'plp',
    icon: 'plp',
    href: PORTAL_LINKS.plp,
    desc: "Insights on NABARD's Potential Linked Plans.",
    soon: true,
  },
];

function WmIcon({ name, size }: { name: string; size: number }) {
  const c = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  const paths: Record<string, React.ReactNode> = {
    layers: (
      <>
        <path d="M12 2 2 7l10 5 10-5-10-5Z" />
        <path d="m2 12 10 5 10-5M2 17l10 5 10-5" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </>
    ),
    crop: (
      <>
        <path d="M12 21V9" />
        <path d="M12 9c-2.4 0-4-1.6-4-4 2.4 0 4 1.6 4 4Zm0 0c2.4 0 4-1.6 4-4-2.4 0-4 1.6-4 4Z" />
        <path d="M12 15c-2.4 0-4-1.6-4-4 2.4 0 4 1.6 4 4Zm0 0c2.4 0 4-1.6 4-4-2.4 0-4 1.6-4 4Z" />
      </>
    ),
    weather: (
      <>
        <circle cx="8.5" cy="7.5" r="3" />
        <path d="M8.5 2v1.2M3.5 7.5h1.2M12.3 7.5h0M4.7 3.7l.8.8M12.3 3.7l-.8.8" />
        <path d="M7 19h9a3.5 3.5 0 0 0 .3-7A4.7 4.7 0 0 0 7.4 11 3.3 3.3 0 0 0 7 19Z" />
      </>
    ),
    cow: (
      <>
        <path d="M5 6c0-1.4 1-2.5 2.4-2.5M19 6c0-1.4-1-2.5-2.4-2.5" />
        <path d="M5 6h14v3a7 7 0 0 1-14 0V6Z" />
        <path d="M10 13.4c.6.4 1.2.5 2 .5s1.4-.1 2-.5" />
        <path d="M9.5 9.7h.01M14.5 9.7h.01" />
      </>
    ),
    plp: (
      <>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" />
        <path d="M9 11h6M9 15h4" />
      </>
    ),
  };
  return (
    <svg {...c} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

const Arrow = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 17 17 7M7 7h10v10" />
  </svg>
);

export default function UseCases() {
  return (
    <section id="usecase" className="bg-light">
      <div className="container">
        <div className="row g-4 justify-content-center">
          <div className="col-lg-6 text-center">
            <div className="subtitle id-color wow fadeInUp mb-3">
              Thematic Portals
            </div>
            <h2 className="wow fadeInUp" data-wow-delay=".2s">
              Transforming Climate Resilience
            </h2>
            <p className="lead mb-0 wow fadeInUp" data-wow-delay=".3s">
              Showcasing real-world applications of DiCRA’s data driving
              climate-smart solutions
            </p>
            <div className="spacer-single"></div>
            <div className="spacer-half"></div>
          </div>
        </div>

        <div className="uc-bento wow fadeInUp" data-wow-delay=".2s">
          {PLATFORMS.map((p, i) => {
            const inner = (
              <>
                <img
                  className="uc-photo"
                  src={`/images/dicra/dicra-ss/${p.img}.webp`}
                  alt={p.name}
                  loading="lazy"
                  decoding="async"
                  width="570"
                  height="420"
                />
                <span className="uc-scrim"></span>
                <span className="uc-wm">
                  <WmIcon name={p.icon} size={i === 0 ? 120 : 72} />
                </span>
                {p.soon ? (
                  <span className="uc-soon">Coming Soon</span>
                ) : (
                  <span className="uc-arrow" aria-hidden="true">
                    <Arrow />
                  </span>
                )}
                <div className="uc-cap">
                  <div className="tag">{p.tag}</div>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                </div>
              </>
            );
            const cls = `uc-tile${i === 0 ? ' feat' : ''}${p.soon ? ' uc-tile-soon' : ''}`;
            return p.soon ? (
              <div
                className={cls}
                key={p.name}
                aria-label={`${p.name}, coming soon`}
              >
                {inner}
              </div>
            ) : (
              <a
                className={cls}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                key={p.name}
                aria-label={`Open the ${p.name}`}
              >
                {inner}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
