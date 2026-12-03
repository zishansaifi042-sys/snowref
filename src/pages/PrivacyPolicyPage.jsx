import React from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export function PrivacyPolicyPage() {
  const { brand } = useStore();

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "860px" }}>
        <span className="section-kicker">Legal &amp; Trust</span>
        <h1 className="section-title" style={{ marginBottom: "0.75rem" }}>
          Privacy Policy
        </h1>
        <p className="section-subtitle" style={{ marginBottom: "2rem" }}>
          Effective for {brand.name} ({brand.tagline}) — {brand.address}
        </p>

        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: "1.15rem" }}>
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "0.35rem" }}>
              1. Information We Collect
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.94rem" }}>
              When you submit a callback request, service booking cart, or contact inquiry on our
              website, we collect your name, mobile number, optional email address, service address,
              PIN code, preferred callback slot, and AC service notes.
            </p>
          </div>

          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "0.35rem" }}>
              2. How We Use Your Details
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.94rem" }}>
              Your contact details are used solely to schedule technician visits, provide service
              estimates, follow up on your AC or piping inquiry, and coordinate warranty support. We do
              not sell or rent your personal information to third-party marketers.
            </p>
          </div>

          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "0.35rem" }}>
              3. Data Storage &amp; Security
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.94rem" }}>
              Form submissions are stored securely in our protected database so our coordinators can
              assign a Ticket ID and respond promptly. Access to customer inquiry records is restricted
              to authorized Snow Ref staff.
            </p>
          </div>

          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "0.35rem" }}>
              4. Contact for Privacy Requests
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.94rem" }}>
              To update or remove your inquiry details, call us at{" "}
              <a href={`tel:${brand.phoneHref}`} className="text-cyan">
                {brand.phoneDisplay}
              </a>{" "}
              or email{" "}
              <a href={`mailto:${brand.email}`} className="text-cyan">
                {brand.email}
              </a>
              .
            </p>
          </div>

          <div style={{ paddingTop: "0.5rem" }}>
            <Link to="/contact" className="btn btn-primary btn-sm">
              Contact Snow Ref →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
