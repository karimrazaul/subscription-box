import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";


import Home from "../pages/Home";
import Categories from "../components/Categories";
import Categorie from "../pages/Categorie";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AuthLayout from "../layouts/AuthLayout";
import ProductDetails from "../pages/ProductDetails";
import PrivateRoute from "../Provider/PrivateRoute";
import Loading from "../pages/Loading";
import MyProfile from "../pages/MyProfile";
import UserDetails from "../components/UserDetails";
import Error from "../pages/Error";
import About from "../components/homeLayout/About";
import Success from "../components/homeLayout/Success";
import Abouts from "../components/Abouts";
import Succeed from "../components/Succeed";


const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <HomeLayout></HomeLayout>,
      children: [
        {
          path: "/",
          element: <Home></Home>,
        },
       
      
       
        {
          path: "/category/:id",
          element: <Categorie></Categorie>,
          loader: () => fetch('/products.json'),
          hydrateFallbackElement: <Loading></Loading>,
        },

      ]
    },
     {
          path: "/about",
          element: <About></About>,
          children:[
            {
              path: "/about/abouts",
          element: <Abouts></Abouts>
            }
          ]
        },
     {
          path: "/success",
          element: <Success></Success>,
          children:[
            {
              path: "/success/succeed",
          element: <Succeed></Succeed>,
            }
          ]
        },
     {
          path: "/myprofile",
          element: <MyProfile></MyProfile>,
          children:[
            {
              path:'/myprofile/userDetails',
              element:<UserDetails></UserDetails>
            }
          ]
        },
    {
      path: "/auth",
      element: <AuthLayout></AuthLayout>,
      children: [
        {
          path: "/auth/login",
          element: <Login></Login>,
        },
        {
          path: "/auth/register",
          element: <Register></Register>
        },
      ]
    },
    {
      path: "/product-details/:id",
      element: (<PrivateRoute>
        <ProductDetails></ProductDetails>
      </PrivateRoute>),
      loader: () => fetch('/products.json'),
      hydrateFallbackElement: <Loading></Loading>,
    },
    {
      path: "/*",
      element: <Error></Error>
    },
  ]
)

export default router;