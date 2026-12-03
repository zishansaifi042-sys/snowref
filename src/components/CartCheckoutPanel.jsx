import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Check, MessageCircle, Phone, Shield, ShoppingCart } from "lucide-react";
import {
  buildWhatsAppUrl,
  formatINR,
  formatLeadWhatsAppMessage,
  useStore
} from "../context/StoreContext";

const INITIAL_FORM = {
  name: "",
  mobile: "",
  address: "",
  pincode: "",
  preferredSlot: "Urgent / Today",
  notes: "",
  honeypot: ""
};

export function CartCheckoutPanel() {
  const {
    brand,
    cart,
    cartTotals,
    updateCartQty,
    clearCart,
    saveLead,
    showToast
  } = useStore();

  const [form, setForm] = useState(INITIAL_FORM);
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFieldChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const buildPayload = () => ({
    source: "Service & AC Cart",
    status: form.preferredSlot.includes("Weekend") ? "Weekend Follow-up" : "New",
    name: form.name,
    mobile: form.mobile,
    address: form.address,
    pincode: form.pincode,
    preferredSlot: form.preferredSlot,
    notes: form.notes,
    items: cart,
    estimatedTotal: cartTotals.subtotal,
    honeypot: form.honeypot
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!form.name.trim() || !form.mobile.trim() || !form.address.trim() || !form.pincode.trim()) {
      showToast("Missing Details", "Please fill Name, Mobile, Address, and 6-digit PIN Code.");
      return;
    }
    setIsSubmitting(true);
    try {
      const record = await saveLead(buildPayload());
      setSubmittedRecord(record);
      setForm(INITIAL_FORM);
      clearCart();
      showToast(
        record.syncedToSupabase ? "Booking Request Submitted" : "Saved Locally",
        `Ticket ${record.ticketId} saved for follow-up!`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppDirect = async () => {
    const payload = buildPayload();
    if (!payload.name.trim()) payload.name = "Customer";
    if (!payload.mobile.trim()) payload.mobile = "Via WhatsApp";
    const record = await saveLead(payload);
    window.open(buildWhatsAppUrl(formatLeadWhatsAppMessage(record)), "_blank", "noopener,noreferrer");
    showToast("Saved & Opening WhatsApp", `Ticket ${record.ticketId} logged in Inquiries.`);
  };

  return (
    <div>
      {!cart.length ? (
        <div className="cart-empty-state">
          <div style={{ color: "var(--brand-cyan)", marginBottom: "0.35rem", display: "flex", justifyContent: "center" }}>
            <ShoppingCart size={22} />
          </div>
          <strong style={{ fontSize: "0.96rem" }}>Your Cart is Empty</strong>
          <p>
            Tap <strong>+ Add</strong> on any AC Service or Used AC unit to build your request, or
            submit a quick callback below.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginTop: "0.85rem", flexWrap: "wrap" }}>
            <Link to="/services" className="btn btn-secondary btn-sm">
              Browse 8 Services
            </Link>
            <Link to="/used-acs" className="btn btn-ghost btn-sm">
              Browse Used ACs
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.55rem" }}>
            <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 600 }}>
              {cartTotals.count} item(s) selected
            </span>
            <button
              type="button"
              onClick={() => {
                clearCart();
                showToast("Cart Cleared", "You can add services or used ACs anytime.");
              }}
              style={{ fontSize: "0.76rem", color: "var(--text-muted)", textDecoration: "underline" }}
            >
              Clear Cart
            </button>
          </div>

          <div className="cart-item-list">
            {cart.map((item) => (
              <div key={item.key} className="cart-item-row">
                <div className="cart-item-info">
                  <div className="cart-item-title">{item.title}</div>
                  <div className="cart-item-sub">
                    {item.subtitle} • {formatINR(item.price)} each
                  </div>
                </div>
                <div className="cart-item-controls">
                  <div className="qty-stepper">
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.key, -1)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.key, 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <div className="cart-item-total">{formatINR(item.price * item.qty)}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary-box">
            <div className="cart-summary-line">
              <span>Selected Items</span>
              <strong>{cartTotals.count} unit(s)</strong>
            </div>
            <div className="cart-summary-line">
              <span>Inspection / Follow-up</span>
              <span style={{ color: "var(--accent-emerald)", fontWeight: 600 }}>Included</span>
            </div>
            <div className="cart-summary-line total">
              <span>Estimated Total</span>
              <span className="text-cyan">{formatINR(cartTotals.subtotal)}</span>
            </div>
          </div>
        </>
      )}

      <div className="cart-checkout-divider">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.75rem" }}>
          <h4 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700 }}>
            Customer Details &amp; Booking Query
          </h4>
        </div>

        <form className="form-stack" onSubmit={handleSubmit}>
          <input
            type="text"
            name="website"
            value={form.honeypot}
            onChange={handleFieldChange("honeypot")}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }}
          />
          <div className="form-row-2">
            <input
              type="text"
              className="form-control"
              placeholder="Full Name *"
              maxLength={120}
              value={form.name}
              onChange={handleFieldChange("name")}
              required
            />
            <input
              type="tel"
              className="form-control"
              placeholder="Mobile Number *"
              pattern="[0-9\+\s\-]{10,15}"
              maxLength={20}
              value={form.mobile}
              onChange={handleFieldChange("mobile")}
              required
            />
          </div>

          <input
            type="text"
            className="form-control"
            placeholder="House / Flat No., Street, Landmark *"
            maxLength={350}
            value={form.address}
            onChange={handleFieldChange("address")}
            required
          />

          <div className="form-row-2">
            <input
              type="text"
              className="form-control"
              placeholder="PIN Code *"
              pattern="[0-9]{6}"
              maxLength={6}
              value={form.pincode}
              onChange={handleFieldChange("pincode")}
              required
            />
            <select
              className="form-control"
              value={form.preferredSlot}
              onChange={handleFieldChange("preferredSlot")}
            >
              <option value="Urgent / Today">Visit: Today / Urgent</option>
              <option value="Morning (9 AM – 1 PM)">Morning (9 AM – 1 PM)</option>
              <option value="Afternoon (1 PM – 5 PM)">Afternoon (1 PM – 5 PM)</option>
              <option value="Evening (5 PM – 9 PM)">Evening (5 PM – 9 PM)</option>
              <option value="Night Emergency (9 PM – 6 AM)">Night Emergency (9 PM – 6 AM)</option>
              <option value="Weekend Callback">Weekend Follow-up</option>
            </select>
          </div>

          <textarea
            className="form-control"
            placeholder="AC brand, split/window details, or any issue query..."
            maxLength={1500}
            value={form.notes}
            onChange={handleFieldChange("notes")}
          />

          <div className="cart-checkout-actions">
            <button type="submit" className="btn btn-primary" disabled={isSubmitting} style={{ width: "100%" }}>
              <Check size={16} /> {isSubmitting ? "Saving Booking..." : "Submit Request & Save Inquiry"}
            </button>
            <div className="cart-direct-row">
              <button type="button" className="btn btn-whatsapp btn-sm" onClick={handleWhatsAppDirect}>
                <MessageCircle size={15} /> WhatsApp Order
              </button>
              <a href={`tel:${brand.phoneHref}`} className="btn btn-secondary btn-sm">
                <Phone size={15} /> Call Directly
              </a>
            </div>
          </div>

          <div className="form-saved-note">
            <Shield size={14} />
            <span>Saved instantly for immediate &amp; weekend callback follow-up</span>
          </div>

          {submittedRecord && (
            <div className="ticket-success-box">
              <strong style={{ color: "#047857", display: "block", fontSize: "0.95rem" }}>
                ✓ Booking Saved! Ticket #{submittedRecord.ticketId}
              </strong>
              <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", marginTop: "0.35rem" }}>
                Thank you, {submittedRecord.name}. Your query &amp; {submittedRecord.items.length} item(s)
                are saved for immediate and weekend follow-up.
              </p>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "0.65rem" }}>
                <a
                  href={buildWhatsAppUrl(formatLeadWhatsAppMessage(submittedRecord))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-sm"
                >
                  <MessageCircle size={14} /> Send on WhatsApp
                </a>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
