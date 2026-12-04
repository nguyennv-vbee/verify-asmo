import { createBrowserRouter } from 'react-router';
import { ROUTES } from '@/constants/routes';
import MainLayout from '@/layouts/MainLayout';
import HomePage from '@/pages/HomePage';
import NotFoundPage from '@/pages/NotFoundPage';
import StyleGuidePage from '@/pages/StyleGuidePage';

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: ROUTES.STYLE_GUIDE, element: <StyleGuidePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
