import SEO from '@/components/layout/SEO';

export default function Weather() {
  return (
    <>
      <SEO
        title="Weather Analytics & Climate Insights - DiCRA"
        description="Access geospatial weather data, historical trends, and climate forecasting tools for climate-resilient agricultural decision making in India."
        path="/weather"
        schema={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          "name": "DiCRA Weather Portal & Climate Datasets",
          "description": "Geospatial weather observations, historical trends, and climate forecasting tools for agriculture in India.",
          "url": "https://dicra.org/weather",
          "creator": {
            "@type": "Organization",
            "name": "DiCRA"
          }
        }}
      />
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section id="subheader" className="bg-dark text-light relative jarallax">
          <img src="/images/dicra/ls.webp" loading="lazy" decoding="async" className="jarallax-img" alt="Storm clouds and agricultural landscape representing DiCRA weather portal" />
          <div className="container relative z-2">
            <div className="row gy-4 gx-5 align-items-center">
              <div className="col-lg-12">
                <div className="spacer-double sm-hide"></div>
                <h1 className="mb-3 wow fadeInUp" data-wow-delay=".2s" style={{ fontSize: '48px', textTransform: 'uppercase', color: '#fff' }}>
                  WEATHER PORTAL
                </h1>
                <div className="border-bottom mb-3"></div>
                <ul className="crumb wow fadeInUp">
                  <li><a href="/">Home</a></li>
                  <li className="active">Weather</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="gradient-edge-bottom h-50"></div>
          <div className="sw-overlay"></div>
        </section>

        <section>
          <div className="container">
            <div className="row">
              <div className="col-lg-3">
                <h5 className="wow fadeInRight">About the Platform</h5>
              </div>
              <div className="col-lg-9">
                <h3 className="wow fadeInRight" data-wow-delay=".2s">
                  The DiCRA Weather Portal is an advanced weather intelligence
                  platform designed to serve upon a robust network of 100's of
                  weather stations spanning 28 states, the portal will provide
                  real-time weather data, forecasts, and actionable insights to
                  support informed decision-making. By integrating cutting-edge
                  data visualization with authoritative sources, the platform
                  delivers accurate, location-specific weather intelligence
                  through an intuitive interface.
                </h3>

                <div className="spacer-single"></div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-light">
          <div className="container">
            <div className="row gy-4 gx-5 align-items-center">
              <div className="col-lg-6">
                <div className="relative">
                  <div
                    className="relative overflow-hidden z-2 mb-5 rounded-1 mb-4 w-60 soft-shadow wow zoomIn">
                    <img
                      src="/images/dicra/about-1.webp"
                      loading="lazy" decoding="async" className="w-100 wow scaleIn"
                      data-wow-duration="1s"
                      alt="" />
                  </div>

                  <div
                    className="abs overflow-hidden top-0 end-0 mt-5 rounded-1 mb-4 w-60 wow zoomIn"
                    data-wow-delay=".2s">
                    <img
                      src="/images/dicra/about-2.webp"
                      loading="lazy" decoding="async" className="w-100 wow scaleIn"
                      data-wow-duration="1s"
                      alt="" />
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div
                  className="subtitle id-color wow fadeInUp"
                  data-wow-delay=".0s">
                  Core Capabilities
                </div>
                <h2 className="wow fadeInUp" data-wow-delay=".2s">
                  Interactive Weather Mapping
                </h2>
                <p className="wow fadeInUp" data-wow-delay=".4s">
                  The portal features an interactive map interface allowing
                  users to access location-specific weather through geolocation,
                  intelligent search with auto-completion, or pin-drop
                  selection. The map displays the comprehensive weather station
                  network with density indicators providing insight into data
                  coverage quality.
                </p>

                <div className="border-bottom mb-4"></div>

                <ul
                  className="ul-check fw-600 mb-4 wow fadeInUp"
                  data-wow-delay=".6s">
                  <li>
                    Automatic geolocation and advanced search functionality
                  </li>
                  <li>
                    Interactive map with real-time station network visualization
                  </li>
                  <li>Proximity alerts when nearest station exceeds 10 km</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="row gy-4 gx-5 align-items-center">
              <div className="col-lg-6">
                <div
                  className="subtitle id-color wow fadeInUp"
                  data-wow-delay=".0s">
                  Core Capabilities
                </div>
                <h2 className="wow fadeInUp" data-wow-delay=".2s">
                  Real-Time Weather & Alerts
                </h2>
                <p className="wow fadeInUp" data-wow-delay=".4s">
                  Comprehensive current weather parameters, temperature,
                  humidity, wind, pressure, and precipitation, are displayed with
                  data source transparency. The platform integrates directly
                  with IMD and Common Alerting Protocol (CAP) feeds to deliver
                  timely alerts for severe weather events using standardized
                  color-coding (Red, Orange, Yellow).
                </p>

                <div className="border-bottom mb-4"></div>

                <ul
                  className="ul-check fw-600 mb-4 wow fadeInUp"
                  data-wow-delay=".6s">
                  <li>
                    Real-time weather data with station identification and
                    distance
                  </li>
                  <li>IMD and CAP integration for authoritative alerts</li>
                  <li>
                    Dedicated alerts page for comprehensive emergency
                    information
                  </li>
                </ul>

                <div className="border-bottom mb-4"></div>
              </div>

              <div className="col-lg-6">
                <div className="relative">
                  <div className="rounded-1 w-90 overflow-hidden wow zoomIn">
                    <img
                      src="/images/dicra/os-2.webp"
                      loading="lazy" decoding="async" className="w-100 wow scaleIn"
                      alt="" />
                  </div>
                  <div
                    className="rounded-1 w-50 abs mb-min-50 end-0 bottom-0 z-2 overflow-hidden shadow-soft wow zoomIn"
                    data-wow-delay=".2s">
                    <img
                      src="/images/dicra/about-2.webp"
                      loading="lazy" decoding="async" className="w-100 wow scaleIn"
                      data-wow-delay=".2s"
                      alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-dark text-light">
          <div className="container">
            <div className="row gy-4 gx-5 align-items-center">
              <div className="col-lg-6">
                <div className="relative">
                  <div
                    className="relative overflow-hidden z-2 mb-5 rounded-1 mb-4 w-90 soft-shadow wow zoomIn">
                    <img
                      src="/images/dicra/feedback.webp"
                      loading="lazy" decoding="async" className="w-100 wow scaleIn"
                      data-wow-duration="1s"
                      alt="" />
                  </div>
                </div>
              </div>

              {/*  Right Column: Feedback  */}
              <div className="col-lg-6">
                <div
                  className="subtitle id-color wow fadeInUp"
                  data-wow-delay=".0s">
                  Core Capabilities
                </div>
                <h2 className="wow fadeInUp" data-wow-delay=".2s">
                  Agricultural Advisory
                </h2>
                <p className="wow fadeInUp" data-wow-delay=".4s">
                  A dedicated Agri-Advisory section integrates advisories,
                  providing farmers with weather-based guidance on irrigation
                  scheduling, pesticide application timing, and crop protection
                  measures tailored to local conditions.
                </p>

                <div className="border-bottom mb-4"></div>

                <ul
                  className="ul-check fw-600 mb-4 wow fadeInUp"
                  data-wow-delay=".6s">
                  <li>ICAR AMFU advisory integration</li>
                  <li>Weather-based farming recommendations</li>
                  <li>Crop-specific guidance for regional practices</li>
                </ul>

                <div className="border-bottom mb-4"></div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-light">
          <div className="container relative z-1">
            <div className="row g-4 gx-5 align-items-center">
              <div className="col-lg-6">
                <div
                  className="subtitle id-color wow fadeInUp"
                  data-wow-delay=".0s">
                  Core Capabilities
                </div>
                <h2 className="wow fadeInUp" data-wow-delay=".2s">
                  Forecasting & Historical Analysis
                </h2>
                <p className="wow fadeInUp" data-wow-delay=".4s">
                  Users can access 48-hour hourly forecasts with interactive
                  charts and 7-day daily forecasts including temperature ranges,
                  conditions, and wind predictions. Historical data tools enable
                  visualization of weather trends across custom periods,
                  multi-station comparisons, and CSV export for offline
                  analysis.
                </p>

                <div className="border-bottom mb-4"></div>

                <ul
                  className="ul-check fw-600 mb-4 wow fadeInUp"
                  data-wow-delay=".6s">
                  <li>Short-term hourly and week-long daily forecasts</li>
                  <li>Interactive historical data visualization</li>
                  <li>Multi-station comparison and data export capabilities</li>
                </ul>

                <div className="border-bottom mb-4"></div>
              </div>

              <div className="col-lg-6">
                <div className="relative">
                  <div className="rounded-1 w-90 overflow-hidden wow zoomIn">
                    <img
                      src="/images/dicra/comp-1.webp"
                      loading="lazy" decoding="async" className="w-100 wow scaleIn"
                      alt="" />
                  </div>
                  <div
                    className="rounded-1 w-50 abs mb-min-50 end-0 bottom-0 z-2 overflow-hidden shadow-soft wow zoomIn"
                    data-wow-delay=".2s">
                    <img
                      src="/images/dicra/uc-1.webp"
                      loading="lazy" decoding="async" className="w-100 wow scaleIn"
                      data-wow-delay=".2s"
                      alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="spacer-double"></div>
        </section>
      </div>
    </>
  );
}
