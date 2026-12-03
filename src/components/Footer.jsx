import React from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, useStore } from "../context/StoreContext";
import { SnowRefLogo } from "./SnowRefLogo";

export function Footer() {
  const { brand } = useStore();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-link" style={{ marginBottom: "0.9rem" }}>
              <SnowRefLogo />
            </Link>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", maxWidth: "36ch" }}>
              Complete residential &amp; commercial HVAC cooling care, PCB lab repair, 24×7 emergency
              support, LPG gas piping, and certified pre-owned air conditioners.
            </p>
            <div style={{ marginTop: "1rem", display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
              <a href={`tel:${brand.phoneHref}`} className="btn btn-secondary btn-sm">
                <Phone size={15} /> {brand.phoneDisplay}
              </a>
              <a
                href={buildWhatsAppUrl("Hello Snow Ref, I need assistance with my AC.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
              >
                <MessageCircle size={15} /> WhatsApp
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Our Services</h3>
            <ul className="footer-links">
              <li><Link to="/services">AC Service &amp; Power Jet</Link></li>
              <li><Link to="/services">AC Installation &amp; Piping</Link></li>
              <li><Link to="/services">AC AMC Maintenance Plans</Link></li>
              <li><Link to="/services">AC &amp; Inverter PCB Repair</Link></li>
              <li><Link to="/services">24×7 Night Emergency &amp; LPG Pipe</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Explore</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/used-acs">Refurbished Used ACs</Link></li>
              <li><Link to="/about">About Snow Ref</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Workshop &amp; Hours</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.86rem", lineHeight: 1.6 }}>
              {brand.address}
            </p>
            <p style={{ fontSize: "0.85rem", marginTop: "0.45rem" }}>
              <a href={`mailto:${brand.email}`} style={{ color: "var(--brand-cyan)" }}>
                {brand.email}
              </a>
            </p>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginTop: "0.6rem", fontWeight: 600 }}>
              {brand.serviceHours}
            </p>
            <p style={{ color: "var(--brand-cyan)", fontSize: "0.82rem", marginTop: "0.3rem" }}>
              {brand.emergencyBadge}
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {brand.name} — {brand.tagline} All rights reserved.
          </span>
          <span>{brand.warrantyNote}</span>
        </div>
      </div>
    </footer>
  );
}
