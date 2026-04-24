import React from "react";
import Header from './components/header/Header/Header'
import Home from './components/header/Home/home'
import About from "./components/header/About/About";
import Footer from './components/header/footer/footer'
import { Outlet } from "react-router-dom";

function Layout(){
    return (
        <>
            <Header />
            <Outlet />
            <Footer />
        </>
    )
}
export default Layout