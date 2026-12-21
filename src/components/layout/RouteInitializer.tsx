import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { initLegacyEffects } from '@/lib/legacyEffects';

export default function RouteInitializer() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const scrollToSection = (id: string) => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    };

    if (hash) {
      const id = hash.replace('#', '');

      // We use a double-timeout approach to handle both immediate navigations
      // and cases where the component might still be mounting/rendering.
      setTimeout(() => {
        scrollToSection(id);

        // Final check/scroll after a longer delay to ensure all images/layouts are settled
        setTimeout(() => scrollToSection(id), 500);
      }, 100);
    } else {
      // If no hash, scroll to top (e.g. standard page transition)
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }

    // (Re)initialise scroll-reveal + parallax for the freshly rendered route.
    // Run once immediately and again shortly after so late-mounting / lazy
    // content is also picked up.
    initLegacyEffects();
    const t1 = setTimeout(initLegacyEffects, 200);
    const t2 = setTimeout(initLegacyEffects, 700);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [pathname, hash]);

  return null;
}
