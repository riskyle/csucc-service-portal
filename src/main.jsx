import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayout from "./layouts/RootLayout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Requests from "./pages/Requests.jsx";
import RequestDetails from "./components/RequestDetails.jsx";
import RequestForm from "./components/RequestForm.jsx";
import Login from "./pages/auth/Login.jsx";
import GuestLayout from "./layouts/GuestLayout.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "requests", Component: Requests },
      { path: "request-details/:id", Component: RequestDetails },
      { path: "request-form", Component: RequestForm },
    ],
  },
  {
    path: "auth",
    Component: GuestLayout,
    children: [{ path: "login", Component: Login }],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
