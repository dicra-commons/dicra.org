import SEO from '@/components/layout/SEO';

export default function Privacy() {
  return (
    <>
      <SEO
        title="Privacy Policy - DiCRA"
        description="Read our privacy policy to understand how DiCRA collects, uses, and protects user data and privacy rights."
        path="/privacy"
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "DiCRA Privacy Policy",
          "description": "Privacy policy governing the use of the DiCRA digital public good platform.",
          "url": "https://dicra.org/privacy"
        }}
      />
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section id="subheader" className="bg-dark text-light relative jarallax">
          <img src="/images/dicra/Background.webp" loading="lazy" decoding="async" className="jarallax-img" alt="Abstract agricultural network background representing privacy policy" />
          <div className="container relative z-2">
            <div className="row gy-4 gx-5 align-items-center">
              <div className="col-lg-12">
                <div className="spacer-double sm-hide"></div>
                <h1 className="mb-3 wow fadeInUp" data-wow-delay=".2s" style={{ fontSize: '48px', textTransform: 'uppercase', color: '#fff' }}>
                  Privacy Policy
                </h1>
                <div className="border-bottom mb-3"></div>
                <ul className="crumb wow fadeInUp">
                  <li><a href="/">Home</a></li>
                  <li className="active">Privacy Policy</li>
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
                    <strong style={{ 'fontSize': '18px' }}>1. Introduction</strong>
                  </p>
                  <p>
                    This Privacy Policy describes how our Digital Public Goods
                    platform handles information. We are committed to
                    transparency and protecting user privacy. This platform is
                    designed to minimize data collection and operates without
                    user accounts or registration requirements.
                  </p>

                  <p>
                    <strong style={{ 'fontSize': '18px' }}
                      >2. Information We Do Not Collect</strong
                    >
                  </p>
                  <p>
                    <strong>No Personal Identification:</strong> This platform
                    does not require or collect:
                  </p>
                  <ul>
                    <li>Names, email addresses, or contact information</li>
                    <li>User accounts or login credentials</li>
                    <li>Personal profiles or user-generated content</li>
                    <li>Payment or financial information</li>
                    <li>
                      Location data beyond what is necessary for map
                      functionality
                    </li>
                    <li>
                      Browsing history or user preferences across sessions
                    </li>
                  </ul>

                  <p>
                    <strong style={{ 'fontSize': '18px' }}
                      >3. Information Automatically Collected</strong
                    >
                  </p>
                  <p>
                    <strong style={{ 'fontSize': '16px' }}
                      >3.1 Technical Information</strong
                    >
                  </p>
                  <p>
                    Like most websites, our servers may automatically collect
                    certain technical information when you access the platform:
                  </p>
                  <ul>
                    <li>
                      IP addresses (anonymized or aggregated where possible)
                    </li>
                    <li>Browser type and version</li>
                    <li>Operating system</li>
                    <li>Date and time of access</li>
                    <li>Pages visited and features accessed</li>
                    <li>Referring website addresses</li>
                  </ul>
                  <p>
                    <strong>Purpose:</strong> This information is collected
                    solely for:
                  </p>
                  <ul>
                    <li>Maintaining platform security and preventing abuse</li>
                    <li>
                      Analyzing aggregate usage patterns to improve the platform
                    </li>
                    <li>Troubleshooting technical issues</li>
                    <li>Ensuring optimal platform performance</li>
                  </ul>
                  <p>
                    <strong>Retention:</strong> Server logs are retained only
                    for the minimum period necessary, typically not exceeding 90
                    days, after which they are automatically deleted.
                  </p>

                  <p>
                    <strong style={{ 'fontSize': '16px' }}
                      >3.2 Cookies and Similar Technologies</strong
                    >
                  </p>
                  <p>
                    <strong>Essential Cookies Only:</strong> This platform uses
                    only essential technical cookies required for platform
                    functionality, such as:
                  </p>
                  <ul>
                    <li>
                      Session management for map state and layer selections
                    </li>
                    <li>
                      Temporary storage of user preferences during a single
                      browsing session
                    </li>
                    <li>
                      Security tokens to prevent cross-site request forgery
                    </li>
                  </ul>
                  <p><strong>No Tracking:</strong> We do not use:</p>
                  <ul>
                    <li>Analytics cookies or tracking pixels</li>
                    <li>Third-party advertising cookies</li>
                    <li>Social media tracking tools</li>
                    <li>Cross-site tracking technologies</li>
                  </ul>
                  <p>
                    <strong>Cookie Control:</strong> Users can disable cookies
                    through their browser settings, though this may limit
                    certain platform features.
                  </p>

                  <p>
                    <strong style={{ 'fontSize': '18px' }}
                      >4. How We Use Information</strong
                    >
                  </p>
                  <p>
                    The minimal technical information we collect is used
                    exclusively for:
                  </p>
                  <ul>
                    <li>
                      <strong>Platform Operation:</strong> Delivering core
                      functionality and features
                    </li>
                    <li>
                      <strong>Security:</strong> Protecting against malicious
                      activities, spam, and abuse
                    </li>
                    <li>
                      <strong>Performance Optimization:</strong> Identifying and
                      resolving technical issues
                    </li>
                    <li>
                      <strong>Aggregate Statistics:</strong> Understanding
                      overall usage patterns without identifying individual
                      users
                    </li>
                    <li>
                      <strong>Legal Compliance:</strong> Meeting legal
                      obligations or responding to lawful requests
                    </li>
                  </ul>
                  <p><strong>We do NOT:</strong></p>
                  <ul>
                    <li>
                      Sell, rent, or share information with third parties for
                      marketing purposes
                    </li>
                    <li>
                      Create user profiles or track individual behavior across
                      sessions
                    </li>
                    <li>
                      Use information for targeted advertising or behavioral
                      profiling
                    </li>
                    <li>
                      Share information with data brokers or analytics companies
                    </li>
                  </ul>

                  <p>
                    <strong style={{ 'fontSize': '18px' }}>5. Data Downloads</strong>
                  </p>
                  <ul>
                    <li>
                      No record is kept of what data was downloaded by whom
                    </li>
                    <li>
                      Downloaded data is subject to its original data provider's
                      terms and licenses
                    </li>
                    <li>
                      Users are responsible for handling downloaded data in
                      accordance with applicable laws and license terms
                    </li>
                  </ul>

                  <p>
                    <strong style={{ 'fontSize': '18px' }}
                      >6. Third-Party Services</strong
                    >
                  </p>
                  <p>
                    <strong style={{ 'fontSize': '16px' }}
                      >6.1 Open Data Sources</strong
                    >
                  </p>
                  <p>
                    This platform retrieves data from various open data
                    providers and government databases. When data is loaded from
                    external sources:
                  </p>
                  <ul>
                    <li>
                      Requests may be logged by the data provider according to
                      their policies
                    </li>
                    <li>
                      Users should consult the privacy policies of individual
                      data providers
                    </li>
                    <li>
                      We do not control or have access to information collected
                      by third-party data sources
                    </li>
                  </ul>
                  <p>
                    <strong style={{ 'fontSize': '16px' }}
                      >6.2 Map Tile Providers</strong
                    >
                  </p>
                  <ul>
                    <li>Your IP address may be visible to the tile provider</li>
                    <li>
                      Tile providers may have their own privacy policies and
                      data practices
                    </li>
                    <li>
                      We recommend reviewing the privacy policies of map tile
                      providers we use
                    </li>
                  </ul>
                  <p>
                    <strong style={{ 'fontSize': '16px' }}
                      >6.3 No Third-Party Analytics</strong
                    >
                  </p>
                  <p>
                    This platform does not integrate Google Analytics, Facebook
                    Pixel, or similar third-party analytics services.
                  </p>

                  <p>
                    <strong style={{ 'fontSize': '18px' }}>7. Data Security</strong>
                  </p>
                  <ul>
                    <li>
                      Secure server infrastructure with regular security updates
                    </li>
                    <li>Encrypted data transmission (HTTPS/TLS)</li>
                    <li>
                      Access controls and authentication for administrative
                      functions
                    </li>
                    <li>
                      Regular security audits and vulnerability assessments
                    </li>
                    <li>
                      Automatic deletion of unnecessary logs and temporary data
                    </li>
                  </ul>
                  <p>
                    However, no internet transmission is completely secure.
                    Users access the platform at their own risk.
                  </p>

                  <p>
                    <strong style={{ 'fontSize': '18px' }}
                      >8. Children's Privacy</strong
                    >
                  </p>
                  <p>
                    This platform does not knowingly collect information from
                    children. The platform is publicly accessible and does not
                    differentiate between users of different ages. Parents and
                    guardians should supervise children's internet usage.
                  </p>

                  <p>
                    <strong style={{ 'fontSize': '18px' }}
                      >9. International Users</strong
                    >
                  </p>
                  <p>
                    This platform is accessible globally. If you access the
                    platform from outside [primary jurisdiction], information
                    may be transferred to, stored, and processed in
                    [jurisdiction] where our servers are located. By using the
                    platform, you consent to such transfer and processing.
                  </p>

                  <p>
                    <strong style={{ 'fontSize': '18px' }}>10. Your Rights</strong>
                  </p>
                  <ul>
                    <li>
                      Right to Access: Request confirmation of what information,
                      if any, we hold about you
                    </li>
                    <li>
                      Right to Rectification: Request correction of inaccurate
                      information
                    </li>
                    <li>
                      Right to Erasure: Request deletion of your information
                      (where applicable)
                    </li>
                    <li>
                      Right to Object: Object to certain processing activities
                    </li>
                    <li>
                      Right to Data Portability: Request information in a
                      portable format (where applicable)
                    </li>
                  </ul>
                  <p>
                    Given the minimal data collection nature of this platform,
                    in most cases there will be no personal information to
                    access, correct, or delete. However, you may exercise these
                    rights by contacting us at the address below.
                  </p>

                  <p>
                    <strong style={{ 'fontSize': '18px' }}
                      >11. Changes to Privacy Policy</strong
                    >
                  </p>
                  <p>
                    We may update this Privacy Policy periodically to reflect
                    changes in our practices or legal requirements. The "Last
                    Updated" date indicates the most recent revision. Continued
                    use after changes constitutes acceptance of the updated
                    policy.
                  </p>

                  {/*  <p>
                    <strong style={{ 'fontSize': '18px' }}
                      >12. Contact Information</strong
                    >
                  </p>
                  <p>
                    For privacy-related questions, concerns, or requests, please
                    contact:<br />
                    [Organization Name]<br />
                    Privacy Contact: [email address]<br />
                    Website: [website URL]<br />
                    Address: [physical address if applicable]
                  </p>  */}

                  <p>
                    <strong style={{ 'fontSize': '18px' }}
                      >12. Commitment to Open Principles</strong
                    >
                  </p>
                  <ul>
                    <li>Maximizing transparency in our data practices</li>
                    <li>
                      Minimizing data collection to only what is absolutely
                      necessary
                    </li>
                    <li>Respecting user privacy and autonomy</li>
                    <li>
                      Operating in accordance with international best practices
                      for open data and privacy
                    </li>
                    <li>Continuously improving our privacy protections</li>
                  </ul>

                  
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
