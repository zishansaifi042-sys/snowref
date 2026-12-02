import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { ServiceCard } from "../components/ServiceCard";
import { CartCheckoutPanel } from "../components/CartCheckoutPanel";

const FILTER_TABS = [
  { id: "all", label: "All 8 Services" },
  { id: "maintenance", label: "Service & AMC" },
  { id: "installation", label: "Installation" },
  { id: "piping", label: "AC & LPG Piping" },
  { id: "repair", label: "Repair & PCB" },
  { id: "emergency", label: "24×7 Night Emergency" }
];

export function ServicesPage() {
  const { brand, services } = useStore();
  const [activeCat, setActiveCat] = useState("all");

  const filtered = services.filter((s) => activeCat === "all" || s.category === activeCat);

  return (
    <>
      <section className="page-banner">
        <div className="container-wide">
          <div className="page-banner-box">
            <div style={{ maxWidth: "720px", position: "relative", zIndex: 2 }}>
              <span className="section-kicker">❄ 8 Specialized HVAC &amp; Piping Services</span>
              <h1 className="section-title">Select Services &amp; Build Your Booking Cart</h1>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", position: "relative", zIndex: 2 }}>
              <a href={`tel:${brand.phoneHref}`} className="btn btn-primary">
                {brand.phoneDisplay}
              </a>
              <a href="#cart-section" className="btn btn-secondary btn-sm">
                Jump to Cart Section ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container-wide">
          <div className="filter-bar">
            <div className="filter-tabs" role="tablist" aria-label="Filter Services">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`filter-tab${activeCat === tab.id ? " active" : ""}`}
                  onClick={() => setActiveCat(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <Link to="/used-acs" className="btn btn-ghost btn-sm">
              Need a Used AC too? Browse Used ACs →
            </Link>
          </div>

          <div className="services-layout">
            <div className="services-grid">
              {filtered.map((svc) => (
                <ServiceCard key={svc.id} service={svc} />
              ))}
            </div>

            <aside className="cart-panel-card" id="cart-section" aria-label="Service Cart and Customer Query">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "0.9rem",
                  paddingBottom: "0.75rem",
                  borderBottom: "1px solid var(--border-subtle)"
                }}
              >
                <div>
                  <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 800 }}>
                    Service &amp; Order Cart
                  </h2>
                  <small style={{ color: "var(--text-muted)", fontSize: "0.78rem" }}>
                    Adjust +1 / +2 units &amp; enter contact details below
                  </small>
                </div>
                <span className="meta-chip" style={{ borderColor: "var(--border-cyan)", color: "var(--brand-cyan)" }}>
                  Saved Auto
                </span>
              </div>

              <CartCheckoutPanel />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
