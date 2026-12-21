import { Link } from 'react-router-dom';

export default function OpenSource() {
  return (
    <section className="border-top bg-light">
      <div className="container">
        <div className="row gy-4 gx-5 align-items-center">
          <div className="col-lg-6">
            <div className="relative">
              <div className="rounded-1 w-90 overflow-hidden wow zoomIn">
                <img
                  src="/images/dicra/os-2.webp"
                  loading="lazy"
                  decoding="async"
                  className="w-100 wow scaleIn"
                  alt=""
                />
              </div>
              <div
                className="rounded-1 w-50 abs mb-min-50 end-0 bottom-0 z-2 overflow-hidden shadow-soft wow zoomIn"
                data-wow-delay=".2s"
              >
                <img
                  src="/images/dicra/about-2.webp"
                  loading="lazy"
                  decoding="async"
                  className="w-100 wow scaleIn"
                  data-wow-delay=".2s"
                  alt=""
                />
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="subtitle id-color wow fadeInUp">
              Open &amp; Collaborative
            </div>
            <h2 className="wow fadeInUp" data-wow-delay=".2s">
              Open Source. Open Data. Open Future
            </h2>
            <p className="wow fadeInUp" data-wow-delay=".4s">
              DiCRA is a completely open-source and DPG-certified platform,
              developed in alignment with the Digital Public Goods (DPG)
              guidelines.
            </p>

            <p className="wow fadeInUp" data-wow-delay=".4s">
              You're free to explore, use, and build upon any part of the
              application, data models, or datasets. Whether you want to analyze
              agri-climatic trends, derive new insights, or create new tools
              that support the agri-community, DiCRA welcomes your contribution.
            </p>

            <p className="wow fadeInUp" data-wow-delay=".4s">
              Join this movement, collaborate, experiment, and give back to the
              ecosystem to empower climate-resilient agriculture.
            </p>

            <div className="border-bottom mb-4"></div>

            <div className="d-flex gap-3 justify-content-between align-items-center w-100">
              <a
                className="btn-main fx-slide wow fadeInUp"
                data-wow-delay=".9s"
                href="https://github.com/dicra-commons/"
                target="_blank"
                rel="noopener noreferrer"
                data-hover="GitHub Repo"
              >
                <span>GitHub Repo</span>
              </a>

              <Link
                className="btn-main fx-slide wow fadeInUp"
                data-wow-delay=".9s"
                to="/data-catalogue"
                data-hover="Data Catalogue"
              >
                <span>Data Catalogue</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
