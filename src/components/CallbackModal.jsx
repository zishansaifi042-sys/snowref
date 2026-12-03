import React, { useState } from "react";
import { Mail, MapPin, MessageCircle, Phone, User, X } from "lucide-react";
import { buildWhatsAppUrl, formatLeadWhatsAppMessage, useStore } from "../context/StoreContext";

const INITIAL_CALLBACK = {
  name: "",
  mobile: "",
  email: "",
  pincode: "",
  serviceInterest: "AC Service / Maintenance",
  preferredSlot: "Call Back ASAP",
  notes: "",
  honeypot: ""
};

export function CallbackModal() {
  const {
    brand,
    isCallbackModalOpen,
    closeCallbackModal,
    saveLead,
    showToast
  } = useStore();

  const [form, setForm] = useState(INITIAL_CALLBACK);
  const [savedTicket, setSavedTicket] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isCallbackModalOpen) return null;

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const record = await saveLead({
        source: "Book Callback Button",
        status: form.preferredSlot.includes("Weekend") ? "Weekend Follow-up" : "New",
        name: form.name,
        mobile: form.mobile,
        email: form.email,
        pincode: form.pincode,
        serviceInterest: form.serviceInterest,
        preferredSlot: form.preferredSlot,
        notes: form.notes,
        honeypot: form.honeypot
      });
      setSavedTicket(record);
      setForm(INITIAL_CALLBACK);
      showToast(
        record.syncedToSupabase ? "Callback Booked!" : "Saved Locally",
        `Ticket ${record.ticketId} saved. We will call you shortly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setSavedTicket(null);
    closeCallbackModal();
  };

  return (
    <div
      className="modal-backdrop open"
      aria-hidden="false"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        className="modal-box"
        style={{ maxWidth: "560px" }}
        role="dialog"
        aria-modal="true"
        aria-label="Book a Callback"
      >
        <div className="modal-header">
          <div>
            <span className="section-kicker" style={{ marginBottom: "0.35rem" }}>
              24×7 AC &amp; HVAC Support • {brand.phoneDisplay}
            </span>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.45rem", fontWeight: 800 }}>
              Book a Quick Callback
            </h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.86rem", marginTop: "0.2rem" }}>
              Share your query here.
            </p>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={handleClose}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <form className="form-stack" onSubmit={handleSubmit}>
          <input
            type="text"
            name="website"
            value={form.honeypot}
            onChange={handleChange("honeypot")}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }}
          />
          <div className="input-wrap">
            <input
              type="text"
              className="form-control"
              placeholder="Your Full Name *"
              maxLength={120}
              value={form.name}
              onChange={handleChange("name")}
              required
              autoFocus
            />
            <User size={16} className="input-icon" />
          </div>

          <div className="input-wrap">
            <input
              type="tel"
              className="form-control"
              placeholder="Mobile Number *"
              pattern="[0-9\+\s\-]{10,15}"
              maxLength={20}
              value={form.mobile}
              onChange={handleChange("mobile")}
              required
            />
            <Phone size={16} className="input-icon" />
          </div>

          <div className="form-row-2">
            <div className="input-wrap">
              <input
                type="email"
                className="form-control"
                placeholder="Email (Optional)"
                maxLength={160}
                value={form.email}
                onChange={handleChange("email")}
              />
              <Mail size={16} className="input-icon" />
            </div>
            <div className="input-wrap">
              <input
                type="text"
                className="form-control"
                placeholder="PIN Code *"
                pattern="[0-9]{6}"
                maxLength={6}
                value={form.pincode}
                onChange={handleChange("pincode")}
                required
              />
              <MapPin size={16} className="input-icon" />
            </div>
          </div>

          <div className="form-row-2">
            <select
              className="form-control"
              value={form.serviceInterest}
              onChange={handleChange("serviceInterest")}
            >
              <option value="AC Service / Maintenance">AC Service &amp; Jet Clean</option>
              <option value="AC Installation">AC Installation</option>
              <option value="AC Copper Piping">AC Copper Piping</option>
              <option value="AC AMC Plan">AC AMC Plan</option>
              <option value="AC Repair & Gas Refill">AC Repair &amp; Gas Refill</option>
              <option value="AC PCB Repair">AC PCB Repair</option>
              <option value="24x7 Night Emergency">24×7 Night Emergency</option>
              <option value="LPG Gas Piping">LPG Gas Piping</option>
              <option value="Buy Used / Second-Hand AC">Used AC Inquiry</option>
            </select>
            <select
              className="form-control"
              value={form.preferredSlot}
              onChange={handleChange("preferredSlot")}
            >
              <option value="Call Back ASAP">Call Back ASAP</option>
              <option value="Weekend Follow-up">Weekend Callback</option>
              <option value="Morning (9 AM - 1 PM)">Morning Slot</option>
              <option value="Evening (5 PM - 9 PM)">Evening Slot</option>
              <option value="Night Emergency">Night Emergency</option>
            </select>
          </div>

          <textarea
            className="form-control"
            placeholder="Write your AC issue, model, or service query..."
            maxLength={1500}
            value={form.notes}
            onChange={handleChange("notes")}
          />

          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
            style={{ width: "100%", padding: "0.95rem 1.4rem" }}
          >
            {isSubmitting ? "Saving Callback..." : "Confirm Callback Request"}
          </button>
        </form>

        {savedTicket && (
          <div className="ticket-success-box" style={{ marginTop: "1rem" }}>
            <strong style={{ color: "#047857", fontSize: "0.92rem", display: "block" }}>
              ✓ Callback Request Saved — #{savedTicket.ticketId}
            </strong>
            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>
              Our team will reach out to {savedTicket.mobile} shortly.
            </p>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "0.55rem" }}>
              <a
                href={buildWhatsAppUrl(formatLeadWhatsAppMessage(savedTicket))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
              >
                <MessageCircle size={14} /> Send on WhatsApp
              </a>
              <a href={`tel:${brand.phoneHref}`} className="btn btn-secondary btn-sm">
                <Phone size={14} /> Call Now
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
