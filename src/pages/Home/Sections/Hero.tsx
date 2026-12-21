import { Link } from 'react-router-dom';
import { PORTAL_LINKS } from '@/config/urls';
import './hero.css';

type Portal = { name: string; href: string; icon: string; soon?: boolean };

const THEMATIC_PORTALS: Portal[] = [
  { name: 'Livestock', href: PORTAL_LINKS.livestock, icon: 'cow' },
  { name: 'Climate', href: PORTAL_LINKS.climate, icon: 'climate' },
  { name: 'Crop Yield', href: PORTAL_LINKS.cropYield, icon: 'crop' },
  { name: 'Weather', href: PORTAL_LINKS.weather, icon: 'weather' },
];

function PortalIcon({ name }: { name: string }) {
  const svg = {
    width: 26,
    height: 26,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  switch (name) {
    case 'cow':
      return (
        <svg {...svg}>
          <path d="M5 6c0-1.4 1-2.5 2.4-2.5M19 6c0-1.4-1-2.5-2.4-2.5" />
          <path d="M5 6h14v3a7 7 0 0 1-14 0V6Z" />
          <path d="M10 13.4c.6.4 1.2.5 2 .5s1.4-.1 2-.5" />
          <path d="M9.5 9.7h.01M14.5 9.7h.01" />
        </svg>
      );
    case 'climate':
      return (
        <svg {...svg}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M3.5 12h17M12 3.5a14 14 0 0 1 0 17M12 3.5a14 14 0 0 0 0 17" />
        </svg>
      );
    case 'crop':
      return (
        <svg {...svg}>
          <path d="M12 21V8" />
          <path d="M12 8c-2.3 0-3.8-1.5-3.8-3.8C10.5 4.2 12 5.7 12 8Zm0 0c2.3 0 3.8-1.5 3.8-3.8C13.5 4.2 12 5.7 12 8Z" />
          <path d="M12 14c-2.3 0-3.8-1.5-3.8-3.8C10.5 10.2 12 11.7 12 14Zm0 0c2.3 0 3.8-1.5 3.8-3.8C13.5 10.2 12 11.7 12 14Z" />
        </svg>
      );
    case 'weather':
      return (
        <svg {...svg}>
          <circle cx="8.5" cy="7.5" r="3" />
          <path d="M8.5 2v1.2M3.5 7.5h1.2M12.3 7.5h0M4.7 3.7l.8.8M12.3 3.7l-.8.8" />
          <path d="M7 19h9a3.5 3.5 0 0 0 .3-7A4.7 4.7 0 0 0 7.4 11 3.3 3.3 0 0 0 7 19Z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Hero() {
  return (
    <section id="home" className="text-light relative overflow-hidden mh-700">
      <div className="relative z-4">
        <div className="container z-2">
          <div className="row g-4 align-items-center justify-content-center">
            <div className="col-lg-7 text-center">
              <div className="spacer-double"></div>
              <h1>Data in Climate Resilient Agriculture</h1>
              <p>
                DiCRA's Data-Driven Revolution: Empowering Communities with Open
                Innovation.
              </p>
            </div>
          </div>

          <div className="spacer-double sm-hide"></div>
          <div className="spacer-double"></div>

          <div className="row g-4 justify-content-between">
            <div className="col-md-6">
              <div className="p-4 bg-blur rounded-1 h-100">
                <div className="row g-4 align-items-center">
                  <div className="col-lg-6">
                    <img
                      src="/images/dicra/dicra-ss/geospatial.webp"
                      className="w-100 rounded-1"
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      width="570"
                      height="235"
                      style={{
                        width: '100%',
                        height: '235px',
                        objectFit: 'cover',
                        borderRadius: 'var(--rounded-1)',
                      }}
                      alt="Geospatial Portal"
                    />
                  </div>
                  <div className="col-lg-6">
                    <h3
                      style={{
                        letterSpacing: '0.05em',
                        flexShrink: 0,
                      }}
                    >
                      Geospatial Portal
                    </h3>
                    <p>
                      An interactive, map-based platform that allows users to
                      explore and analyze climate, agriculture, and rural
                      development data.
                    </p>
                    <a
                      className="btn-main btn-line fx-slide"
                      href={PORTAL_LINKS.geospatialGujarat}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-hover="Access Portal"
                    >
                      <span>Access Portal</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="row g-4">
                {/* Portals Grid Card */}
                <div className="col-lg-6">
                  <div className="tp-card p-3 h-100 bg-blur rounded-1 wow fadeInUp">
                    <div className="tp-head">
                      <h4>Thematic Portals</h4>
                    </div>

                    <div className="tp-grid">
                      {THEMATIC_PORTALS.map((portal) => {
                        const inner = (
                          <>
                            <span className="tp-icon" aria-hidden="true">
                              <PortalIcon name={portal.icon} />
                            </span>
                            {portal.soon ? (
                              <span className="tp-soon">Soon</span>
                            ) : (
                              <span className="tp-arrow" aria-hidden="true">
                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M7 17 17 7M7 7h10v10" />
                                </svg>
                              </span>
                            )}
                            <p className="tp-label">{portal.name}</p>
                          </>
                        );
                        return portal.soon ? (
                          <div
                            key={portal.name}
                            className="tp-tile tp-tile-soon"
                            aria-disabled="true"
                            aria-label={`${portal.name} portal, coming soon`}
                          >
                            {inner}
                          </div>
                        ) : (
                          <a
                            key={portal.name}
                            className="tp-tile"
                            href={portal.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open the ${portal.name} portal`}
                          >
                            {inner}
                          </a>
                        );
                      })}
                    </div>

                    <Link className="tp-cta" to="/#usecase">
                      <span>View all portals</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                </div>

                {/* DPG Card, now rightmost */}
                <div className="col-lg-6">
                  <a
                    href="https://www.digitalpublicgoods.net/r/dicra"
                    target="_blank"
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <div
                      className="p-4 h-100 rounded-1 relative wow fadeInUp"
                      style={{
                        backgroundColor: '#b25d34',
                        border: '0.5px solid transparent',
                        transition: 'border 0.3s, box-shadow 0.3s',
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.border =
                          '0.5px solid rgba(255,255,255,0.5)';
                        e.currentTarget.style.boxShadow =
                          '0 10px 24px rgba(124,45,18,0.35)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.border = '0.5px solid transparent';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <img
                        src="/images/dicra/dpg.webp"
                        className="w-30 p-2 rounded-1 mb-3 wow scaleIn"
                        loading="lazy"
                        decoding="async"
                        width="81"
                        height="81"
                        style={{
                          backgroundColor: '#e9e3d6',
                          borderRadius: '8px',
                          display: 'inline-block',
                        }}
                        alt="Digital Public Goods"
                      />
                      <h4
                        style={{
                          letterSpacing: '0.05em',
                          flexShrink: 0,
                        }}
                      >
                        Digital Public Goods
                      </h4>
                      <p className="mb-0 dpg-text">
                        DiCRA, as a DPG, provides open geospatial and climate
                        datasets to drive inclusive, sustainable, and
                        climate-resilient growth.
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="swiper">
        <div className="swiper-wrapper">
          <div className="swiper-slide">
            <div
              className="swiper-inner"
              style={{
                backgroundImage: 'url(/images/dicra/video-cover-2.webp)',
                backgroundPosition: 'center',
                backgroundSize: 'cover'
              }}
              data-bgimage="url(/images/dicra/video-cover-2.webp) center"
            >
              {/* Warm, earthy overlay to match the terracotta theme */}
              <div
                className="abs w-100 h-100 top-0 start-0"
                style={{
                  background:
                    'linear-gradient(125deg, rgba(20,24,26,0.68) 0%, rgba(46,24,12,0.48) 45%, rgba(124,45,18,0.5) 100%)',
                }}
              ></div>
              <div
                className="abs w-100 h-100 top-0 start-0"
                style={{
                  background:
                    'radial-gradient(circle at 78% 24%, rgba(244,162,97,0.3), transparent 55%)',
                }}
              ></div>
              <div className="gradient-edge-top op-8"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
