import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "../features/home/Home";
import Search from "../features/search/Search";
import Library from "../features/library/Library";
import Layout from "../components/Layout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "search", element: <Search /> },
      { path: "library", element: <Library /> },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
