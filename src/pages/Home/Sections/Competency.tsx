import './darkband.css';

export default function Competency() {
  return (
    <section className="bg-dark text-light dark-band">
      <div className="container relative z-1">
        <div className="row g-4 gx-5 align-items-center">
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
                  src="/images/dicra/comp-2.webp"
                  loading="lazy" decoding="async" className="w-100 wow scaleIn"
                  data-wow-delay=".2s"
                  alt="" />
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="subtitle id-color wow fadeInUp">Competency</div>
            <h2 className="wow fadeInUp" data-wow-delay=".2s">Why DiCRA?</h2>
            <div className="row g-4">
              <div className="col-lg-6">
                <div className="h-100 rounded-1">
                  <div className="relative wow fadeInUp" data-wow-delay=".0s">
                    <h4>Science-Backed Data</h4>
                    <p className="mb-0">
                      AI and satellite-driven insights grounded in real
                      evidence.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="h-100 rounded-1">
                  <div className="relative wow fadeInUp" data-wow-delay=".2s">
                    <h4>Open & Transparent</h4>
                    <p className="mb-0">
                      A digital public good accessible to all stakeholders.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="h-100 rounded-1">
                  <div className="relative wow fadeInUp" data-wow-delay=".4s">
                    <h4>Local to Global View</h4>
                    <p className="mb-0">
                      Connects field realities with national and global
                      data.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="h-100 rounded-1">
                  <div className="relative wow fadeInUp" data-wow-delay=".6s">
                    <h4>Actionable Insights</h4>
                    <p className="mb-0">
                      Turns data into clear, decision-ready intelligence.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="h-100 rounded-1">
                  <div className="relative wow fadeInUp" data-wow-delay=".8s">
                    <h4>Trusted Collaboration</h4>
                    <p className="mb-0">
                      Powered by NABARD, UNDP, and key institutional
                      partners.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="h-100 rounded-1">
                  <div className="relative wow fadeInUp" data-wow-delay="1s">
                    <h4>Scalable Impact</h4>
                    <p className="mb-0">
                      Adaptable for use from villages to national programs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="spacer-double"></div>
    </section>
  );
}
