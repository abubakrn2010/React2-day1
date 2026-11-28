import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./Layout";

const Home = lazy(() => import("./Home"));
const Reviy = lazy(() => import("./Components/Figma/Info"));
const Info = lazy(() => import("./Components/Figma/Info"));
const UserRev = lazy(() => import("./Components/Figma/UserRev"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "revi",
        element: <Reviy />,
      },
      {
        path: "revi/:id",
        element: <Info />,
      },
      {
        path: "UserRev",
        element: <UserRev />,
      },
    ],
  },
]);

const App = () => {
  return (
    <Suspense fallback={<h1 className="mt-72 text-center text-3xl">Loading Page...</h1>}>
      <RouterProvider router={router} />
    </Suspense>
  );
};

export default App;
