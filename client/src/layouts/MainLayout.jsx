import { Outlet, useLocation } from "react-router-dom";
import Banner from "../constant/Banner";
import Navbar from "../constant/Navbar";
import Footer from "../constant/Footer";
import FooterBt from "../constant/FooterBT";

const MainLayout = () => {
  const { pathname } = useLocation();

  const isProductPage =
    pathname.startsWith("/shop/coffee/") || pathname.startsWith("/shop/tea/");

  return (
    <div className="min-h-screen">
      {/* {!isProductPage && <Banner />} */}
      {<Navbar />}

      <main className="relative">
        <Outlet />
      </main>

      {/* {!isProductPage && <Footer />} */}
      <FooterBt />
      <Footer />
    </div>
  );
};

export default MainLayout;
