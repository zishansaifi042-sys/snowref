import React from "react";
import { useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { formatINR, useStore } from "../context/StoreContext";

export function FloatingCartBar() {
  const { cartTotals, openCartDrawer } = useStore();
  const { pathname } = useLocation();
  const visible = cartTotals.count > 0;
  const hideDesktopClass = pathname === "/services" ? " hide-on-desktop-services" : "";

  const handleAction = () => {
    const inlineCart = document.getElementById("cart-section");
    if (inlineCart && window.innerWidth >= 1120) {
      inlineCart.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    openCartDrawer();
  };

  return (
    <div className={`floating-cart-bar${visible ? " visible" : ""}${hideDesktopClass}`}>
      <div>
        <strong style={{ fontSize: "0.92rem", color: "var(--text-primary)" }}>
          {cartTotals.count} {cartTotals.count === 1 ? "item in Cart" : "items in Cart"}
        </strong>
        <span style={{ display: "block", fontSize: "0.78rem", color: "var(--brand-cyan)", fontWeight: 700 }}>
          Est. Total: {formatINR(cartTotals.subtotal)}
        </span>
      </div>

      <button type="button" className="btn btn-primary btn-sm" onClick={handleAction}>
        View Cart &amp; Checkout <ArrowRight size={15} />
      </button>
    </div>
  );
}
