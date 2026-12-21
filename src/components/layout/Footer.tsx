import { Link } from 'react-router-dom';
import { PORTAL_LINKS } from '@/config/urls';
import '../../pages/Home/Sections/darkband.css';
import './footer.css';

export default function Footer() {
  return (
    <footer className="section-dark dark-band">
      <div className="container relative z-2">
        <div className="row gx-5">
          <div className="col-lg-4 col-sm-6">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <img
                src="/images/dicra/nabard-dicra-undp.png"
                loading="lazy"
                decoding="async"
                className="logo-footer"
                width="165"
                // height="50"
                alt="DiCRA logo"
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
                }}
              >
                BETA
              </span> */}
            </div>
            <div className="spacer-20"></div>
            <p>
              DiCRA is a digital public good providing open-access geospatial
              datasets and analytics that strengthen climate-resilient
              agriculture across India.
            </p>

            {/* <div className="footer-socials mb-sm-30">
              <a aria-label="Facebook" href="#facebook">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 320 512"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14.4v97.8H80z" />
                </svg>
              </a>
              <a aria-label="LinkedIn" href="#linkedin">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 448 512"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
                </svg>
              </a>
            </div> */}
          </div>

          <div className="col-lg-5 col-sm-12 order-lg-1 order-sm-2">
            <div className="row">
              <div className="col-lg-7 col-sm-6">
                <div className="widget">
                  <h5>Thematic Portals</h5>
                  <ul>
                    <li>
                      <a
                        href={PORTAL_LINKS.geospatial}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="menu-item"
                      >
                        Geospatial Portal
                      </a>
                    </li>
                    <li>
                      <a
                        href={PORTAL_LINKS.climateMap}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="menu-item"
                      >
                        Climate Dashboard
                      </a>
                    </li>
                    <li>
                      <a
                        href={PORTAL_LINKS.cropYield}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="menu-item"
                      >
                        Crop Yield Estimation
                      </a>
                    </li>
                    <li>
                      <a
                        href={PORTAL_LINKS.weather}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="menu-item"
                      >
                        Weather
                      </a>
                    </li>
                    <li>
                      <a
                        href={PORTAL_LINKS.livestock}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="menu-item"
                      >
                        Livestock
                      </a>
                    </li>
                    {/* <li>
                      <a
                        href={PORTAL_LINKS.plp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="menu-item"
                      >
                        PLP
                      </a>
                    </li> */}
                  </ul>
                </div>
              </div>

              <div className="col-lg-5 col-sm-6">
                <div className="widget">
                  <h5>Menu</h5>
                  <ul>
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
                    <li>
                      <Link className="menu-item" to="/#usecase">
                        Thematic Portals
                      </Link>
                    </li>
                    <li>
                      <Link className="menu-item" to="/#analytics">
                        Analytics
                      </Link>
                    </li>
                    <li>
                      <Link className="menu-item" to="/#contact">
                        Contact
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-sm-6 order-lg-2 order-sm-1">
            <div className="widget">
              <h5>Contact Us</h5>
              <div className="fw-bold text-white d-flex align-items-center">
                <i className="icofont-location-pin me-2 id-color"></i>
                <span>Head Office</span>
              </div>
              Department of Climate Action and Sustainability (DCAS), NABARD
              Head Office, C-24, 'G' Block, Bandra-Kurla Complex (BKC), Mumbai,
              400051
              <div className="spacer-20"></div>
              <div className="fw-bold text-white d-flex align-items-center">
                <i className="icofont-envelope me-2 id-color"></i>
                <span>Email Us</span>
              </div>
              dicra.support@nabard.org
              <div className="spacer-20"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="subfooter">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div
                className="de-flex"
                style={{
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div
                  className="de-flex-col"
                  style={{
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Link
                    to="/terms"
                    style={{
                      marginRight: '16px',
                      textDecoration: 'none',
                      color: 'inherit',
                    }}
                  >
                    Terms &amp; Conditions
                  </Link>
                  <Link
                    to="/privacy"
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    Privacy Policy
                  </Link>
                </div>

                <div className="de-flex-col">
                  &copy; DiCRA 2026 - All Rights Reserved
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* decorative watermark: contoured fields + seedling + sun
          (agriculture + the geospatial/contour data theme) */}
      <div className="footer-deco" aria-hidden="true">
        <svg
          viewBox="0 0 520 380"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* sun */}
          <circle cx="118" cy="116" r="26" />
          <path d="M118 74V60M118 172v-14M76 116H62M174 116h-14M148 86l10-10M88 146l-10 10M148 146l10 10M88 86 78 76" />
          {/* contoured field furrows */}
          <path d="M-10 250C120 210 260 232 400 200S540 178 540 178" />
          <path
            d="M-10 285C120 250 260 272 400 240S540 220 540 220"
            opacity="0.85"
          />
          <path
            d="M-10 320C120 290 260 310 400 280S540 262 540 262"
            opacity="0.7"
          />
          <path
            d="M-10 355C120 330 260 348 400 320S540 304 540 304"
            opacity="0.55"
          />
          {/* seedling */}
          <g strokeWidth="2.4">
            <path d="M322 252V172" />
            <path d="M322 206c-20-10-34 0-38 15 18 2 34-6 38-15Z" />
            <path d="M322 190c20-10 36-2 40 13-18 3-34-5-40-13Z" />
          </g>
        </svg>
      </div>
    </footer>
  );
}
