import { createBrowserRouter } from "react-router";
import Login from "./features/auth/pages/Login.jsx"
import Register from "./features/auth/pages/Register.jsx"
import Protected from "./features/auth/components/Protected.jsx"

export const router=createBrowserRouter([
    {
        path:"/login",
        element:<Login/>
    },
    {
        path:"/Register",
        element:<Register/>
    },
    {
        path:"/",
        element:<Protected><div><h1>Home</h1></div></Protected>
    }
])