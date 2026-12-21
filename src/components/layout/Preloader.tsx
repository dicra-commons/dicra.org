import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function Preloader() {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(true);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Briefly cover the page while fonts load + the carousels/animations
    // initialise (masking that layout shift), then fade out. We do NOT wait for
    // the window `load` event, the content is prerendered, so a short fixed
    // delay keeps both LCP and CLS low.
    setIsVisible(true);
    setIsFading(false);

    const fadeTimer = setTimeout(() => setIsFading(true), 400);
    const hideTimer = setTimeout(() => setIsVisible(false), 1000); // 400 + 600ms fade

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [location.pathname]);

  if (!isVisible) return null;

  return (
    <div id="preloader" className={isFading ? 'fade-out' : ''}>
      <div className="preloader-content">
        <img src="/images/dicra/nabard-dicra-undp.png" alt="DiCRA Logo" loading="lazy" decoding="async" className="preloader-logo" />
        <div className="preloader-spinner"></div>
      </div>
    </div>
  );
}
