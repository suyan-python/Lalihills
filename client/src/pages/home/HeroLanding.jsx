import End from "./End";
import Shop from "../shop/Shop";
import SocialsSummary from "../socials/SocialsSummary";
import NewHero from "./NewHero";
import CoffeeFamilySection from "./CoffeeFamilySection";
import WhereItBegins from "./WhereItBegins";
import TeaFamilySection from "./TeaFamilySection";
import NewsLetter from "./NewsLetter";

const Landing = () => {
  return (
    <div className="relative z-10 overflow-hidden bg-lightCream text-ink">
      <NewHero />
      {/* <Hero /> */}

      <Shop />

      {/* <LaliComingSoon /> */}

      {/* <FeaturedProduct /> */}

      {/* <Halfhalf /> */}

      {/* <ContextSection /> */}

      {/* <Halfhalf2 /> */}

      <CoffeeFamilySection />

      {/* <AuthenticSection /> */}

      {/* <TobeUsed /> */}

      <WhereItBegins />

      <TeaFamilySection />

      <SocialsSummary />

      {/* <Collab /> */}

      {/* <SummerOfferings /> */}

      {/* <ShopBanner /> */}

      {/* <FeatureStandard /> */}

      {/* <CertificationSection /> */}
      <NewsLetter />

      <End />
    </div>
  );
};

export default Landing;
