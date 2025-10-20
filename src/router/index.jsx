import { createBrowserRouter } from "react-router";
import App from "../pages/App";
import Home from "../pages/home";

export const router = createBrowserRouter([
  {
    path: "/app",
    element: <App />,
  },
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/product",
    element: <product />,
  },
]);
