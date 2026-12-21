import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import './carousel.css';

export default function KnowledgeHub() {
  return (
    <section id="analytics">
      <div className="container">
        <div className="row g-4 justify-content-center">
          <div className="col-lg-6 text-center">
            <div className="subtitle id-color wow fadeInUp mb-3">
              Knowledge Hub
            </div>
            <h2 className="wow fadeInUp" data-wow-delay=".2s">
              Turning Data into Decisions
            </h2>
            <p className="lead mb-0 wow fadeInUp">
              DiCRA’s integrated analytics convert raw datasets into
              practical knowledge that empowers farmers, governments, and
              innovators alike.
            </p>
            <div className="spacer-single"></div>
            <div className="spacer-half"></div>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-lg-12 wow fadeInUp">
            <div className="overflow-hidden rounded-1">
              <div className="relative wow fadeIn">
                <div className="dicra-carousel">
                  <Swiper
                    modules={[Autoplay]}
                    spaceBetween={30}
                    slidesPerView={1}
                    breakpoints={{
                      600: { slidesPerView: 2 },
                      1000: { slidesPerView: 3 },
                    }}>
                    <SwiperSlide className="item">
                      <Link to="/stubble-burn">
                        <div
                          className="hover rounded-1 relative overflow-hidden text-light">
                          <div className="abs p-40 top-0 z-3">
                            <img
                              src="/images/misc/up-right-arrow-white.webp"
                              loading="lazy" decoding="async" className="w-10 mb-3 wow scaleIn"
                              alt="" />
                          </div>
                          <div className="abs p-40 bottom-0 z-3">
                            <h3>
                              Visualizing stubble burning using open data
                              from NASA
                            </h3>
                            <p className="mb-0 hover-mh-60">
                              A man-made ground disaster and a remotely
                              sensed solution
                            </p>
                          </div>
                          <div
                            className="hover-op-05 bg-dark abs w-100 h-100 top-0 start-0 z-2"></div>
                          <img
                            src="/images/dicra/kh/stubble-burn.webp"
                            loading="lazy" decoding="async" className="w-100 hover-scale-1-2"
                            alt="" />
                          <div className="gradient-edge-bottom h-50"></div>
                        </div>
                      </Link>
                    </SwiperSlide>

                    <SwiperSlide className="item">
                      <Link to="/crop-prediction">
                        <div
                          className="hover rounded-1 relative overflow-hidden text-light">
                          <div className="abs p-40 top-0 z-3">
                            <img
                              src="/images/misc/up-right-arrow-white.webp"
                              loading="lazy" decoding="async" className="w-10 mb-3 wow scaleIn"
                              alt="" />
                          </div>
                          <div className="abs p-40 bottom-0 z-3">
                            <h3>Crop Prediction Using Deep Learning</h3>
                            <p className="mb-0 hover-mh-60">
                              This Prototype has been designed by Team
                              Heathcliff as part of the Climate Data
                              Hackathon organized under Indo Data Week 2022
                              for Climate resilient Agriculture.
                            </p>
                          </div>
                          <div
                            className="hover-op-05 bg-dark abs w-100 h-100 top-0 start-0 z-2"></div>
                          <img
                            src="/images/dicra/kh/crop-prediction.webp"
                            loading="lazy" decoding="async" className="w-100 hover-scale-1-2"
                            alt="" />
                          <div className="gradient-edge-bottom h-50"></div>
                        </div>
                      </Link>
                    </SwiperSlide>

                    <SwiperSlide className="item">
                      <Link to="/ground-water">
                        <div
                          className="hover rounded-1 relative overflow-hidden text-light">
                          <div className="abs p-40 top-0 z-3">
                            <img
                              src="/images/misc/up-right-arrow-white.webp"
                              loading="lazy" decoding="async" className="w-10 mb-3 wow scaleIn"
                              alt="" />
                          </div>
                          <div className="abs p-40 bottom-0 z-3">
                            <h3>Groundwater detection using Satellites</h3>
                            <p className="mb-0 hover-mh-60">
                              A pilot for Telangana, Maharashtra, and
                              Karnataka
                            </p>
                          </div>
                          <div
                            className="hover-op-05 bg-dark abs w-100 h-100 top-0 start-0 z-2"></div>
                          <img
                            src="/images/dicra/kh/groundwater.webp"
                            loading="lazy" decoding="async" className="w-100 hover-scale-1-2"
                            alt="" />
                          <div className="gradient-edge-bottom h-50"></div>
                        </div>
                      </Link>
                    </SwiperSlide>
                  </Swiper>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link className="btn-main fx-slide mt-20" to="/blog" data-hover="View All Research"><span>View
                All Research</span></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
