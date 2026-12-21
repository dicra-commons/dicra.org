import SEO from '@/components/layout/SEO';

export default function Terms() {
  return (
    <>
      <SEO
        title="Terms & Conditions - DiCRA"
        description="Review the terms and conditions governing the use of the DiCRA platform, open data, and resources."
        path="/terms"
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "DiCRA Terms and Conditions",
          "description": "Terms and conditions governing the use of the DiCRA digital public good platform.",
          "url": "https://dicra.org/terms"
        }}
      />
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section id="subheader" className="bg-dark text-light relative jarallax">
          <img src="/images/dicra/Background.webp" loading="lazy" decoding="async" className="jarallax-img" alt="Abstract agricultural network background representing terms and conditions" />
          <div className="container relative z-2">
            <div className="row gy-4 gx-5 align-items-center">
              <div className="col-lg-12">
                <div className="spacer-double sm-hide"></div>
                <h1 className="mb-3 wow fadeInUp" data-wow-delay=".2s" style={{ fontSize: '48px', textTransform: 'uppercase', color: '#fff' }}>
                  Terms and Conditions
                </h1>
                <div className="border-bottom mb-3"></div>
                <ul className="crumb wow fadeInUp">
                  <li><a href="/">Home</a></li>
                  <li className="active">Terms and Conditions</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="gradient-edge-bottom h-50"></div>
          <div className="sw-overlay"></div>
        </section>

        <section>
          <div className="container">
            <div className="row gx-5">
              <div className="col-lg-12">
                <div className="blog-read">
                  

                  <p>
                    <strong style={{ 'fontSize': '18px' }}
                      >1. Introduction and Acceptance</strong
                    >
                  </p>
                  <p>
                    By accessing or using DiCRA, you acknowledge that you have
                    read, understood, and agree to be bound by these Terms and
                    Conditions. This platform is committed to the principles of
                    open data, transparency, and public benefit as defined by
                    the Digital Public Goods Alliance (DPGA) standards.
                  </p>

                  <p>
                    <strong style={{ 'fontSize': '18px' }}
                      >2. About the Platform</strong
                    >
                  </p>
                  <p>
                    DiCRA is an open-source geospatial visualization system
                    designed to provide free and unrestricted access to public
                    data layers. The platform operates without user registration
                    requirements and enables users to:
                  </p>
                  <ul>
                    <li>
                      Visualize various geospatial data layers through
                      interactive GIS interfaces
                    </li>
                    <li>
                      Access, explore, and analyze publicly available datasets
                    </li>
                    <li>
                      Download data for personal, educational, research, or
                      commercial projects
                    </li>
                    <li>
                      Utilize the platform's tools and features without any
                      access barriers
                    </li>
                  </ul>
                  <p>
                    All data made available through this platform is sourced
                    from open data repositories and is provided in accordance
                    with their respective licensing terms.
                  </p>

                  <p>
                    <strong style={{ 'fontSize': '18px' }}
                      >3. Open Source and Digital Public Goods
                      Commitment</strong
                    >
                  </p>
                  <p>
                    This platform is developed and maintained as a Digital
                    Public Good, adhering to the DPG Standard. The platform's
                    source code is openly available under [specify open source
                    license, e.g., MIT License, GPL v3, Apache 2.0], and all
                    platform components utilize open-source technologies and
                    frameworks.
                  </p>
                  <ul>
                    <li>
                      The platform source code is publicly accessible and can be
                      freely modified, distributed, and reused
                    </li>
                    <li>
                      All datasets are sourced from open data providers and
                      respect their original licensing terms
                    </li>
                    <li>
                      No proprietary software or closed-source dependencies are
                      utilized
                    </li>
                    <li>
                      The platform promotes equitable access to information for
                      all users globally
                    </li>
                  </ul>

                  <p>
                    <strong style={{ 'fontSize': '18px' }}
                      >4. Data Usage and Licensing</strong
                    >
                  </p>
                  <p>
                    <strong style={{ 'fontSize': '16px' }}>4.1 Data Sources</strong>
                  </p>
                  <p>
                    All data visualized and made available for download on this
                    platform is obtained from publicly available open data
                    sources. Each dataset retains its original licensing terms
                    as specified by the data provider.
                  </p>
                  <p>
                    <strong style={{ 'fontSize': '16px' }}>4.2 Data Downloads</strong>
                  </p>
                  <p>
                    Users are free to download any data available on this
                    platform for:
                  </p>
                  <ul>
                    <li>Personal use</li>
                    <li>Educational purposes</li>
                    <li>Research and academic projects</li>
                    <li>Commercial applications</li>
                    <li>
                      Redistribution (subject to original data license terms)
                    </li>
                  </ul>
                  <p>When downloading and using data, users must:</p>
                  <ul>
                    <li>
                      Respect the original data license terms specified for each
                      dataset
                    </li>
                    <li>
                      Provide appropriate attribution to the original data
                      sources as required
                    </li>
                    <li>
                      Not misrepresent data sources or claim original authorship
                    </li>
                    <li>
                      Comply with any use restrictions specified in the original
                      data licenses
                    </li>
                  </ul>
                  <p>
                    <strong style={{ 'fontSize': '16px' }}
                      >4.3 Common Data Licenses</strong
                    >
                  </p>
                  <p>
                    Data on this platform may be available under various open
                    licenses including but not limited to:
                  </p>
                  <ul>
                    <li>Creative Commons licenses (CC BY, CC BY-SA, CC0)</li>
                    <li>Open Data Commons licenses (ODC-By, ODC-ODbL, PDDL)</li>
                    <li>Government open data licenses</li>
                    <li>Public domain dedications</li>
                  </ul>
                  <p>
                    Specific license information for each dataset is clearly
                    indicated within the platform interface and metadata.
                  </p>

                  <p>
                    <strong style={{ 'fontSize': '18px' }}>5. Platform Usage</strong>
                  </p>
                  <p>
                    <strong style={{ 'fontSize': '16px' }}
                      >5.1 No Registration Required</strong
                    >
                  </p>
                  <p>
                    This platform does not require user registration, account
                    creation, or sign-up processes. All features and data are
                    accessible immediately upon visiting the platform.
                  </p>
                  <p>
                    <strong style={{ 'fontSize': '16px' }}>5.2 Permitted Uses</strong>
                  </p>
                  <ul>
                    <li>
                      Access and use all platform features without restrictions
                    </li>
                    <li>Visualize and analyze any available data layers</li>
                    <li>Download data in available formats</li>
                    <li>
                      Share links to specific visualizations or data layers
                    </li>
                    <li>
                      Embed or integrate platform features into other websites
                      or applications (where technically supported)
                    </li>
                    <li>
                      Use the platform for personal, educational, research, or
                      commercial purposes
                    </li>
                  </ul>
                  <p>
                    <strong style={{ 'fontSize': '16px' }}>5.3 Prohibited Uses</strong>
                  </p>
                  <ul>
                    <li>
                      Attempt to compromise the security or integrity of the
                      platform
                    </li>
                    <li>
                      Use automated systems (bots, scrapers) in a manner that
                      places unreasonable load on platform infrastructure
                    </li>
                    <li>
                      Misrepresent data or create misleading visualizations with
                      intent to deceive
                    </li>
                    <li>
                      Use the platform for illegal activities or purposes that
                      violate applicable laws
                    </li>
                    <li>
                      Interfere with other users' access to or use of the
                      platform
                    </li>
                    <li>
                      Remove, obscure, or alter any data attribution or
                      licensing information
                    </li>
                  </ul>

                  <p>
                    <strong style={{ 'fontSize': '18px' }}
                      >6. Data Accuracy and Disclaimer</strong
                    >
                  </p>
                  <p>
                    <strong style={{ 'fontSize': '16px' }}>6.1 No Warranty</strong>
                  </p>
                  <p>
                    This platform and all data are provided "as is" and "as
                    available" without warranties of any kind, either express or
                    implied, including but not limited to warranties of
                    accuracy, completeness, timeliness, or fitness for a
                    particular purpose.
                  </p>
                  <p>
                    <strong style={{ 'fontSize': '16px' }}>6.2 Data Accuracy</strong>
                  </p>
                  <p>
                    While we strive to present accurate and up-to-date
                    information:
                  </p>
                  <ul>
                    <li>
                      Data accuracy depends on the quality and currency of
                      source datasets
                    </li>
                    <li>
                      We do not independently verify or validate all data points
                    </li>
                    <li>
                      Datasets may contain errors, omissions, or outdated
                      information
                    </li>
                    <li>
                      Users are responsible for independently verifying data
                      accuracy for critical applications
                    </li>
                  </ul>
                  <p>
                    <strong style={{ 'fontSize': '16px' }}
                      >6.3 Limitation of Liability</strong
                    >
                  </p>
                  <p>
                    To the maximum extent permitted by law, the platform
                    operators, contributors, and data providers shall not be
                    liable for any direct, indirect, incidental, consequential,
                    or special damages arising from:
                  </p>
                  <ul>
                    <li>Use or inability to use the platform</li>
                    <li>
                      Reliance on data or information provided through the
                      platform
                    </li>
                    <li>Errors, inaccuracies, or omissions in data</li>
                    <li>Interruptions or unavailability of the platform</li>
                    <li>
                      Any other matter relating to the platform or its content
                    </li>
                  </ul>

                  <p>
                    <strong style={{ 'fontSize': '18px' }}
                      >7. Third-Party Data and Links</strong
                    >
                  </p>
                  <p>
                    This platform may contain links to third-party websites,
                    data sources, or services. We do not control, endorse, or
                    assume responsibility for:
                  </p>
                  <ul>
                    <li>
                      Content, accuracy, or practices of third-party sites
                    </li>
                    <li>Privacy policies of external data providers</li>
                    <li>
                      Availability or reliability of third-party resources
                    </li>
                  </ul>
                  <p>
                    Users access third-party resources at their own risk and
                    should review their respective terms and policies.
                  </p>

                  <p>
                    <strong style={{ 'fontSize': '18px' }}
                      >8. Intellectual Property</strong
                    >
                  </p>
                  <p>
                    <strong style={{ 'fontSize': '16px' }}>8.1 Platform Code</strong>
                  </p>
                  <p>
                    The platform's source code is licensed under [specify
                    license] and is freely available for use, modification, and
                    distribution in accordance with the license terms.
                  </p>
                  <p>
                    <strong style={{ 'fontSize': '16px' }}>8.2 Data Rights</strong>
                  </p>
                  <p>
                    All data retains the intellectual property rights and
                    licensing terms of the original data providers. This
                    platform claims no ownership over datasets made available
                    through the interface.
                  </p>
                  <p>
                    <strong style={{ 'fontSize': '16px' }}
                      >8.3 Platform Branding</strong
                    >
                  </p>
                  <p>
                    Platform names, logos, and branding materials may be
                    trademarked. Use of these materials may be subject to
                    separate attribution or usage guidelines.
                  </p>

                  <p>
                    <strong style={{ 'fontSize': '18px' }}
                      >9. Modifications to Terms</strong
                    >
                  </p>
                  <p>
                    We reserve the right to modify these Terms and Conditions at
                    any time. Changes will be effective immediately upon posting
                    to the platform. Continued use of the platform following any
                    changes constitutes acceptance of the modified terms. Users
                    are encouraged to periodically review these terms for
                    updates.
                  </p>

                  <p>
                    <strong style={{ 'fontSize': '18px' }}
                      >10. Governing Law and Jurisdiction</strong
                    >
                  </p>
                  <p>
                    These Terms and Conditions shall be governed by and
                    construed in accordance with the laws of courts. Any disputes arising from or relating to the
                    platform shall be subject to the exclusive jurisdiction of
                    the courts.
                  </p>

                  {/*  <p>
                    <strong style={{ 'fontSize': '18px' }}
                      >11. Contact Information</strong
                    >
                  </p>
                  <p>
                    For questions, concerns, or feedback regarding these Terms
                    and Conditions, please contact:<br />
                    [Organization Name]<br />
                    Email: [contact email]<br />
                    Website: [website URL]<br />
                    Address: [physical address if applicable]
                  </p>  */}
                </div>

                <div className="spacer-single"></div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
