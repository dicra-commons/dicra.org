import { HelmetProvider } from 'react-helmet-async';

import { ThemeProvider } from '@/components/theme-provider';
import { HighContrastProvider } from '@/hooks/use-high-contrast';
import RouteInitializer from '@/components/layout/RouteInitializer';
import Preloader from '@/components/layout/Preloader';
import AppRoutes from './routes/Routes';

// The Router is provided by the entry (BrowserRouter on the client,
// StaticRouter during prerender) so the same tree works for SSG + hydration.
export function App({ helmetContext }: { helmetContext?: object }) {
  return (
    <ThemeProvider>
      <HighContrastProvider>
        <HelmetProvider context={helmetContext}>
          <Preloader />
          <RouteInitializer />
          <AppRoutes />
        </HelmetProvider>
      </HighContrastProvider>
    </ThemeProvider>
  );
}

export default App;
