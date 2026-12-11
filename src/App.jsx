import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SiteLayout from "./components/SiteLayout";
import { HomePage, AboutPage, ServicesPage, ServiceDetailPage, ServiceAreasPage, ContactPage, NotFoundPage } from "./pages/Pages";
import "./styles/white-oak.css";

export function WhiteOakApp() {
  return <BrowserRouter><SiteLayout><Routes>
    <Route path="/" element={<HomePage/>}/>
    <Route path="/about" element={<AboutPage/>}/>
    <Route path="/services" element={<ServicesPage/>}/>
    <Route path="/services/:slug" element={<ServiceDetailPage/>}/>
    <Route path="/service-areas" element={<ServiceAreasPage/>}/>
    <Route path="/contact" element={<ContactPage/>}/>
    <Route path="*" element={<NotFoundPage/>}/>
  </Routes></SiteLayout></BrowserRouter>;
}
export default WhiteOakApp;
