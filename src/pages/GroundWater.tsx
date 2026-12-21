import SEO from '@/components/layout/SEO';

export default function GroundWater() {
  return (
    <>
      <SEO
        title="Ground Water Recharge Analytics - DiCRA"
        description="Explore geospatial datasets and insights on groundwater levels, recharging zones, and sustainable water resources management in India."
        path="/ground-water"
        schema={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          "name": "DiCRA Groundwater Detection & Recharge Models",
          "description": "Geospatial groundwater datasets and sustainable water resource management tools for climate resilient agriculture in India.",
          "url": "https://dicra.org/ground-water",
          "creator": {
            "@type": "Organization",
            "name": "DiCRA"
          }
        }}
      />
      <div className="no-bottom no-top" id="content">

                <div id="top"></div>

                <section id="subheader"
                    className="bg-dark text-light relative jarallax">
                    <img src="/images/background/2.webp" loading="lazy" decoding="async" className="jarallax-img"
                        alt="Geospatial visualization of groundwater recharge areas and water bodies" />
                    <div className="container relative z-2">
                        <div className="row gy-4 gx-5 align-items-center">
                            <div className="col-lg-12">
                                <div className="spacer-double sm-hide"></div>
                                <h1 className="mb-3 wow fadeInUp"
                                    data-wow-delay=".2s"
                                    style={{ fontSize: '48px', textTransform: 'uppercase', color: '#fff' }}>
                                    Groundwater detection using Satellites
                                </h1>
                                <div className="border-bottom mb-3"></div>
                                <ul className="crumb wow fadeInUp">
                                    <li><a href="/">Home</a></li>
                                    <li className="active">Groundwater
                                        detection
                                        using
                                        Satellites</li>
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
                                        This project was developed and designed
                                        by team “Planet Merra” as a part of the
                                        Indo Data Week, Hackathon for Good
                                        2022.
                                    </p>

                                    {/*  Placeholder image after first paragraph  */}
                                    <img
                                        src="/static/1ba444f2-12dc-49b1-a002-7bf33a0c8b76.jpeg"
                                        loading="lazy" decoding="async" className="w-100 rounded-1 mb-4"
                                        alt="Stubble Burning Smoke" />

                                    <p>
                                        As part of the Climate Data hackathon,
                                        Team Planet Merra developed a
                                        comprehensive application for detecting
                                        and forecasting groundwater. The
                                        hackathon’s subject is “Building Climate
                                        Resilient Agriculture,” supported by the
                                        Government of Telangana and UNDP.
                                    </p>

                                    <p>
                                        Approximately 12,000 years ago,
                                        agriculture caused a paradigm shift in
                                        human existence. The advent of land
                                        cultivation initiated the transition
                                        from nomadic hunter-gatherer lifestyles
                                        to permanent settlements and farming.
                                        Agriculture is a global industry. Out of
                                        it, cities and civilizations grew,
                                        because crops could now be farmed to
                                        meet demand.
                                    </p>

                                    <p>
                                        Since the dawn of agriculture, water has
                                        been a critical component of
                                        agricultural production and
                                        security. Over our continuous spread we
                                        discovered the scanty natural water
                                        bodies are not exactly the solution to
                                        the water problem. In order to provide
                                        us with the requirement, we scraped the
                                        surface of the earth.
                                    </p>

                                    <p>
                                        <strong>Introduction:</strong><br />
                                        Climate change has affected farming in
                                        so many ways. Agriculture is extremely
                                        vulnerable to climate change. Higher
                                        temperatures eventually reduce yields of
                                        desirable crops while encouraging weed
                                        and pest proliferation. Changes in
                                        precipitation patterns increase the
                                        likelihood of short-run crop failures
                                        and long-run production declines.
                                        Although there will be gains in some
                                        crops in some regions of the world, the
                                        overall impacts of climate change on
                                        agriculture are expected to be negative,
                                        threatening global security.
                                    </p>

                                    <p>
                                        Using groundwater for agricultural
                                        production has the potential to build
                                        resilience in insecure regions of
                                        the world. Use of groundwater can boost
                                        agricultural production, improve rural
                                        incomes and strengthen farmers’ ability
                                        to withstand climate shocks and water
                                        variability.
                                    </p>

                                    <p>
                                        So there is a need to identify the
                                        groundwater levels. Various surface
                                        geophysical techniques are used in
                                        groundwater exploration which includes
                                        the electrical resistivity method,
                                        seismic refractive method, magnetic
                                        method, radioactivity method, gravity
                                        method, and electromagnetic method.
                                    </p>

                                    <p>
                                        The resistivity test should be limited
                                        to an expansion of subsurface data
                                        obtained by borings at structure sites.
                                        Its use in tracing aquifers may be
                                        adversely affected by the depth to the
                                        aquifer and its thickness. Natural
                                        ground currents can be so strong as to
                                        be very troublesome when using this
                                        apparatus.
                                    </p>

                                    <p>
                                        Seismic refraction methods failed to
                                        produce satisfactory results when
                                        certain conditions or combinations of
                                        conditions existed. The great depths of
                                        alluvium created the problem of
                                        estimating the seismic traverse length
                                        necessary to accurately determine the
                                        alluvium-basement interface.

                                        These methods are often ineffective and
                                        less accurate, that’s why there is a
                                        dire need to create a scalable solution
                                        to detect groundwater.
                                    </p>

                                    <p><strong>Problem:</strong> <br/> Existing
                                        solutions for detecting groundwater
                                        often rely on groundwater exploration
                                        done by dowsers, which is an
                                        unscientific process of detecting
                                        groundwater and hence gives much less
                                        accuracy. When farmers dig up their land
                                        to create borewells based on
                                        observations given by these traditional
                                        methods, it often happens that they end
                                        up hitting dry wells. Every dry well
                                        that is dug up results in substantial
                                        losses in terms of money, time, and man
                                        hours. Given that a large percentage of
                                        the groundwater extracted by India is
                                        used for irrigation purposes, no matter
                                        how much we talk about Precision
                                        Agriculture, Drones, UAVs, etc. in the
                                        context of agriculture, the fundamental
                                        rule is that <strong>“WITHOUT WATER
                                            THERE IS NO AGRICULTURE.”</strong>
                                        Therefore, every drop per crop counts.
                                        Groundwater exploitation is a serious
                                        problem and needs to be tackled soon, as
                                        the groundwater crisis continues to grow
                                        and heavily affect farmers.</p>

                                    <p><strong>Challenges:</strong></p>
                                    <ul>
                                        <li>Farmers are risk-averse and
                                            skeptical towards adopting new
                                            technology.</li>
                                        <li>It is hard to persuade farmers to
                                            give up the use of conventional
                                            inaccurate techniques for
                                            groundwater detection.</li>
                                        <li>The gravity of scientific methods
                                            and their analogy cannot be
                                            correlated by farmers, as there is a
                                            need for a mediator between a farmer
                                            and a scientist or
                                            technologist.</li>
                                        <li>There is an urgent need to deploy a
                                            pan-India solution which is both
                                            scalable and accurate, capable of
                                            catering to the needs of farmers at
                                            a holistic and grassroots level with
                                            respect to the groundwater
                                            crisis.</li>
                                    </ul>

                                    <p><strong>Objectives of Proposed
                                            Solution:</strong></p>
                                    <ul>
                                        <li>Detection and effective management
                                            of groundwater.</li>
                                        <li>To plan the location of borewells
                                            using spatial data analysis.</li>
                                        <li>To analyze groundwater trends and
                                            help in the recharge of depleting
                                            groundwater tables.</li>
                                        <li>Forecast groundwater trends and
                                            enable conservation of groundwater
                                            resources.</li>
                                    </ul>

                                    <p><strong>Solution:</strong> <br /> Planet Merra
                                        provides precision-driven, AI-enabled,
                                        satellite-based hydro analytics for
                                        detecting, predicting, and forecasting
                                        groundwater resources. We provide
                                        groundwater analytics without physically
                                        being on-site, which enables us to
                                        significantly reduce costs, both
                                        economically and logistically, compared
                                        to conventional methods, as satellite
                                        monitoring of changes in groundwater
                                        storage over large areas is a promising
                                        supplement to traditional methods.</p>

                                    <p>As part of this hackathon, our team
                                        developed a web-based application to
                                        help detect groundwater using spatial
                                        data. We digitized 209 villages of Goa
                                        and used our application to detect
                                        groundwater across the entire state. It
                                        is an interactive dashboard that shows
                                        the presence of groundwater signatures
                                        in the selected region.</p>

                                    <p><strong>Team:</strong> <br /> Our team consists
                                        of Scientists, Engineers, and Big
                                        Thinkers passionate about making ideas
                                        actionable and accessible. They are
                                        trained by ISRO, IIT-Hyderabad, VJTI,
                                        and NIT Calicut.</p>

                                    <p><strong>Members:</strong></p>
                                    <ul>
                                        <li><strong>Vrunda Maniya</strong>,
                                            Remote Sensing and GIS Expert</li>
                                        <li><strong>Divyang Soni</strong>, ML
                                            Engineer</li>
                                        <li><strong>Darpan Bagret</strong>,
                                            Software Engineer</li>
                                        <li><strong>Vipul Nandedkar</strong>,
                                            Big Data Specialist</li>
                                        <li><strong>Dhanya Vangalapudi</strong>
, Management, R&D</li>
                                    </ul>

                                </div>

                                <div className="spacer-single"></div>

                            </div>

                            <div className="col-lg-4">
                                <div className="widget widget-post">
                                    <h4>Popular Posts</h4>
                                    <ul className="de-bloglist-type-1"
                                        style={{ 'gap': '0.5rem', 'display': 'flex', 'flexDirection': 'column' }}>
                                        <li>
                                            <a
                                                href="https://github.com/undpindia/dicra/blob/main/analytics/sandbox/notebooks/Crop%20classification/Report_JADS_UNDP.pdf"
                                                target="_blank"
                                                className="d-flex text-decoration-none text-dark">
                                                <div className="d-image">
                                                    <img
                                                        src="/static/c801fcb6-8cd7-451c-9cd0-bb2673ffe94f.png"
                                                        alt=""
                                                        loading="lazy" decoding="async" className="rounded-1"
                                                        style={{ 'border': '1px solid #999' }} />
                                                </div>
                                                <div className="d-content">
                                                    <h4>Paddy Classification in
                                                        Telangana</h4>
                                                    <div
                                                        className="d-date">2025</div>
                                                </div>
                                            </a>
                                        </li>

                                        <li>
                                            <a
                                                href="https://www.undp.org/news/announcing-dicra-digital-public-good-harnesses-open-source-tech-boost-climate-resilient-agriculture"
                                                target="_blank"
                                                className="d-flex text-decoration-none text-dark">
                                                <div className="d-image">
                                                    <img
                                                        src="/static/dde2ee68-ffc9-447d-af5c-ab42d1e4c51c.jpg"
                                                        alt=""
                                                        loading="lazy" decoding="async" className="rounded-1"
                                                        style={{ 'border': '1px solid #999' }} />
                                                </div>
                                                <div className="d-content">
                                                    <h4>Announcing DiCRA</h4>
                                                    <div
                                                        className="d-date">2025</div>
                                                </div>
                                            </a>
                                        </li>

                                        <li>
                                            <a
                                                href="https://dicra.nabard.org/data4policy"
                                                target="_blank"
                                                className="d-flex text-decoration-none text-dark">
                                                <div className="d-image">
                                                    <img
                                                        src="/static/ea490b93-1f9f-43f0-bfd6-911974de71e0.png"
                                                        alt=""
                                                        loading="lazy" decoding="async" className="rounded-1"
                                                        style={{ 'border': '1px solid #999' }} />
                                                </div>
                                                <div className="d-content">
                                                    <h4>Data4Policy</h4>
                                                    <div
                                                        className="d-date">2025</div>
                                                </div>
                                            </a>
                                        </li>

                                        <li>
                                            <a
                                                href="https://medium.com/dicra/positive-deviance-analysis-of-soil-moisture-32d53c06ac0"
                                                target="_blank"
                                                className="d-flex text-decoration-none text-dark">
                                                <div className="d-image">
                                                    <img
                                                        src="/static/10b21aeb-9a33-442a-97e7-f7fc0f84697f.png"
                                                        alt=""
                                                        loading="lazy" decoding="async" className="rounded-1"
                                                        style={{ 'border': '1px solid #999' }} />
                                                </div>
                                                <div className="d-content">
                                                    <h4>Understanding soil
                                                        moisture changes</h4>
                                                    <div className="d-date">12 Mar
                                                        2025</div>
                                                </div>
                                            </a>
                                        </li>

                                        <li>
                                            <a
                                                href="http://arno.uvt.nl/show.cgi?fid=160443"
                                                target="_blank"
                                                className="d-flex text-decoration-none text-dark">
                                                <div className="d-image">
                                                    <img
                                                        src="/static/ca8ce4ef-152b-46c8-a6b1-78126dca9d0d.png"
                                                        alt=""
                                                        loading="lazy" decoding="async" className="rounded-1"
                                                        style={{ 'border': '1px solid #999' }} />
                                                </div>
                                                <div className="d-content">
                                                    <h4>Crop Residue Burning in
                                                        Telangana</h4>
                                                    <div
                                                        className="d-date">2025</div>
                                                </div>
                                            </a>
                                        </li>

                                        <li>
                                            <a
                                                href="https://www.thehindubusinessline.com/opinion/using-data-for-a-resilient-future/article38060596.ece"
                                                target="_blank"
                                                className="d-flex text-decoration-none text-dark">
                                                <div className="d-image">
                                                    <img
                                                        src="/static/f8698491-07db-486c-8e93-b9d506a225b1.jfif"
                                                        alt=""
                                                        loading="lazy" decoding="async" className="rounded-1"
                                                        style={{ 'border': '1px solid #999' }} />
                                                </div>
                                                <div className="d-content">
                                                    <h4>Using data for a
                                                        resilient future</h4>
                                                    <div className="d-date">03 May
                                                        2025</div>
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
  );
}
