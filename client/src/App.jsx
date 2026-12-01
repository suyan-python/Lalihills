import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import ScrollManager from "./components/ScrollManager";
import { coffeeProducts, teaProducts } from "./data/products";
import CartDrawer from "./layouts/CartDrawer";
import FloatingCartButton from "./layouts/FloatingCartButton";
import CanonicalUrl from "./components/CanonicalUrl";
import PageViewTracker from "./components/PageViewTracker";
import SmoothScroll from "./components/SmoothScroll";

const Landing = lazy(() => import("./pages/home/HeroLanding"));
const Support = lazy(() => import("./pages/contact/Support"));
const About = lazy(() => import("./pages/about/About"));
const Coffee = lazy(() => import("./pages/shop/Coffee"));
const Tea = lazy(() => import("./pages/shop/Tea"));
const Shop = lazy(() => import("./pages/shop/Shop"));
const ProductDetails = lazy(() => import("./pages/shop/ProductDetails"));
const ProductDetailsLeft = lazy(() =>
  import("./pages/shop/ProductDetailsLeft"),
);
const Checkout = lazy(() => import("./pages/checkout/Checkout"));
const NotFound = lazy(() => import("./components/NotFound"));
const HelpMeChoose = lazy(() => import("./components/HelpMeChoose"));
const Trending = lazy(() => import("./pages/trending/Trending"));
const TopTrending = lazy(() => import("./pages/trending/TopTrending"));
const NewestTrending = lazy(() => import("./pages/trending/NewestTrending"));
const HotTrending = lazy(() => import("./pages/trending/HotTrending"));
const Explore = lazy(() => import("./pages/explore/Explore"));
const SocialsLanding = lazy(() => import("./pages/socials/SocialsLanding"));

function App() {
  const allProducts = [...coffeeProducts, ...teaProducts];

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const handleThemeToggle = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <>
      <BrowserRouter>
        <CanonicalUrl />
        <PageViewTracker />
        <ScrollManager />
        <SmoothScroll />
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center bg-lightCream text-[9px] uppercase tracking-[0.3em] text-ink/50">
              Loading...
            </div>
          }
        >
          <Routes>
            <Route path="*" element={<NotFound />} />

            <Route element={<MainLayout />}>
              {/* Home */}
              <Route path="/" element={<Landing />} />
              {/* <Route path="/" element={<LaaliCollectionsShowcase />} /> */}

              {/* Shop */}
              <Route path="/shop" element={<Shop />} />
              <Route path="/product" element={<ProductDetailsLeft />} />
              <Route
                path="/shop/coffee/:slug"
                element={
                  <ProductDetails
                    products={allProducts}
                    darkMode={darkMode}
                    onThemeToggle={handleThemeToggle}
                  />
                }
              />
              <Route
                path="/shop/tea/:slug"
                element={
                  <ProductDetails
                    products={allProducts}
                    darkMode={darkMode}
                    onThemeToggle={handleThemeToggle}
                  />
                }
              />
              <Route path="/shop/help-me-choose" element={<HelpMeChoose />} />
              <Route path="/shop/coffee" element={<Coffee />} />
              <Route path="/shop/tea" element={<Tea />} />

              {/* Trending  */}

              <Route path="/trending" element={<Trending />} />
              <Route path="/trending/top" element={<TopTrending />} />
              <Route path="/trending/newest" element={<NewestTrending />} />
              <Route path="/trending/hot" element={<HotTrending />} />

              {/* Explore */}
              <Route path="/explore" element={<Explore />} />
              <Route
                path="/explore/origins"
                element={<div className="p-10">Origins</div>}
              />
              <Route
                path="/explore/farmers"
                element={<div className="p-10">Farmers</div>}
              />
              <Route
                path="/explore/processes"
                element={<div className="p-10">Our Processes</div>}
              />
              <Route
                path="/explore/why-laali-hills"
                element={<div className="p-10">Why Laali Hills</div>}
              />
              <Route
                path="/explore/nepal-coffee"
                element={<div className="p-10">Nepal Coffee</div>}
              />

              {/* Socials  */}
              <Route path="/socials" element={<SocialsLanding />} />

              {/* Stories */}
              <Route
                path="/stories"
                element={<div className="p-10">Stories</div>}
              />
              <Route
                path="/stories/farm"
                element={<div className="p-10">Farm Stories</div>}
              />
              <Route
                path="/stories/coffee"
                element={<div className="p-10">Coffee Blog</div>}
              />
              <Route
                path="/stories/tea"
                element={<div className="p-10">Tea Blog</div>}
              />
              <Route
                path="/stories/culture"
                element={<div className="p-10">Culture</div>}
              />

              {/* About */}
              <Route path="/about" element={<About />} />
              <Route path="/aboutLaaliHills" element={<About />} />

              {/* Support */}
              <Route path="/support" element={<Support />} />
              <Route path="/checkout" element={<Checkout />} />
            </Route>
          </Routes>
        </Suspense>

        <FloatingCartButton />
        <CartDrawer />
      </BrowserRouter>
    </>
  );
}

export default App;
