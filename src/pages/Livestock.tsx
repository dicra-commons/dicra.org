import SEO from '@/components/layout/SEO';

export default function Livestock() {
  return (
    <>
      <SEO
        title="Livestock Monitoring & Analytics - DiCRA"
        description="Geospatial data and analytics for livestock feed assessment, water facility distribution, and animal husbandry resilience in India."
        path="/livestock"
        schema={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          "name": "DiCRA Livestock Monitoring & Analytics",
          "description": "Geospatial datasets and tools for livestock feed assessment, water facility distribution, and animal husbandry resilience in India.",
          "url": "https://dicra.org/livestock",
          "creator": {
            "@type": "Organization",
            "name": "DiCRA"
          }
        }}
      />
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section id="subheader" className="bg-dark text-light relative jarallax">
          <img src="/images/dicra/ls.webp" loading="lazy" decoding="async" className="jarallax-img" alt="Livestock grazing on green pastures representing DiCRA livestock portal" />
          <div className="container relative z-2">
            <div className="row gy-4 gx-5 align-items-center">
              <div className="col-lg-12">
                <div className="spacer-double sm-hide"></div>
                <h1 className="mb-3 wow fadeInUp" data-wow-delay=".2s" style={{ fontSize: '48px', textTransform: 'uppercase', color: '#fff' }}>
                  LIVESTOCK PORTAL
                </h1>
                <div className="border-bottom mb-3"></div>
                <ul className="crumb wow fadeInUp">
                  <li><a href="/">Home</a></li>
                  <li className="active">Livestock</li>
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
                <h5 className="wow fadeInRight">About the System</h5>
              </div>
              <div className="col-lg-9">
                <h3 className="wow fadeInRight" data-wow-delay=".2s">
                  The Climate Impact on Livestock platform is a comprehensive
                  geospatial decision-support system designed to assess,
                  monitor, and mitigate climate-related risks to India's
                  livestock sector. By integrating climate data, livestock
                  census information, infrastructure mapping, the platform
                  enables policymakers, veterinary officials, and livestock
                  managers to identify vulnerable regions and implement targeted
                  interventions for livestock welfare and productivity
                  enhancement.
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
                  <div className="rounded-1 w-90 overflow-hidden wow zoomIn">
                    <img
                      src="/images/dicra/comp-1.webp"
                      loading="lazy" decoding="async" className="w-100 wow scaleIn"
                      alt=""
                    />
                  </div>
                  <div
                    className="rounded-1 w-50 abs mb-min-50 end-0 bottom-0 z-2 overflow-hidden shadow-soft wow zoomIn"
                    data-wow-delay=".2s"
                  >
                    <img
                      src="/images/dicra/comp-2.webp"
                      loading="lazy" decoding="async" className="w-100 wow scaleIn"
                      data-wow-delay=".2s"
                      alt=""
                    />
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div
                  className="subtitle id-color wow fadeInUp"
                  data-wow-delay=".0s"
                >
                  Core Capabilities
                </div>
                <h2 className="wow fadeInUp" data-wow-delay=".2s">
                  Climate Risk Mapping
                </h2>
                <p className="wow fadeInUp" data-wow-delay=".4s">
                  The platform classifies regions based on their exposure to
                  climate extremes that directly impact livestock health and
                  productivity. Heat Load Index visualization identifies thermal
                  stress zones affecting milk yield, reproduction, and mortality
                  rates, while Cold Stress Zone mapping highlights high-altitude
                  and winter-sensitive areas requiring specialized
                  interventions. Rainfall variability analysis assesses both
                  excess rainfall impacts, including flooding of animal shelters
                  and deficit rainfall consequences. Integration with flood and
                  cyclone hazard data enables comprehensive impact analysis when
                  overlaid with cattle population distributions.
                </p>

                <div className="border-bottom mb-4"></div>

                <ul
                  className="ul-check fw-600 mb-4 wow fadeInUp"
                  data-wow-delay=".6s"
                >
                  <li>Heat and cold stress zone identification</li>
                  <li>Rainfall variability analysis</li>
                  <li>Hazard overlay with livestock population data</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-dark text-light">
          <div className="container">
            <div className="row gy-4 gx-5 align-items-center">
              {/*  Right Column: Feedback  */}
              <div className="col-lg-6">
                <div
                  className="subtitle id-color wow fadeInUp"
                  data-wow-delay=".0s"
                >
                  Core Capabilities
                </div>
                <h2 className="wow fadeInUp" data-wow-delay=".2s">
                  Vulnerability Mapping
                </h2>
                <p className="wow fadeInUp" data-wow-delay=".4s">
                  Comprehensive vulnerability assessment combines exposure to
                  climate hazards, sensitivity of livestock populations, and
                  adaptive capacity of communities. The system analyzes
                  feed-fodder availability by correlating rainfall patterns and
                  vegetation indices with fodder zones. Socio-economic
                  vulnerability is evaluated through gender-disaggregated
                  livestock ownership patterns. Rural infrastructure assessment
                  examines support systems such as water storage facilities,
                  fodder depots to determine regional resilience.
                </p>

                <div className="border-bottom mb-4"></div>

                <ul
                  className="ul-check fw-600 mb-4 wow fadeInUp"
                  data-wow-delay=".6s"
                >
                  <li>Multi-dimensional vulnerability scoring</li>
                  <li>
                    Fodder availability mapping linked to vegetation and
                    rainfall data
                  </li>
                </ul>

                <div className="border-bottom mb-4"></div>
              </div>

              <div className="col-lg-6">
                <div className="relative">
                  <div
                    className="relative overflow-hidden z-2 mb-5 rounded-1 mb-4 w-90 soft-shadow wow zoomIn"
                  >
                    <img
                      src="/images/dicra/uc-3.webp"
                      loading="lazy" decoding="async" className="w-100 wow scaleIn"
                      data-wow-duration="1s"
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="container relative z-1">
            <div className="row g-4 gx-5 align-items-center">
              <div className="col-lg-6">
                <div className="relative">
                  <div
                    className="relative overflow-hidden z-2 mb-5 rounded-1 mb-4 w-60 soft-shadow wow zoomIn"
                  >
                    <img
                      src="/images/dicra/about-1.webp"
                      loading="lazy" decoding="async" className="w-100 wow scaleIn"
                      data-wow-duration="1s"
                      alt=""
                    />
                  </div>

                  <div
                    className="abs overflow-hidden top-0 end-0 mt-5 rounded-1 mb-4 w-60 wow zoomIn"
                    data-wow-delay=".2s"
                  >
                    <img
                      src="/images/dicra/about-2.webp"
                      loading="lazy" decoding="async" className="w-100 wow scaleIn"
                      data-wow-duration="1s"
                      alt=""
                    />
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div
                  className="subtitle id-color wow fadeInUp"
                  data-wow-delay=".0s"
                >
                  Core Capabilities
                </div>
                <h2 className="wow fadeInUp" data-wow-delay=".2s">
                  Interactive Livestock Dashboard
                </h2>
                <p className="wow fadeInUp" data-wow-delay=".4s">
                  The platform provides a sophisticated visual interface
                  enabling users to explore, compare, and analyze
                  livestock-related data across spatial and thematic dimensions
                  through an intuitive, pan/zoom-enabled geospatial dashboard
                  with support for both raster and vector datasets.
                </p>

                <p className="wow fadeInUp" data-wow-delay=".4s">
                  The Layer Selection Panel organizes datasets under thematic
                  categories including Climate Exposure, Veterinary
                  Infrastructure, Cattle Census, Market Access, and
                  Socio-economic Indicators. Administrative Boundary Selection
                  allows viewing at state, district, or custom boundary levels
                  with automatic metric updates. The Dynamic Detail Section
                  displays location-specific information including livestock
                  population by species, vulnerability scores with
                  interpretations, climate risk indicators, and infrastructure
                  counts. Statistics and Trends features provide time-series
                  analysis of livestock exposure through interactive charts,
                  facilitating cross-district comparisons and climate
                  correlation analysis.
                </p>

                <div className="border-bottom mb-4"></div>

                <ul
                  className="ul-check fw-600 mb-4 wow fadeInUp"
                  data-wow-delay=".6s"
                >
                  <li>
                    Multi-layer geospatial visualization with thematic base map
                    options
                  </li>
                  <li>
                    Hierarchical administrative boundary analysis with custom
                    area selection
                  </li>
                  <li>
                    Real-time weather alerts impacting livestock operations
                  </li>
                  <li>Comparative vulnerability assessment across regions</li>
                  <li>Interactive charts and trend analysis tools</li>
                </ul>

                <div className="border-bottom mb-4"></div>
              </div>
            </div>
          </div>

          <div className="spacer-double"></div>
        </section>
      </div>
    </>
  );
}
