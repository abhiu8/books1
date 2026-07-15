import { createRoot } from "react-dom/client";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import Home from "./component/Home";
import About from "./component/About";
import Products from "./component/Products";
import Productdetail from "./component/Productdetail";
import Reg from "./component/Reg";
import Login from "./component/Login";
import Contact from "./component/Contact";
import Navbar from "./component/Navbar";
import Error from "./component/Error";

import ThemeProvider from "./context/Theamcontext";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navbar />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "home",
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "products",
        element: <Products />,
      },
      {
        path: "products/:id",
        element: <Productdetail />,
      },
      {
        path: "prod/:pid",
        element: <Productdetail />,
      },
      {
        path: "reg",
        element: <Reg />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <RouterProvider router={router} />
  </ThemeProvider>
);