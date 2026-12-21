import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { publicRoutes } from './PublicRoutes';
import { PublicRoute } from './Routing';

const NotFoundPage = lazy(() => import('@/components/NotFound/NotFound'));

const AppRoutes = () => {
  return (
    <Suspense>
      <Routes>
        {publicRoutes.map((route, index) => {
          return (
            <Route
              key={index}
              path={route?.path}
              element={
                <PublicRoute>
                  <route.element />
                </PublicRoute>
              }
            >
              {route.children?.map((child, childIndex) => {
                return (
                  <Route
                    key={childIndex}
                    path={child.path}
                    index={child.index}
                    element={
                      <PublicRoute>
                        <child.element />
                      </PublicRoute>
                    }
                  />
                );
              })}
            </Route>
          );
        })}

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
