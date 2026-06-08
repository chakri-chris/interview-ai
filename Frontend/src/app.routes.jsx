import {createBrowserRouter, RouterProvider} from "react-router";
import Login from "./features/auth/pages/Login.jsx";
import Register from "./features/auth/pages/Register.jsx";
import Logout from "./features/auth/pages/Logout.jsx";
import Home from "./features/auth/pages/Home.jsx";

export const router =  createBrowserRouter([
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/logout",
        element: <Logout />
    },
    {
        path: "/",
        element: <Home />
    }
])