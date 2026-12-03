import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { SERVICE_AREAS } from "../data/catalog";
import { buildWhatsAppUrl, formatLeadWhatsAppMessage, useStore } from "../context/StoreContext";

const INITIAL_CONTACT = {
  name: "",
  mobile: "",
  email: "",
  pincode: "",
  address: "",
  subject: "AC Service / Maintenance",
  preferredSlot: "Call Back ASAP",
  notes: "",
  honeypot: ""
};

export function ContactPage() {
  const { brand, saveLead, showToast } = useStore();
  const [form, setForm] = useState(INITIAL_CONTACT);
  const [savedRecord, setSavedRecord] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const record = await saveLead({
        source: "Contact Us Page",
        status: form.preferredSlot.includes("Weekend") ? "Weekend Follow-up" : "New",
        name: form.name,
        mobile: form.mobile,
        email: form.email,
        address: form.address,
        pincode: form.pincode,
        serviceInterest: form.subject,
        preferredSlot: form.preferredSlot,
        notes: form.notes,
        honeypot: form.honeypot
      });
      setSavedRecord(record);
      setForm(INITIAL_CONTACT);
      showToast(
        record.syncedToSupabase ? "Inquiry Saved" : "Saved Locally",
        `Ticket ${record.ticketId} logged successfully.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="page-banner-box">
            <div style={{ maxWidth: "700px", position: "relative", zIndex: 2 }}>
              <span className="section-kicker">📞 Reach Snow Ref Anytime</span>
              <h1 className="section-title">Contact Us for Instant Dispatch or Weekend Follow-Up</h1>
              <p className="section-subtitle">
                Call our 24×7 helpline directly, message on WhatsApp, or submit your query below. Every
                inquiry is saved automatically so we can reach you right now or on the weekend.
              </p>
            </div>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", position: "relative", zIndex: 2 }}>
              <a href={`tel:${brand.phoneHref}`} className="btn btn-primary">
                {brand.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "start" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
              <div className="glass-card">
                <span className="section-kicker">Direct Helpline</span>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", marginBottom: "0.6rem" }}>
                  24×7 Service &amp; Emergency Support
                </h2>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginBottom: "0.9rem" }}>
                  Speak directly with a Snow Ref cooling coordinator for urgent late-night breakdowns,
                  AMC plans, LPG piping quotes, or refurbished AC stock checks.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                  <div>
                    <small style={{ color: "var(--text-muted)", display: "block" }}>Service Phone Number</small>
                    <a
                      href={`tel:${brand.phoneHref}`}
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.3rem",
                        fontWeight: 800,
                        color: "var(--brand-cyan)"
                      }}
                    >
                      {brand.phoneDisplay}
                    </a>
                  </div>
                  <div>
                    <small style={{ color: "var(--text-muted)", display: "block" }}>Email Support</small>
                    <a href={`mailto:${brand.email}`} style={{ fontWeight: 600 }}>
                      {brand.email}
                    </a>
                  </div>
                  <div>
                    <small style={{ color: "var(--text-muted)", display: "block" }}>Workshop Address</small>
                    <span style={{ fontSize: "0.92rem", color: "var(--text-secondary)" }}>
                      {brand.address}
                    </span>
                  </div>
                  <div>
                    <small style={{ color: "var(--text-muted)", display: "block" }}>Hours</small>
                    <span style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                      {brand.serviceHours}
                    </span>
                  </div>
                </div>
              </div>

              <div className="glass-card">
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", marginBottom: "0.75rem" }}>
                  Primary Service Zones
                </h3>
                <div className="area-chips">
                  {SERVICE_AREAS.map((area) => (
                    <span key={area} className="area-chip">
                      📍 {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="glass-card" style={{ borderColor: "var(--border-cyan)" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", marginBottom: "0.35rem" }}>
                Send Us a Message or Callback Query
              </h2>
              <p style={{ color: "var(--text-muted)", fontSize: "0.86rem", marginBottom: "1.15rem" }}>
                Your details are saved with a Ticket ID so our team can connect immediately or follow
                up over the weekend.
              </p>

              <form className="form-stack" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="company"
                  value={form.honeypot}
                  onChange={handleChange("honeypot")}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }}
                />
                <div className="form-row-2">
                  <div>
                    <label className="form-label" htmlFor="c-name">
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      className="form-control"
                      placeholder="Your Name"
                      maxLength={120}
                      value={form.name}
                      onChange={handleChange("name")}
                      required
                    />
                  </div>
                  <div>
                    <label className="form-label" htmlFor="c-mobile">
                      Mobile Number *
                    </label>
                    <input
                      id="c-mobile"
                      type="tel"
                      className="form-control"
                      placeholder="10-digit Mobile"
                      pattern="[0-9\+\s\-]{10,15}"
                      maxLength={20}
                      value={form.mobile}
                      onChange={handleChange("mobile")}
                      required
                    />
                  </div>
                </div>

                <div className="form-row-2">
                  <div>
                    <label className="form-label" htmlFor="c-email">
                      Email Address
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      className="form-control"
                      placeholder="you@example.com"
                      maxLength={160}
                      value={form.email}
                      onChange={handleChange("email")}
                    />
                  </div>
                  <div>
                    <label className="form-label" htmlFor="c-pincode">
                      PIN Code *
                    </label>
                    <input
                      id="c-pincode"
                      type="text"
                      className="form-control"
                      placeholder="e.g. 302018"
                      pattern="[0-9]{6}"
                      maxLength={6}
                      value={form.pincode}
                      onChange={handleChange("pincode")}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label" htmlFor="c-address">
                    Area / Complete Address
                  </label>
                  <input
                    id="c-address"
                    type="text"
                    className="form-control"
                    placeholder="Flat / House No., Locality, Landmark"
                    maxLength={350}
                    value={form.address}
                    onChange={handleChange("address")}
                  />
                </div>

                <div className="form-row-2">
                  <div>
                    <label className="form-label" htmlFor="c-subject">
                      Inquiry Type
                    </label>
                    <select
                      id="c-subject"
                      className="form-control"
                      value={form.subject}
                      onChange={handleChange("subject")}
                    >
                      <option value="AC Service / Maintenance">AC Service / Maintenance</option>
                      <option value="AC Installation / Shifting">AC Installation / Shifting</option>
                      <option value="AC Copper Piping Quote">AC Copper Piping Quote</option>
                      <option value="AC AMC Contract">AC AMC Contract</option>
                      <option value="AC Repair / Gas Refill">AC Repair / Gas Refill</option>
                      <option value="Inverter PCB Repair">Inverter PCB Repair</option>
                      <option value="24x7 Night Emergency">24×7 Night Emergency</option>
                      <option value="LPG Gas Piping">LPG Gas Piping</option>
                      <option value="Second-Hand Used AC Inquiry">Second-Hand Used AC Inquiry</option>
                    </select>
                  </div>
                  <div>
                    <label className="form-label" htmlFor="c-slot">
                      Preferred Callback Time
                    </label>
                    <select
                      id="c-slot"
                      className="form-control"
                      value={form.preferredSlot}
                      onChange={handleChange("preferredSlot")}
                    >
                      <option value="Call Back ASAP">Call Back ASAP</option>
                      <option value="Weekend Follow-up">Weekend Follow-up</option>
                      <option value="Morning (9 AM - 1 PM)">Morning (9 AM – 1 PM)</option>
                      <option value="Evening (5 PM - 9 PM)">Evening (5 PM – 9 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="form-label" htmlFor="c-notes">
                    Query Details *
                  </label>
                  <textarea
                    id="c-notes"
                    className="form-control"
                    placeholder="Tell us your AC model, issue, or number of units..."
                    maxLength={1500}
                    value={form.notes}
                    onChange={handleChange("notes")}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                  style={{ width: "100%", padding: "0.95rem 1.4rem" }}
                >
                  {isSubmitting ? "Submitting Inquiry..." : "Submit & Save Inquiry"}
                </button>

                {savedRecord && (
                  <div className="ticket-success-box">
                    <strong style={{ color: "#047857", display: "block" }}>
                      ✓ Message Received! Ticket #{savedRecord.ticketId}
                    </strong>
                    <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "0.3rem" }}>
                      Saved securely for our team to connect with you immediately or over the weekend.
                    </p>
                    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "0.65rem" }}>
                      <a
                        href={buildWhatsAppUrl(formatLeadWhatsAppMessage(savedRecord))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-whatsapp btn-sm"
                      >
                        <MessageCircle size={14} /> Chat on WhatsApp
                      </a>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
