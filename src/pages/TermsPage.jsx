import React from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export function TermsPage() {
  const { brand } = useStore();

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "860px" }}>
        <span className="section-kicker">Legal &amp; Service Terms</span>
        <h1 className="section-title" style={{ marginBottom: "0.75rem" }}>
          Terms of Service
        </h1>
        <p className="section-subtitle" style={{ marginBottom: "2rem" }}>
          {brand.name} — Serving Jaipur Since {brand.establishedYear || "1995"}
        </p>

        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "1.15rem" }}>
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "0.35rem" }}>
              1. Service Estimates &amp; Transparent Pricing
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.94rem" }}>
              Listed prices (including AC servicing, installation, AC copper piping at ₹380 per feet,
              and LPG gas piping at ₹350 per feet with accessories) represent standard rates. Final
              quantities, spare parts, or site-specific requirements are confirmed with you upfront
              before work begins.
            </p>
          </div>

          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "0.35rem" }}>
              2. Inspection &amp; Repair Diagnosis
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.94rem" }}>
              When an inspection fee applies to fault diagnosis, it is adjusted into the final repair
              bill once you approve the quoted repair estimate.
            </p>
          </div>

          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "0.35rem" }}>
              3. Service &amp; Refurbished AC Warranties
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.94rem" }}>
              Warranty terms vary by service (30-day cooling warranty on jet servicing, 90-day warranty
              on qualifying repairs/PCBs, and 3-month Snow Ref workshop warranty on certified
              second-hand ACs). Warranty covers the specific work or unit serviced by our team and
              excludes physical damage or external power surge faults.
            </p>
          </div>

          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "0.35rem" }}>
              4. Support &amp; Workshop Location
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.94rem" }}>
              Workshop: {brand.address}. Helpline:{" "}
              <a href={`tel:${brand.phoneHref}`} className="text-cyan">
                {brand.phoneDisplay}
              </a>{" "}
              | Email:{" "}
              <a href={`mailto:${brand.email}`} className="text-cyan">
                {brand.email}
              </a>
              .
            </p>
          </div>

          <div style={{ paddingTop: "0.5rem" }}>
            <Link to="/services" className="btn btn-primary btn-sm">
              Browse Services →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
