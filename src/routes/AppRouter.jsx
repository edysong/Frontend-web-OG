import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Home from "../pages/Home/Home";
import Shop from "../pages/Shop/Shop";
import ProductDetail from "../pages/Product/ProductDetail";
import Blog from "../pages/Blog/Blog";
import Services from "../pages/Services/Services";
import Lentes from "../pages/Lentes/Lentes";
import Membership from "../pages/Membership/Membership";
import Advisors from "../pages/Advisors/Advisors";

function AppRouter({ openCart }) {
  return (
    <BrowserRouter>
      <Navbar openCart={openCart} />

      <Routes>
        <Route path="/"           element={<Home />} />
        <Route path="/shop"       element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/blog"       element={<Blog />} />
        <Route path="/services"   element={<Services />} />
        <Route path="/lentes"     element={<Lentes />} />
        <Route path="/membership" element={<Membership />} />
        <Route path="/advisor"    element={<Advisors />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default AppRouter;
