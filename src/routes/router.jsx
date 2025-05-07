import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";


import Home from "../pages/Home";
import Categories from "../components/Categories";
import Categorie from "../pages/Categorie";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AuthLayout from "../layouts/AuthLayout";

const router= createBrowserRouter(
  [
    {
      path:"/",
      element:<HomeLayout></HomeLayout>,
      children:[
        {
          path:"/",
          element:<Home></Home>,
        },
        {
          path:"/category/:id",
          element:<Categorie></Categorie>,
          loader: ()=> fetch('/products.json'),
        },
        
      ]
    },
   
    {
      path:"/auth",
      element: <AuthLayout></AuthLayout>,
      children:[
        {
          path:"/auth/login",
          element:<Login></Login>,
        },
        {
          path:"/auth/register",
          element: <Register></Register>
        },
      ]
    },
    {
      path:"/subscription",
      element:<h2> Subscription</h2>,
    },
    {
      path:"/*",
      element:<h2>Error 404</h2>,
    },
  ]
)

export default router;