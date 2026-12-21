import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PORTAL_LINKS } from '@/config/urls';
import { Accessibility } from 'lucide-react';
import { AccessibilityMenu } from '@/components/AccessibilityMenu';

const PORTAL_ICONS: Record<string, React.ReactNode> = {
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
  // plp: (
  //   <>
  //     <rect x="5" y="4" width="14" height="17" rx="2" />
  //     <path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" />
  //     <path d="M9 11h6M9 15h4" />
  //   </>
  // ),
};

function HeaderIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: string;
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ display: 'inline-block', verticalAlign: 'middle' }}
      data-icon={name}
    >
      {PORTAL_ICONS[name]}
    </svg>
  );
}

const THEMATIC_PORTALS: { name: string; icon: string; href: string; soon?: boolean }[] = [
  {
    name: 'Geospatial Dashboard',
    icon: 'layers',
    href: PORTAL_LINKS.geospatial,
  },
  {
    name: 'Climate Dashboard',
    icon: 'globe',
    href: PORTAL_LINKS.climateMap,
  },
  {
    name: 'Crop Yield Estimation',
    icon: 'crop',
    href: PORTAL_LINKS.cropYield,
  },
  {
    name: 'Livestock',
    icon: 'cow',
    href: PORTAL_LINKS.livestock,
  },
  {
    name: 'Weather',
    icon: 'weather',
    href: PORTAL_LINKS.weather,
  },
  // {
  //   name: 'PLP Insights',
  //   icon: 'plp',
  //   href: PORTAL_LINKS.plp,
  // },
];

interface HeaderProps {
  isSolid?: boolean;
}

export default function Header({ isSolid = false }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const [smaller, setSmaller] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Sticky "smaller" header on scroll (desktop), mirrors designesia's scrolling()
  useEffect(() => {
    const onScroll = () => {
      const y = window.pageYOffset || document.documentElement.scrollTop;
      setSmaller(y > 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile breakpoint (matches the legacy enquire register at 993px)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 993px)');
    const apply = () => {
      setIsMobile(mq.matches);
      if (!mq.matches) setMenuOpen(false);
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const className = [
    isSolid ? 'solid-blue-header' : 'transparent',
    smaller && !isMobile ? 'smaller' : '',
    isMobile ? 'header-mobile' : '',
    menuOpen ? 'menu-open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header
      className={className}
      style={menuOpen ? { height: '100vh' } : undefined}
    >
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="de-flex sm-pt10">
              <div className="de-flex-col">
                {/* logo begin */}
                <div
                  id="logo"
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <img
                      loading="lazy"
                      decoding="async"
                      className="logo-main"
                      src="/images/dicra/nabard-dicra-undp.png"
                      // width="165"
                      // height="50"
                      style={{
                        // height: '50px',
                        width: 'auto',
                        scale: '1.3',
                        marginLeft: '15px',
                      }}
                      alt="DiCRA Logo"
                    />
                    <img
                      loading="lazy"
                      decoding="async"
                      className="logo-mobile"
                      src="/images/dicra/nabard-dicra-undp.png"
                      // width="50"
                      // height="50"
                      style={{
                        // height: '50px',
                        width: 'auto'
                      }}
                      alt="DiCRA Mobile Logo"
                    />
                    {/* <span
                      style={{
                        background: 'white',
                        color: '#c2410c',
                        fontSize: '12px',
                        fontWeight: 700,
                        padding: '1px 5px',
                        borderRadius: '3px',
                        lineHeight: 1,
                        marginLeft: '20px',
                      }}
                    >
                      BETA
                    </span> */}
                  </div>
                </div>
                {/* logo end */}
              </div>

              <div
                className="de-flex-col header-col-mid"
                role="navigation"
                aria-label="Main"
              >
                {/* main menu begin */}
                <ul
                  id="mainmenu"
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest('a'))
                      setMenuOpen(false);
                  }}
                >
                  <li>
                    <Link className="menu-item" to="/">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link className="menu-item" to="/#about">
                      About
                    </Link>
                  </li>
                  <li className="has-child">
                    {isMobile ? (
                      <Link className="menu-item" to="/#usecase">
                        Thematic Portals
                      </Link>
                    ) : (
                      <a
                        className="menu-item"
                        href="#"
                        onClick={(e) => e.preventDefault()}
                      >
                        Thematic Portals
                      </a>
                    )}
                    <ul className="dropdown-menu-custom">
                      {THEMATIC_PORTALS.map((portal) => (
                        <li key={portal.name}>
                          <a
                            href={portal.soon ? undefined : portal.href}
                            target={portal.soon ? undefined : '_blank'}
                            rel={
                              portal.soon ? undefined : 'noopener noreferrer'
                            }
                            onClick={
                              portal.soon
                                ? (e) => e.preventDefault()
                                : undefined
                            }
                            style={
                              portal.soon
                                ? { cursor: 'default', opacity: 0.7 }
                                : undefined
                            }
                          >
                            <div className="dropdown-item-content">
                              <HeaderIcon
                                name={portal.icon}
                                className="w-5 h-5"
                              />
                              <span>{portal.name}</span>
                            </div>
                            {portal.soon && (
                              <span className="dropdown-soon-badge">
                                Coming Soon
                              </span>
                            )}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                  <li>
                    <Link className="menu-item" to="/#analytics">
                      Knowledge Hub
                    </Link>
                  </li>
                  <li>
                    <Link className="menu-item" to="/#contact">
                      Contact
                    </Link>
                  </li>
                </ul>
                {/* main menu end */}
              </div>

              <div className="de-flex-col">
                <div className="menu_side_area d-flex align-items-center gap-3">
                  <button
                    type="button"
                    className="hc-toggle"
                    onClick={() => setA11yOpen(true)}
                    aria-label="Accessibility options"
                    aria-haspopup="dialog"
                    aria-expanded={a11yOpen}
                    title="Accessibility options"
                  >
                    <Accessibility size={20} aria-hidden="true" />
                  </button>
                  {/* <a
                    href="https://www.nabard.org/EngDefault.aspx"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="/images/dicra/nabard.svg"
                      alt="NABARD"
                      loading="lazy"
                      decoding="async"
                      className="logo-main"
                      width="175"
                      height="50"
                      style={{ height: '50px', width: 'auto' }}
                    />
                  </a> */}

                  {/* <a
                    href="https://www.undp.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="/images/dicra/undp.svg"
                      alt="UNDP"
                      loading="lazy"
                      decoding="async"
                      className="logo-main"
                      width="25"
                      height="50"
                      style={{ height: '50px', width: 'auto' }}
                    />
                  </a>

                  <a
                    href="https://misteo.co/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="/images/dicra/misteo-white.svg"
                      alt="misteo"
                      loading="lazy"
                      decoding="async"
                      className="logo-main"
                      width="50"
                      height="50"
                      style={{ height: '50px', width: '50px' }}
                    />
                  </a> */}

                  {/* hamburger menu button */}
                  <span
                    id="menu-btn"
                    className={menuOpen ? 'menu-open' : ''}
                    onClick={() => setMenuOpen((o) => !o)}
                  ></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <AccessibilityMenu open={a11yOpen} onClose={() => setA11yOpen(false)} />
    </header>
  );
}
