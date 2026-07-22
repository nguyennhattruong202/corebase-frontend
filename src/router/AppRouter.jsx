import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import ApplicationHub from "../pages/application-hub/ApplicationHub";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <ApplicationHub />,
      },
    ],
  },
]);

export default router;