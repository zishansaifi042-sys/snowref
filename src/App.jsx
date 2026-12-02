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

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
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
