import { BrowserRouter as Router, Routes, Route } from "react-router";
import PageTransition from "@/react-app/components/PageTransition";
import ScrollToTop from "@/react-app/components/ScrollToTop";
import HomePage from "@/react-app/pages/Home";
import AboutPage from "@/react-app/pages/About";
import ServicesPage from "@/react-app/pages/Services";
import LandscapeDesignPage from "@/react-app/pages/services/LandscapeDesign";
import IrrigationSystemsPage from "@/react-app/pages/services/IrrigationSystems";
import LawnCarePage from "@/react-app/pages/services/LawnCare";
import FlowerGardensPage from "@/react-app/pages/services/FlowerGardens";
import TreeCarePage from "@/react-app/pages/services/TreeCare";
import FallCleanupPage from "@/react-app/pages/services/FallCleanup";
import PropertyCarePage from "@/react-app/pages/services/PropertyCare";
import GalleryPage from "@/react-app/pages/Gallery";
import BlogPage from "@/react-app/pages/Blog";
import SpringLandscapingPage from "@/react-app/pages/blog/SpringLandscaping";
import CoastalPlantsPage from "@/react-app/pages/blog/CoastalPlants";
import ContactPage from "@/react-app/pages/Contact";
import EastHamptonPage from "@/react-app/pages/locations/EastHampton";
import SouthamptonPage from "@/react-app/pages/locations/Southampton";
import BridgehamptonPage from "@/react-app/pages/locations/Bridgehampton";
import SagHarborPage from "@/react-app/pages/locations/SagHarbor";
import MontaukPage from "@/react-app/pages/locations/Montauk";
import WainscottPage from "@/react-app/pages/locations/Wainscott";
import SpringsPage from "@/react-app/pages/locations/Springs";
import HamptonBaysPage from "@/react-app/pages/locations/HamptonBays";
import WaterMillPage from "@/react-app/pages/locations/WaterMill";
import AmagansettPage from "@/react-app/pages/locations/Amagansett";
import NorthSeaPage from "@/react-app/pages/locations/NorthSea";
import LocationsPage from "@/react-app/pages/Locations";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <PageTransition>
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/landscape-design" element={<LandscapeDesignPage />} />
            <Route path="/services/irrigation-systems" element={<IrrigationSystemsPage />} />
            <Route path="/services/lawn-care" element={<LawnCarePage />} />
            <Route path="/services/flower-gardens" element={<FlowerGardensPage />} />
            <Route path="/services/tree-care" element={<TreeCarePage />} />
            <Route path="/services/fall-cleanup" element={<FallCleanupPage />} />
            <Route path="/services/property-care" element={<PropertyCarePage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/spring-landscaping-tasks" element={<SpringLandscapingPage />} />
            <Route path="/blog/coastal-plant-selection" element={<CoastalPlantsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/locations" element={<LocationsPage />} />
            <Route path="/locations/east-hampton" element={<EastHamptonPage />} />
            <Route path="/locations/southampton" element={<SouthamptonPage />} />
            <Route path="/locations/bridgehampton" element={<BridgehamptonPage />} />
            <Route path="/locations/sag-harbor" element={<SagHarborPage />} />
            <Route path="/locations/montauk" element={<MontaukPage />} />
            <Route path="/locations/wainscott" element={<WainscottPage />} />
            <Route path="/locations/springs" element={<SpringsPage />} />
            <Route path="/locations/hampton-bays" element={<HamptonBaysPage />} />
            <Route path="/locations/water-mill" element={<WaterMillPage />} />
            <Route path="/locations/amagansett" element={<AmagansettPage />} />
            <Route path="/locations/north-sea" element={<NorthSeaPage />} />
          </Routes>
        </PageTransition>
      </Router>
  );
}
