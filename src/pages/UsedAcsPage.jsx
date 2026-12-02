import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { UsedAcCard } from "../components/UsedAcCard";
import { CartCheckoutPanel } from "../components/CartCheckoutPanel";

const USED_FILTERS = [
  { id: "all", label: "All Used ACs" },
  { id: "split-inverter", label: "Inverter Split" },
  { id: "split-standard", label: "Standard Split" },
  { id: "window", label: "Window AC" },
  { id: "split-heavy", label: "2.0 Ton Heavy" }
];

export function UsedAcsPage() {
  const { usedACs, ownerMode, setOwnerMode } = useStore();
  const [activeCat, setActiveCat] = useState("all");

  const filtered = usedACs.filter((u) => activeCat === "all" || u.category === activeCat);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="page-banner-box">
            <div style={{ maxWidth: "720px", position: "relative", zIndex: 2 }}>
              <span className="section-kicker">❄ Certified Second-Hand ACs</span>
              <h1 className="section-title">Pre-Owned &amp; Refurbished Air Conditioners</h1>
              <p className="section-subtitle">
                Browse our certified, workshop-tested second-hand Split &amp; Window ACs. Click{" "}
                <strong>More Details &amp; Photos</strong> to inspect full unit specs &amp; photos, or
                tap <strong>+ Add</strong> to add any AC straight to your Cart.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem", position: "relative", zIndex: 2 }}>
              <button
                type="button"
                className={`btn btn-sm ${ownerMode ? "btn-primary" : "btn-secondary"}`}
                onClick={() => setOwnerMode((v) => !v)}
              >
                {ownerMode ? "✓ Owner Photo Mode Active" : "Owner Mode: Upload Photos to Slots"}
              </button>
              <a href="#cart-section" className="btn btn-primary btn-sm">
                Go to Cart &amp; Checkout ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="filter-bar">
            <div className="filter-tabs" role="tablist" aria-label="Filter Used ACs">
              {USED_FILTERS.map((tab) => (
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
            <span className="meta-chip" style={{ borderColor: "var(--border-cyan)", color: "var(--brand-cyan)" }}>
              3-Month Workshop Warranty • Optional Doorstep Fitting
            </span>
          </div>

          <div className="used-ac-grid">
            {filtered.map((unit) => (
              <UsedAcCard key={unit.id} unit={unit} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div
            className="cart-panel-card"
            id="cart-section"
            style={{ position: "static", maxWidth: "760px", marginInline: "auto" }}
          >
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
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 800 }}>
                  Used AC &amp; Service Cart Checkout
                </h2>
                <small style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>
                  Manage quantities (+1 / +2), enter your delivery address &amp; PIN code, or contact
                  directly
                </small>
              </div>
              <Link to="/services" className="btn btn-ghost btn-sm">
                + Add Installation Service
              </Link>
            </div>
            <CartCheckoutPanel />
          </div>
        </div>
      </section>
    </>
  );
}
