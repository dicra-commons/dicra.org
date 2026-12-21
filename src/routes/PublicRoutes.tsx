import { lazy } from 'react';

// Layout
const Layout = lazy(() => import('@/components/layout/Layout'));

// Pages
const Home = lazy(() => import('@/pages/Home/Home'));
const Blog = lazy(() => import('@/pages/Blog'));
const CropPrediction = lazy(() => import('@/pages/CropPrediction'));
const GroundWater = lazy(() => import('@/pages/GroundWater'));
const Livestock = lazy(() => import('@/pages/Livestock'));
const StubbleBurn = lazy(() => import('@/pages/StubbleBurn'));
const Weather = lazy(() => import('@/pages/Weather'));
const Privacy = lazy(() => import('@/pages/Privacy'));
const Terms = lazy(() => import('@/pages/Terms'));
const DataCatalogue = lazy(() => import('@/pages/DataCatalogue/DataCatalogue'));

// Redesign preview (standalone, no legacy Layout). Remove this line + the
// '/v2' route below + the src/pages/Redesign folder to delete the redesign. ---
const Redesign = lazy(() => import('@/pages/Redesign/Redesign'));

export const publicRoutes = [
  // Standalone redesign preview, intentionally outside the Layout wrapper.
  { path: '/v2', element: Redesign },
  {
    path: '/',
    element: Layout,
    children: [
      { index: true, element: Home },
      { path: 'blog', element: Blog },
      { path: 'crop-prediction', element: CropPrediction },
      { path: 'ground-water', element: GroundWater },
      { path: 'livestock', element: Livestock },
      { path: 'stubble-burn', element: StubbleBurn },
      { path: 'weather', element: Weather },
      { path: 'privacy', element: Privacy },
      { path: 'terms', element: Terms },
      {
        path: 'data-catalogue',
        element: DataCatalogue,
      },
    ],
  },
];
