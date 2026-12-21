import './darkband.css';

export default function Stakeholders() {
  return (
    <section className="bg-dark text-light dark-band">
      <div className="container">
        <div className="row g-4 justify-content-center">
          <div className="col-lg-6 text-center">
            <div className="subtitle id-color wow fadeInUp mb-3">Our Valued Network</div>
            <h2 className="wow fadeInUp" data-wow-delay=".2s">
              Stakeholders
            </h2>
            <p className="lead mb-0 wow fadeInUp" data-wow-delay=".3s">
              DiCRA is designed to support a multi-stakeholder ecosystem with
              tailored functionalities for diverse user groups
            </p>
            <div className="spacer-single"></div>
            <div className="spacer-half"></div>
          </div>
        </div>

        <div className="row g-4">
          {/* Policy Makers */}
          <div className="col-lg-3 col-sm-6">
            <div className="relative">
              <div className="d-block hover rounded-1">
                <div
                  className="relative overflow-hidden rounded-10px shadow-soft"
                  style={{ height: '300px' }}
                >
                  <div className="sw-overlay z-2"></div>

                  <div className="absolute start-0 w-100 hover-op-0 z-2 abs-middle text-center">
                    <h3 className="text-white">Policy Makers</h3>
                  </div>

                  <div className="absolute start-0 w-100 hover-op-1 p-4 abs-middle z-2 text-center text-dark z-3">
                    <p className="no-bottom">
                      Utilize our high-resolution spatial analytics and
                      vulnerability data to design evidence-based policies and
                      optimize public investments.
                    </p>
                  </div>

                  <div className="absolute start-0 w-100 h-100 bg-light hover-op-1 z-2"></div>

                  <img
                    src="/images/dicra/about-2.webp"
                    loading="lazy"
                    decoding="async"
                    width="270"
                    height="300"
                    className="w-100 h-100 hover-scale-1-2"
                    style={{ objectFit: 'cover' }}
                    alt="Policy Makers"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Farmers */}
          <div className="col-lg-3 col-sm-6">
            <div className="relative">
              <div className="d-block hover rounded-1">
                <div
                  className="relative overflow-hidden rounded-10px shadow-soft"
                  style={{ height: '300px' }}
                >
                  <div className="sw-overlay z-2"></div>

                  <div className="absolute start-0 w-100 hover-op-0 z-2 abs-middle text-center">
                    <h3 className="text-white">Farmers</h3>
                  </div>

                  <div className="absolute start-0 w-100 hover-op-1 p-4 abs-middle z-2 text-center text-dark z-3">
                    <p className="no-bottom">
                      Gain access to real-time weather alerts, crop advisories,
                      and long-term risk insights to make informed decisions
                      that safeguard their crops and livelihoods.
                    </p>
                  </div>

                  <div className="absolute start-0 w-100 h-100 bg-light hover-op-1 z-2"></div>

                  <img
                    src="/images/dicra/stk-farmers.webp"
                    loading="lazy"
                    decoding="async"
                    width="270"
                    height="300"
                    className="w-100 h-100 hover-scale-1-2"
                    style={{ objectFit: 'cover' }}
                    alt="Farmers"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Students & Researchers */}
          <div className="col-lg-3 col-sm-6">
            <div className="relative">
              <div className="d-block hover rounded-1">
                <div
                  className="relative overflow-hidden rounded-10px shadow-soft"
                  style={{ height: '300px' }}
                >
                  <div className="sw-overlay z-2"></div>

                  <div className="absolute start-0 w-100 hover-op-0 z-2 abs-middle text-center">
                    <h3 className="text-white">Researchers & Students</h3>
                  </div>

                  <div className="absolute start-0 w-100 hover-op-1 p-4 abs-middle z-2 text-center text-dark z-3">
                    <p className="no-bottom">
                      Leverage open-access geospatial datasets for modeling,
                      agri-climate research, and developing innovative use
                      cases.
                    </p>
                  </div>

                  <div className="absolute start-0 w-100 h-100 bg-light hover-op-1 z-2"></div>

                  <img
                    src="/images/dicra/undp-students.webp"
                    loading="lazy"
                    decoding="async"
                    width="270"
                    height="300"
                    className="w-100 h-100 hover-scale-1-2"
                    style={{ objectFit: 'cover' }}
                    alt="Researchers and students"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Banks & Financial Resources */}
          <div className="col-lg-3 col-sm-6">
            <div className="relative">
              <div className="d-block hover rounded-1">
                <div
                  className="relative overflow-hidden rounded-10px shadow-soft"
                  style={{ height: '300px' }}
                >
                  <div className="sw-overlay z-2"></div>

                  <div className="absolute start-0 w-100 hover-op-0 z-2 abs-middle text-center">
                    <h3 className="text-white">Banks & Financial Resources</h3>
                  </div>

                  <div className="absolute start-0 w-100 hover-op-1 p-4 abs-middle z-2 text-center text-dark z-3">
                    <p className="no-bottom">
                      Use village-level yield estimations and climate peril
                      assessments to refine agricultural credit planning &
                      improve risk management.
                    </p>
                  </div>

                  <div className="absolute start-0 w-100 h-100 bg-light hover-op-1 z-2"></div>

                  <img
                    src="/images/dicra/stk-banks.webp"
                    loading="lazy"
                    decoding="async"
                    width="270"
                    height="300"
                    className="w-100 h-100 hover-scale-1-2"
                    style={{ objectFit: 'cover' }}
                    alt="Banks and Finance"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
