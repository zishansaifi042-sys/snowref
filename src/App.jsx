import React, { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { FloatingCartBar } from "./components/FloatingCartBar";
import { CartDrawer } from "./components/CartDrawer";
import { ServiceModal } from "./components/ServiceModal";
import { UsedAcModal } from "./components/UsedAcModal";
import { CallbackModal } from "./components/CallbackModal";
import { ToastStack } from "./components/ToastStack";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { UsedAcsPage } from "./pages/UsedAcsPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { LeadsPage } from "./pages/LeadsPage";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { TermsPage } from "./pages/TermsPage";

const PAGE_TITLES = {
  "/": "Snow Ref — Aapke AC ka Dost! | AC Service, Repair & HVAC Jaipur Since 1995",
  "/services": "AC Services, Copper Piping & LPG Gas Piping | Snow Ref Jaipur",
  "/used-acs": "Certified Refurbished Used ACs | Snow Ref Jaipur",
  "/about": "About Snow Ref — Serving Jaipur Since 1995",
  "/contact": "Contact Snow Ref | 24×7 AC Service & Emergency Helpline Jaipur",
  "/privacy-policy": "Privacy Policy | Snow Ref",
  "/terms": "Terms of Service | Snow Ref"
};

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = PAGE_TITLES[pathname] || PAGE_TITLES["/"];
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute("href", `https://snowref.net${pathname === "/" ? "/" : pathname}`);
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <>
      <ScrollManager />
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/used-acs" element={<UsedAcsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/leads" element={<LeadsPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
      <FloatingCartBar />
      <CartDrawer />
      <ServiceModal />
      <UsedAcModal />
      <CallbackModal />
      <ToastStack />
    </>
  );
}

export default App;
