import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import ApplicationHub from '../pages/application-hub/ApplicationHub';
import FinancePage from '../pages/finance/FinancePage';
import HealthPage from '../pages/health/HealthPage';
import TasksPage from '../pages/tasks/TasksPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <ApplicationHub />,
      },
      {
        path: 'finance',
        element: <FinancePage />,
      },
      {
        path: 'health',
        element: <HealthPage />,
      },
      {
        path: 'tasks',
        element: <TasksPage />,
      },
    ],
  },
]);

const AppRouter = () => <RouterProvider router={router} />;

export default AppRouter;