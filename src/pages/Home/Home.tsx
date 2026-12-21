import { lazy, Suspense } from 'react';
import SEO from '@/components/layout/SEO';
import Hero from './Sections/Hero';
import About from './Sections/About';
import Partners from './Sections/Partners';
import Importance from './Sections/Importance';
import Stakeholders from './Sections/Stakeholders';
import UseCases from './Sections/UseCases';
import Competency from './Sections/Competency';
import OpenSource from './Sections/OpenSource';
import KnowledgeHub from './Sections/KnowledgeHub';
import Recognition from './Sections/Recognition';
import VideoSection from './Sections/VideoSection';
import Contact from './Sections/Contact';

// FAQ pulls in framer-motion; lazy-load it so that heavy dep stays out of the
// critical (above-the-fold) bundle.
const FAQ = lazy(() => import('./Sections/FAQ'));

export default function Home() {
  return (
    <>
      <SEO
        title="DiCRA - Data in Climate Resilient Agriculture"
        description="DiCRA is a digital public good providing open-access geospatial datasets and analytics that strengthen climate-resilient agriculture across India."
        path="/"
        schema={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://dicra.org/#organization",
              "name": "DiCRA",
              "url": "https://dicra.org",
              "logo": {
                "@type": "ImageObject",
                "url": "https://dicra.org/images/dicra/logo.svg"
              }
            },
            {
              "@type": "WebSite",
              "@id": "https://dicra.org/#website",
              "url": "https://dicra.org",
              "name": "DiCRA - Data in Climate Resilient Agriculture",
              "description": "Digital Public Good for Climate Resilient Agriculture",
              "publisher": {
                "@id": "https://dicra.org/#organization"
              }
            },
            {
              "@type": "FAQPage",
              "@id": "https://dicra.org/#faq",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "What is DiCRA?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "DiCRA (Data in Climate Resilient Agriculture) is a digital public good providing open-access geospatial datasets and analytics to strengthen climate-resilient agriculture."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Who maintains DiCRA?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "DiCRA is an initiative of the National Bank for Agriculture and Rural Development (NABARD) and the United Nations Development Programme (UNDP)."
                  }
                }
              ]
            }
          ]
        }}
      />
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>
        <Hero />
        <About />
        <Partners />
        <Importance />
        <Stakeholders />
        <UseCases />
        <Competency />
        <OpenSource />
        <KnowledgeHub />
        <Recognition />
        <Suspense fallback={null}>
          <FAQ />
        </Suspense>
        <VideoSection />
        <Contact />
      </div>
    </>
  );
}
