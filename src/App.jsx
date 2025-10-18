import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./pages/HomePage";
import Layout from "./pages/Layout";
import Search from "./pages/SeachPage";
import FavoritePage from "./pages/FavoritePage";
import MovieDetailsPage from "./pages/MovieDetailsPage";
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
        path: "/home",
        element: <Home />,
      },
      {
        path: "/search",
        element: <Search />,
      },
      {
        path: "/fav",
        element: <FavoritePage />,
      },
      {
        path: "/details/:id",
        element: <MovieDetailsPage />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
