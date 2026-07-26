import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Layout } from "./layout/Layout";
import { Home } from "./pages/Home/Home";
import { About } from "./pages/About/About";
import { Menu } from "./pages/Menu/Menu";
import { Gallery } from "./pages/Gallery/Gallery";
import { Journey } from "./pages/Journey/Journey";
import { Journal } from "./pages/Journal/Journal";
import { Events } from "./pages/Events/Events";
import { Faq } from "./pages/Faq/Faq";
import { Contact } from "./pages/Contact/Contact";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/menu",
        element: <Menu />,
      },
      {
        path: "/gallery",
        element: <Gallery />,
      },
      {
        path: "/journey",
        element: <Journey />,
      },
      {
        path: "/journal",
        element: <Journal />,
      },
      {
        path: "/events",
        element: <Events />,
      },
      {
        path: "/faq",
        element: <Faq />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
    ],
  },
]);

export const App = () => {
  return <RouterProvider router={router} />;
};
