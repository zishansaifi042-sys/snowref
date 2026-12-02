import React from "react";
import { X } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { CartCheckoutPanel } from "./CartCheckoutPanel";

export function CartDrawer() {
  const { isCartDrawerOpen, closeCartDrawer } = useStore();

  return (
    <div
      className={`cart-drawer-backdrop${isCartDrawerOpen ? " open" : ""}`}
      aria-hidden={!isCartDrawerOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCartDrawer();
      }}
    >
      <aside className="cart-drawer-panel" role="dialog" aria-label="Snow Ref Service Cart">
        <div className="cart-drawer-header">
          <div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.18rem", fontWeight: 700 }}>
              Your Snow Ref Cart
            </h3>
            <small style={{ color: "var(--text-muted)", fontSize: "0.78rem" }}>
              Manage services / ACs &amp; send your booking query
            </small>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={closeCartDrawer}
            aria-label="Close Cart"
          >
            <X size={18} />
          </button>
        </div>

        <div className="cart-drawer-body">
          <CartCheckoutPanel />
        </div>
      </aside>
    </div>
  );
}
