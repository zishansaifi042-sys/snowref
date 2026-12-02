import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Phone, ShoppingCart, X } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { SnowRefLogo } from "./SnowRefLogo";

const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/services", label: "Services" },
  { to: "/used-acs", label: "Used ACs" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" }
];

export function Navbar() {
  const { brand, cartTotals, badgeBumpTick, openCartDrawer, openCallbackModal } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <div className="container">
          <div className="nav-shell">
            <Link to="/" className="brand-link" aria-label="Snow Ref Home">
              <SnowRefLogo />
            </Link>

            <nav className="nav-links" aria-label="Primary Navigation">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="nav-actions">
              <a
                href={`tel:${brand.phoneHref}`}
                className="nav-phone"
                title="Call Snow Ref Service Line"
              >
                <Phone size={15} />
                <span>{brand.phoneDisplay}</span>
              </a>

              <button
                type="button"
                className="cart-trigger"
                onClick={openCartDrawer}
                aria-label="Open Cart"
              >
                <ShoppingCart size={16} />
                <span>Cart</span>
                <span key={badgeBumpTick} className={`cart-badge${badgeBumpTick > 0 ? " bump" : ""}`}>
                  {cartTotals.count}
                </span>
              </button>

              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={openCallbackModal}
              >
                Book Callback
              </button>

              <button
                type="button"
                className="mobile-menu-btn"
                onClick={() => setMobileOpen(true)}
                aria-label="Open Menu"
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`mobile-nav-drawer${mobileOpen ? " open" : ""}`}
        aria-hidden={!mobileOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) setMobileOpen(false);
        }}
      >
        <div className="mobile-nav-panel">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Link to="/" className="brand-link" onClick={() => setMobileOpen(false)}>
              <SnowRefLogo />
            </Link>
            <button
              type="button"
              className="icon-close-btn"
              onClick={() => setMobileOpen(false)}
              aria-label="Close Menu"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="mobile-nav-links">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink to="/leads" onClick={() => setMobileOpen(false)}>
              Saved Inquiries (Staff)
            </NavLink>
          </nav>

          <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "0.65rem" }}>
            <a href={`tel:${brand.phoneHref}`} className="btn btn-secondary">
              <Phone size={16} /> Call {brand.phoneDisplay}
            </a>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setMobileOpen(false);
                openCallbackModal();
              }}
            >
              Book Callback
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setMobileOpen(false);
                openCartDrawer();
              }}
            >
              <ShoppingCart size={16} /> Open Cart &amp; Checkout
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
