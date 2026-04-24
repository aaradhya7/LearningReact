import React from "react";
import ReactDOM from "react-dom/client"; 
import './index.css'
import { createBrowserRouter } from "react-router-dom";
import { RouterProvider } from "react-router-dom";

import Home from './components/header/Home/home'
import Footer from './components/header/footer/footer'
import Layout from "./Layout.jsx";
import About from "./components/header/About/About";
import Contactus from "./components/header/Contactus/Contactus.jsx";
import User from "./components/header/User/User.jsx";
import Github from "./components/header/Github/Github.jsx";

const router = createBrowserRouter([
  {
    path: '/',
    element:<Layout/>,
    children:[
      {
        path: "",
        element:<Home/>
      },
      {
        path:"about",
        element:<About/>
      },
      {
        path:"contactus",
        element:<Contactus/>
      },
      {
        path:"user/:id",
        element:<User/>
      },
      {
          path:"github",
          element:<Github/>
      }
    ]
  }
])
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);