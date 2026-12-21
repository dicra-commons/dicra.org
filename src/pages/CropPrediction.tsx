import SEO from "@/components/layout/SEO"

export default function CropPrediction() {
  return (
    <>
      <SEO
        title="Crop Yield Prediction & Modeling - DiCRA"
        description="Access open datasets and deep learning models for predicting crop yield, crop mapping, and monitoring agricultural productivity."
        path="/crop-prediction"
        schema={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          "name": "DiCRA Crop Prediction & Management Models",
          "description": "Open-access datasets and deep learning models for predicting crop yield, crop mapping, and agricultural productivity in India.",
          "url": "https://dicra.org/crop-prediction",
          "creator": {
            "@type": "Organization",
            "name": "DiCRA"
          }
        }}
      />
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section
          id="subheader"
          className="bg-dark text-light jarallax relative"
        >
          <img
            src="/images/background/2.webp"
            loading="lazy" decoding="async" className="jarallax-img"
            alt="Lush green agricultural fields representing crop prediction and modeling"
          />
          <div className="relative z-2 container">
            <div className="row gy-4 gx-5 align-items-center">
              <div className="col-lg-12">
                <div className="spacer-double sm-hide"></div>
                <h1 className="wow fadeInUp mb-3" data-wow-delay=".2s" style={{ fontSize: '48px', textTransform: 'uppercase', color: '#fff' }}>
                  Climate Resilient Agriculture For Crop Prediction And
                  Management Using Deep Learning
                </h1>
                <div className="border-bottom mb-3"></div>
                <ul className="crumb wow fadeInUp">
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li className="active">
                    Crop Prediction Using Deep Learning
                  </li>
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
              <div className="col-lg-8">
                <div className="blog-read">
                  <p>
                    This Prototype has been designed by Team Heathcliff as part
                    of the Climate Data Hackathon organized under Indo Data Week
                    2022 for Climate resilient Agriculture.
                  </p>

                  {/*  Placeholder image after first paragraph  */}
                  <img
                    src="/static/7df93255-04f8-49fb-bf90-0ca41b277cc5.jpeg"
                    loading="lazy" decoding="async" className="rounded-1 mb-4 w-100"
                    alt="Stubble Burning Smoke"
                  />

                  <p>
                    We wanted to give an in-depth meaning for our team name, so
                    we thought we would combine our other interests with the
                    project we are doing. In an Anime called Sword Art Online,
                    Heathcliff was the development director and GM (Game Master)
                    of the VR game, Sword Art Online which became the foundation
                    for the creation of AI. And Heath in Heathcliff is an area
                    of open uncultivated land in its natural state. We thought
                    this name is perfect for our platform.
                  </p>

                  <p>
                    All around the World, New Technologies like Artificial
                    Intelligence (AI), Internet of Things (IOT) and Robotics
                    Process Automations (RPA) have been evolving every single
                    day, even as you are reading this right now. Data driven
                    solutions or models seem to show a higher potential when it
                    comes to improving Crop yield Reduction.
                  </p>

                  <p>
                    <strong>Challenge</strong>
                    <br />
                    One of the most crucial aim all around the world is to
                    achieve climate resilient agriculture through data driven
                    models. The challenge is to produce a solution that can be
                    implemented in Telangana using various new technologies like
                    Artificial Intelligence (AI), Internet of Things (IOT) and
                    applied data science in general. In the search for finding
                    innovative solutions, Climate Collective and The Government
                    of Telangana posed us with this challenge in “Hackathon for
                    Good”.
                  </p>

                  <p>
                    Crop growth is directly linked to various environmental
                    factors such as climate change, pests attack and lack of
                    nutrients, etc. which affects the farmers greatly and causes
                    global demand of crop supply with an increase in price hike.
                  </p>

                  <p>
                    Crop yield reduction is like a Craquelure in a painting.
                    Fixing the main cause of the problem provides us with myriad
                    of other ways to solve the relating issues hence providing
                    with a better quality in yield.
                  </p>

                  <p>
                    <strong>Innovations</strong>
                    <br />
                    Crop prediction model with 94 % accuracy rate is done by
                    implementing neural networks where the model takes in the
                    area (District, Mandal), soil type as inputs and we get the
                    crop and the crop type that is suitable to grow in that area
                    as an output.
                  </p>

                  <p>
                    Our platform provides comprehensive resources for farmers
                    and anyone interested in crop cultivation, offering detailed
                    information on crop types and their categories, suitable
                    soil types, optimal growing seasons, and the appropriate
                    sowing and harvesting periods. It also includes insights
                    into common pests and the pesticides used to control them,
                    steps for effective disease management, and guidelines
                    outlining good and bad agricultural practices. Additionally,
                    the platform covers soil nutrient information and suggests
                    suitable crop rotation options to enhance soil fertility. To
                    further support farmers, we offer access to essential
                    agricultural products such as GMO seeds, fertilizers, and
                    other inputs that improve crop quality and yield. Monthly
                    surveys will be conducted to identify and address farmers’
                    needs before, during, and after crop production. Moreover,
                    the integration of Natural Language Processing and Speech
                    Recognition technologies ensures easy access and overcomes
                    language and technological barriers, empowering farmers with
                    seamless communication and support.
                  </p>
                </div>

                <div className="spacer-single"></div>
              </div>

              <div className="col-lg-4">
                <div className="widget widget-post">
                  <h4>Popular Posts</h4>
                  <ul
                    className="de-bloglist-type-1"
                    style={{
                      gap: "0.5rem",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <li>
                      <a
                        href="https://github.com/undpindia/dicra/blob/main/analytics/sandbox/notebooks/Crop%20classification/Report_JADS_UNDP.pdf"
                        target="_blank"
                        className="d-flex text-decoration-none text-dark"
                      >
                        <div className="d-image">
                          <img
                            src="/static/c801fcb6-8cd7-451c-9cd0-bb2673ffe94f.png"
                            alt=""
                            loading="lazy" decoding="async" className="rounded-1"
                            style={{ border: "1px solid #999" }}
                          />
                        </div>
                        <div className="d-content">
                          <h4>Paddy Classification in Telangana</h4>
                          <div className="d-date">2025</div>
                        </div>
                      </a>
                    </li>

                    <li>
                      <a
                        href="https://www.undp.org/news/announcing-dicra-digital-public-good-harnesses-open-source-tech-boost-climate-resilient-agriculture"
                        target="_blank"
                        className="d-flex text-decoration-none text-dark"
                      >
                        <div className="d-image">
                          <img
                            src="/static/dde2ee68-ffc9-447d-af5c-ab42d1e4c51c.jpg"
                            alt=""
                            loading="lazy" decoding="async" className="rounded-1"
                            style={{ border: "1px solid #999" }}
                          />
                        </div>
                        <div className="d-content">
                          <h4>Announcing DiCRA</h4>
                          <div className="d-date">2025</div>
                        </div>
                      </a>
                    </li>

                    <li>
                      <a
                        href="https://dicra.nabard.org/data4policy"
                        target="_blank"
                        className="d-flex text-decoration-none text-dark"
                      >
                        <div className="d-image">
                          <img
                            src="/static/ea490b93-1f9f-43f0-bfd6-911974de71e0.png"
                            alt=""
                            loading="lazy" decoding="async" className="rounded-1"
                            style={{ border: "1px solid #999" }}
                          />
                        </div>
                        <div className="d-content">
                          <h4>Data4Policy</h4>
                          <div className="d-date">2025</div>
                        </div>
                      </a>
                    </li>

                    <li>
                      <a
                        href="https://medium.com/dicra/positive-deviance-analysis-of-soil-moisture-32d53c06ac0"
                        target="_blank"
                        className="d-flex text-decoration-none text-dark"
                      >
                        <div className="d-image">
                          <img
                            src="/static/10b21aeb-9a33-442a-97e7-f7fc0f84697f.png"
                            alt=""
                            loading="lazy" decoding="async" className="rounded-1"
                            style={{ border: "1px solid #999" }}
                          />
                        </div>
                        <div className="d-content">
                          <h4>Understanding soil moisture changes</h4>
                          <div className="d-date">12 Mar 2025</div>
                        </div>
                      </a>
                    </li>

                    <li>
                      <a
                        href="http://arno.uvt.nl/show.cgi?fid=160443"
                        target="_blank"
                        className="d-flex text-decoration-none text-dark"
                      >
                        <div className="d-image">
                          <img
                            src="/static/ca8ce4ef-152b-46c8-a6b1-78126dca9d0d.png"
                            alt=""
                            loading="lazy" decoding="async" className="rounded-1"
                            style={{ border: "1px solid #999" }}
                          />
                        </div>
                        <div className="d-content">
                          <h4>Crop Residue Burning in Telangana</h4>
                          <div className="d-date">2025</div>
                        </div>
                      </a>
                    </li>

                    <li>
                      <a
                        href="https://www.thehindubusinessline.com/opinion/using-data-for-a-resilient-future/article38060596.ece"
                        target="_blank"
                        className="d-flex text-decoration-none text-dark"
                      >
                        <div className="d-image">
                          <img
                            src="/static/f8698491-07db-486c-8e93-b9d506a225b1.jfif"
                            alt=""
                            loading="lazy" decoding="async" className="rounded-1"
                            style={{ border: "1px solid #999" }}
                          />
                        </div>
                        <div className="d-content">
                          <h4>Using data for a resilient future</h4>
                          <div className="d-date">03 May 2025</div>
                        </div>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
