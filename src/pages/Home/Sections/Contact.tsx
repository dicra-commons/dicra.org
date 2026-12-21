export default function Contact() {
  return (
    <section id="contact" className="bg-light">
      <div className="container">
        <div className="row gy-4 gx-5 align-items-center">
          <div className="col-lg-6">
            <div className="relative">
              <div className="relative overflow-hidden z-2 mb-5 rounded-1 mb-4 w-90 soft-shadow wow zoomIn">
                <img
                  src="/images/dicra/feedback.webp"
                  loading="lazy"
                  decoding="async"
                  className="w-100 wow scaleIn"
                  data-wow-duration="1s"
                  alt=""
                />
              </div>
            </div>
          </div>

          {/* Right Column: Feedback */}
          <div className="col-lg-6">
            <div className="subtitle id-color wow fadeInUp">Get in Touch</div>
            <h2 className="wow fadeInUp" data-wow-delay=".2s">
              Feedback
            </h2>
            <p className="info-text wow fadeInUp" data-wow-delay=".3s">
              If you have any questions or feedback about DiCRA, please leave a
              comment on the discussions tab of our GitHub repository or send an
              email to{' '}
              <a
                href="mailto:dicra.support@nabard.org"
                className="text-dark text-decoration-underline"
              >
                dicra.support@nabard.org
              </a>
              . Additionally, you can also provide your feedback through this{' '}
              <a
                href="https://forms.gle/RzU1VXYu6fmANnph7"
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark text-decoration-underline"
              >
                form
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
