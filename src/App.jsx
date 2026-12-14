import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { useEffect } from "react";
import NavBar from "./components/NavBar";
import Header from "./components/Header";
import FeaturedVideos from "./components/FeaturedVideos";
import PhilosophyStatement from "./components/PhilosophyStatement";
import GameSubMenu from "./components/GameSubMenu";
import Gta6 from "./pages/Gta6";
import BrandStats from "./components/BrandStats";
import DiscordInvite from "./components/DiscordInvite";
import ResourcesPage from "./pages/ResourcesPage";
import SuccessPage from "./pages/SuccessPage";
import TermsPage from "./pages/TermsPage";
import VaultPage from "./pages/VaultPage";
import GalleryPage from "./pages/GalleryPage";
import StreamStartingSoon from "./components/StreamStartingSoon";
import CarColorEditor from "./pages/CarColorEditor";
import BeffBrowser from "./pages/BeffBrowser";
import BeffGuides from "./pages/BeffGuides";
import BeffGuideDetail from "./pages/BeffGuideDetail";
import BeffMerging from "./pages/BeffMerging";
import Gta6Checklist from "./pages/Gta6Checklist";
import NotFound from "./pages/NotFound";
import MerchStrip from "./components/MerchStrip";
import Footer from "./components/Footer";
import SEO from "./components/SEO";

function LayoutWrapper({ children }) {
  const location = useLocation();
  const isStreamOverlay = location.pathname === "/stream-overlay";

  useEffect(() => {
  if (location.hash) {
    const el = document.getElementById(location.hash.slice(1));
    if (el) {
      el.scrollIntoView();
      return;
    }
  }
  window.scrollTo(0, 0);
}, [location.pathname, location.hash]);

  return (
    <div
      className={`min-h-screen ${isStreamOverlay ? "bg-transparent" : "bg-bg"}`}
    >
      {!isStreamOverlay && <NavBar />}
      <main>{children}</main>
      {!isStreamOverlay && <Footer />}
    </div>
  );
}

const HomePage = () => (
  <>
    <SEO
      title="Architects of Excellence"
      description="Stella Crew: GTA crew resources, car builder, BEFF reference and the GTA 6 hub."
      path="/"
    />
    <Header />
    <GameSubMenu />
    <PhilosophyStatement />
    <BrandStats />
    <FeaturedVideos />
    <MerchStrip />
    <DiscordInvite />
  </>
);

export default function App() {
  return (
    <Router>
      <LayoutWrapper>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/vault" element={<VaultPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/stream-overlay" element={<StreamStartingSoon />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/gta6" element={<Gta6 />} />
          <Route path="/gta6/checklist" element={<Gta6Checklist />} />
          <Route path="/car-builder" element={<CarColorEditor />} />
          <Route path="/beff/components" element={<BeffBrowser />} />
          <Route path="/beff/guides" element={<BeffGuides />} />
          <Route path="/beff/guides/:id" element={<BeffGuideDetail />} />
          <Route path="/beff/merging" element={<BeffMerging />} />
          <Route path="/success" element={<SuccessPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </LayoutWrapper>
    </Router>
  );
}
