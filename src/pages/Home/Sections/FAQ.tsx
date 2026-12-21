import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FAQ() {
  const [activeTab, setActiveTab] = useState<string | null>(null);

  const toggleTab = (tabId: string) => {
    setActiveTab(prev => (prev === tabId ? null : tabId));
  };

  return (
    <section>
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-5">
            <div
              className="subtitle id-color wow fadeInUp"
              data-wow-delay=".0s">
              Everything You Need to Know
            </div>
            <h2 className="wow fadeInUp" data-wow-delay=".2s">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="col-lg-7">
            <div className="accordion s2 wow fadeInUp">
              <div className="accordion-section">
                <div
                  className={`accordion-section-title ${activeTab === 'accordion-a1' ? 'active' : ''}`}
                  onClick={() => toggleTab('accordion-a1')}
                  style={{ cursor: 'pointer' }}>
                  What is DiCRA?
                </div>
                <AnimatePresence initial={false}>
                  {activeTab === 'accordion-a1' && (
                    <motion.div
                      initial="collapsed"
                      animate="open"
                      exit="collapsed"
                      variants={{
                        open: { opacity: 1, height: 'auto' },
                        collapsed: { opacity: 0, height: 0 }
                      }}
                      transition={{ duration: 0.35, ease: [0.04, 0.62, 0.23, 0.98] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div
                        className="accordion-section-content"
                        id="accordion-a1"
                        style={{ display: 'block', margin: 0 }}>
                        Data in Climate Resilient Agriculture (DiCRA) is a
                        collaborative digital public good designed to mainstream
                        data-driven decision-making for climate adaptation within
                        the agriculture space, wherein the platform
                        provides open access to curated geospatial datasets that
                        are validated through public sources to strengthen
                        evidence-driven policy making.
                        <br />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div
                  className={`accordion-section-title ${activeTab === 'accordion-a2' ? 'active' : ''}`}
                  onClick={() => toggleTab('accordion-a2')}
                  style={{ cursor: 'pointer' }}>
                  How does DiCRA address climate change in agriculture?
                </div>
                <AnimatePresence initial={false}>
                  {activeTab === 'accordion-a2' && (
                    <motion.div
                      initial="collapsed"
                      animate="open"
                      exit="collapsed"
                      variants={{
                        open: { opacity: 1, height: 'auto' },
                        collapsed: { opacity: 0, height: 0 }
                      }}
                      transition={{ duration: 0.35, ease: [0.04, 0.62, 0.23, 0.98] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div
                        className="accordion-section-content"
                        id="accordion-a2"
                        style={{ display: 'block', margin: 0 }}>
                        DiCRA uses remote sensing, pattern detection algorithms
                        and artificial intelligence to identify farms that are
                        resilient or vulnerable to climate change, helping
                        mitigate impacts on crop yield, nutrition and livestock
                        productivity.
                        <br />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div
                  className={`accordion-section-title ${activeTab === 'accordion-a3' ? 'active' : ''}`}
                  onClick={() => toggleTab('accordion-a3')}
                  style={{ cursor: 'pointer' }}>
                  Why is DiCRA recognized as a Digital Public Good?
                </div>
                <AnimatePresence initial={false}>
                  {activeTab === 'accordion-a3' && (
                    <motion.div
                      initial="collapsed"
                      animate="open"
                      exit="collapsed"
                      variants={{
                        open: { opacity: 1, height: 'auto' },
                        collapsed: { opacity: 0, height: 0 }
                      }}
                      transition={{ duration: 0.35, ease: [0.04, 0.62, 0.23, 0.98] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div
                        className="accordion-section-content"
                        id="accordion-a3"
                        style={{ display: 'block', margin: 0 }}>
                        DiCRA is included in the Digital Public Goods Registry
                        because it follows open-source principles, respects
                        privacy and legal standards, and supports progress toward
                        the Sustainable Development Goals and the Paris Agreement
                        on climate change.
                        <br />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div
                  className={`accordion-section-title ${activeTab === 'accordion-a4' ? 'active' : ''}`}
                  onClick={() => toggleTab('accordion-a4')}
                  style={{ cursor: 'pointer' }}>
                  How does DiCRA promote collaboration and open innovation?
                </div>
                <AnimatePresence initial={false}>
                  {activeTab === 'accordion-a4' && (
                    <motion.div
                      initial="collapsed"
                      animate="open"
                      exit="collapsed"
                      variants={{
                        open: { opacity: 1, height: 'auto' },
                        collapsed: { opacity: 0, height: 0 }
                      }}
                      transition={{ duration: 0.35, ease: [0.04, 0.62, 0.23, 0.98] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div
                        className="accordion-section-content"
                        id="accordion-a4"
                        style={{ display: 'block', margin: 0 }}>
                        The platform crowdsources data from citizen scientists and
                        data scientists and enables open access to both climate
                        data and analytics, creating a distributed, collaborative
                        ecosystem for climate-resilient agriculture.
                        <br />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div
                  className={`accordion-section-title ${activeTab === 'accordion-a5' ? 'active' : ''}`}
                  onClick={() => toggleTab('accordion-a5')}
                  style={{ cursor: 'pointer' }}>
                  What impact has DiCRA achieved so far?
                </div>
                <AnimatePresence initial={false}>
                  {activeTab === 'accordion-a5' && (
                    <motion.div
                      initial="collapsed"
                      animate="open"
                      exit="collapsed"
                      variants={{
                        open: { opacity: 1, height: 'auto' },
                        collapsed: { opacity: 0, height: 0 }
                      }}
                      transition={{ duration: 0.35, ease: [0.04, 0.62, 0.23, 0.98] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div
                        className="accordion-section-content"
                        id="accordion-a5"
                        style={{ display: 'block', margin: 0 }}>
                        Within three months, DiCRA engaged over 500 citizens and
                        scientists and supported climate action across 112,077
                        square kilometers of agricultural land in Telangana, with
                        plans to scale across India and globally.
                        <br />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
