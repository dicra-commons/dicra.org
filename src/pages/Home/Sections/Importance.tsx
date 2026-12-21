export default function Importance() {
  return (
    <section>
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
              Importance of DiCRA
            </div>
            <h2 className="wow fadeInUp" data-wow-delay=".2s">
              Building Climate Resilience Through Data
            </h2>
            <p className="wow fadeInUp" data-wow-delay=".4s">
              India’s farmers face growing risks from erratic weather and
              climate change. DiCRA (Data in Climate Resilient Agriculture)
              turns complex climate and agricultural data into actionable
              insights, empowering stakeholders to make informed, timely,
              and sustainable decisions that protect livelihoods.
            </p>

            <div className="border-bottom mb-4"></div>

            <ul
              className="ul-check fw-600 mb-4 wow fadeInUp"
              data-wow-delay=".6s">
              <li>Data-driven Decision Making</li>
              <li>Open Data, Software & Models</li>
              <li>
                Transforming Data into Actionable Agri-climate Insights
              </li>
              <li>Fostering collaboration through Open Contributions</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
