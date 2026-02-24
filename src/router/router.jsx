import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../pages/RootLayout";
import Home from "../pages/Home";
import SignupForm from "../pages/Signup";
import Login from "../pages/Login";
import PrivateLoggedInRoute from "../components/PrivateLoggedInRoute";
import Cart from "../pages/Cart";

export const rootRouter = createBrowserRouter([
  {
    path: "/",

    element: <RootLayout></RootLayout>,
    children: [
      { path: "/", index: true, element: <Home></Home> },
      { path: "/sign-up", element: <SignupForm></SignupForm> },
      { path: "/login", element: <Login></Login> },
      {
        path: "/cart",
        element: (
          <PrivateLoggedInRoute>
            <Cart></Cart>
          </PrivateLoggedInRoute>
        ),
      },
    ],
  },
]);
