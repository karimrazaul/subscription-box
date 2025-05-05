import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";


import Home from "../pages/Home";
import Categories from "../components/Categories";
import Categorie from "../pages/Categorie";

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
      element:<h2> Authentication</h2>,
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