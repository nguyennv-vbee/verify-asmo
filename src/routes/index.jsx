import { createBrowserRouter } from 'react-router';
import { ROUTES } from '@/constants/routes';
import MainLayout from '@/layouts/MainLayout';
import NotFoundPage from '@/pages/NotFoundPage';
import StyleGuidePage from '@/pages/StyleGuidePage';
import VerifyPage from '@/pages/VerifyPage';

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <MainLayout />,
    children: [
      { index: true, element: <VerifyPage /> },
      { path: ROUTES.STYLE_GUIDE, element: <StyleGuidePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
