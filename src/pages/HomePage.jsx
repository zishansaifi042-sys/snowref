import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, MessageCircle, Phone, User } from "lucide-react";
import { FAQS, TESTIMONIALS } from "../data/catalog";
import { buildWhatsAppUrl, formatLeadWhatsAppMessage, useStore } from "../context/StoreContext";
import { ServiceCard } from "../components/ServiceCard";

const INITIAL_HERO_FORM = {
  name: "",
  mobile: "",
  email: "",
  pincode: "",
  serviceInterest: "AC Service / Maintenance",
  preferredSlot: "Call Back ASAP",
  notes: "",
  honeypot: ""
};

export function HomePage() {
  const { brand, services, saveLead, showToast } = useStore();
  const [heroForm, setHeroForm] = useState(INITIAL_HERO_FORM);
  const [savedTicket, setSavedTicket] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field) => (e) => {
    setHeroForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const record = await saveLead({
        source: "Home Callback Form",
        status: heroForm.preferredSlot.includes("Weekend") ? "Weekend Follow-up" : "New",
        name: heroForm.name,
        mobile: heroForm.mobile,
        email: heroForm.email,
        pincode: heroForm.pincode,
        serviceInterest: heroForm.serviceInterest,
        preferredSlot: heroForm.preferredSlot,
        notes: heroForm.notes,
        honeypot: heroForm.honeypot
      });
      setSavedTicket(record);
      setHeroForm(INITIAL_HERO_FORM);
      showToast(
        record.syncedToSupabase ? "Query Saved!" : "Saved Locally",
        `Ticket ${record.ticketId} stored for instant & weekend callback.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-frame">
            {/* Animated Refrigerant Piping Curve Connecting Left & Right Sides */}
            <svg
              className="hero-piping-curve"
              viewBox="0 0 1200 220"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M-20 155 C 160 155, 290 190, 420 110 C 500 55, 455 15, 415 35 C 375 55, 425 145, 585 165 C 745 185, 895 95, 1220 35"
                stroke="rgba(24, 149, 212, 0.22)"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                className="hero-piping-path-flow"
                d="M-20 155 C 160 155, 290 190, 420 110 C 500 55, 455 15, 415 35 C 375 55, 425 145, 585 165 C 745 185, 895 95, 1220 35"
                stroke="rgba(24, 149, 212, 0.65)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <g transform="translate(425, 36)">
                <circle r="19" fill="#FFFFFF" stroke="#1895D4" strokeWidth="2" />
                <path d="M-7 0 H7 M0 -7 V7 M-5 -5 L5 5 M5 -5 L-5 5" stroke="#1895D4" strokeWidth="1.9" strokeLinecap="round" />
              </g>
              <g transform="translate(650, 162)">
                <circle r="19" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
                <path d="M1 -8 L-5 1 H1 L-1 8 L5 -1 H-1 Z" fill="#1895D4" />
              </g>
            </svg>

            <div className="hero-grid">
              {/* Left Column */}
              <div className="hero-left">
                <div className="hero-trust-row">
                  <div className="rating-pill">
                    <span className="rating-stars">★★★★★</span>
                    <span>
                      {brand.ratingText} ({brand.reviewCount})
                    </span>
                  </div>
                  <div className="rating-pill">
                    <span>Serving Since {brand.establishedYear || "1995"}</span>
                  </div>
                  <div className="emergency-pill">
                    <span className="pulse-dot" />
                    <span>24×7 Emergency Active</span>
                  </div>
                </div>

                <div>
                  <h1 className="hero-title">
                    Innovative &amp; Reliable <em>HVAC</em> Solutions.
                  </h1>
                  <p className="hero-lead" style={{ marginTop: "0.8rem" }}>
                    <strong className="text-cyan">
                      {brand.name} — {brand.tagline}
                    </strong>{" "}
                    Serving Jaipur since {brand.establishedYear || "1995"}. Fast Foam-Jet AC
                    servicing, concealed copper piping, inverter PCB lab repair, 24×7 night emergency
                    support, LPG gas lines &amp; certified used ACs.
                  </p>
                </div>

                {/* Dedicated Service Contact Number Strip */}
                <div className="hero-contact-strip">
                  <div className="hero-contact-info">
                    <small>Direct AC Service &amp; Emergency Helpline</small>
                    <a href={`tel:${brand.phoneHref}`} className="hero-contact-number">
                      {brand.phoneDisplay}
                    </a>
                  </div>
                  <div className="hero-cta-row">
                    <Link to="/services" className="btn btn-primary btn-sm">
                      Explore 8 Services
                    </Link>
                    <Link to="/used-acs" className="btn btn-secondary btn-sm">
                      Used ACs
                    </Link>
                  </div>
                </div>

                {/* Technician Photo Card */}
                <div className="hero-tech-card">
                  <img
                    src="/assets/images/hero-technician.jpg"
                    alt="Snow Ref certified HVAC technician servicing an outdoor AC unit"
                  />
                  <div className="hero-tech-overlay">
                    <div>
                      <strong style={{ fontSize: "0.95rem", display: "block" }}>
                        Certified Cooling Engineers
                      </strong>
                      <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                        Split, Window, Inverter &amp; Commercial Units
                      </span>
                    </div>
                    <span className="hero-tech-badge">❄ Same-Day Dispatch</span>
                  </div>
                </div>
              </div>

              {/* Right Column: AC Condenser Background + Overlaid Frosted Query Form */}
              <div className="hero-right" id="home-callback">
                <img
                  className="hero-right-bg"
                  src="/assets/images/hero-condenser-bg.jpg"
                  alt="Modern dark HVAC outdoor AC condenser units mounted cleanly"
                />

                <div className="hero-form-card">
                  <div className="hero-form-header">
                    <h2>Let Us Help You Today.</h2>
                    <p>Share your query here.</p>
                  </div>

                  <form className="form-stack" onSubmit={handleSubmit}>
                    <input
                      type="text"
                      name="website"
                      value={heroForm.honeypot}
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
                        value={heroForm.name}
                        onChange={handleChange("name")}
                        required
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
                        value={heroForm.mobile}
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
                          value={heroForm.email}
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
                          value={heroForm.pincode}
                          onChange={handleChange("pincode")}
                          required
                        />
                        <MapPin size={16} className="input-icon" />
                      </div>
                    </div>

                    <div className="form-row-2">
                      <select
                        className="form-control"
                        value={heroForm.serviceInterest}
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
                        value={heroForm.preferredSlot}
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
                      value={heroForm.notes}
                      onChange={handleChange("notes")}
                    />

                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={isSubmitting}
                      style={{ width: "100%", padding: "0.95rem 1.4rem" }}
                    >
                      {isSubmitting ? "Saving Query..." : "Get Free Estimate & Callback"}
                    </button>
                  </form>

                  <div className="form-saved-note">
                    <span>✓ Data saved securely for immediate &amp; weekend follow-up</span>
                  </div>

                  {savedTicket && (
                    <div className="ticket-success-box">
                      <strong style={{ color: "#047857", fontSize: "0.92rem", display: "block" }}>
                        ✓ Callback Request Saved — #{savedTicket.ticketId}
                      </strong>
                      <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>
                        Saved for immediate &amp; weekend follow-up. Our team will reach out to{" "}
                        {savedTicket.mobile}.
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
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Quick Services Strip */}
            <div className="hero-bottom-strip" aria-label="Core Services Quick Links">
              <Link to="/services" className="strip-item">❄ AC Service</Link>
              <Link to="/services" className="strip-item">⚙ Installation</Link>
              <Link to="/services" className="strip-item">🔧 AC Piping</Link>
              <Link to="/services" className="strip-item">🛡 AC AMC</Link>
              <Link to="/services" className="strip-item">💨 AC Repair</Link>
              <Link to="/services" className="strip-item">⚡ PCB Lab</Link>
              <Link to="/services" className="strip-item">🌙 Night Emergency</Link>
              <Link to="/services" className="strip-item">🔥 LPG Piping</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Stats */}
      <section className="section-sm">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">5,400+</div>
              <div className="stat-label">ACs Serviced &amp; Repaired</div>
              <div className="stat-sub">Split, Window, Inverter &amp; VRV units</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">45 Min</div>
              <div className="stat-label">Emergency Response</div>
              <div className="stat-sub">Rapid night &amp; weekend dispatch vans</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">90 Days</div>
              <div className="stat-label">Service &amp; PCB Warranty</div>
              <div className="stat-sub">Genuine parts &amp; leak-tested guarantee</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">Since {brand.establishedYear || "1995"}</div>
              <div className="stat-label">30+ Years in Business</div>
              <div className="stat-sub">Trusted HVAC &amp; refrigeration specialists in Jaipur</div>
            </div>
          </div>
        </div>
      </section>

      {/* 8 Services Showcase */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">❄ Our 8 Core Services</span>
              <h2 className="section-title">Book AC, Piping &amp; Emergency Services</h2>
              <p className="section-subtitle">
                Tap <strong>+ Add</strong> on any service to add it straight to your Cart, adjust
                quantities (+1 / +2), and submit your address &amp; PIN code or contact us directly.
              </p>
            </div>
            <Link to="/services" className="btn btn-secondary">
              Open Full Services &amp; Cart →
            </Link>
          </div>

          <div className="services-grid-home">
            {services.map((svc) => (
              <ServiceCard key={svc.id} service={svc} compact />
            ))}
          </div>
        </div>
      </section>

      {/* Used ACs Teaser */}
      <section className="section-sm">
        <div className="container">
          <div className="page-banner-box">
            <div style={{ maxWidth: "660px", position: "relative", zIndex: 2 }}>
              <span className="section-kicker">🛒 Refurbished Cooling Inventory</span>
              <h2 className="section-title" style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)" }}>
                Explore Certified Second-Hand ACs
              </h2>
              <p className="section-subtitle" style={{ marginTop: "0.5rem" }}>
                Every used Split &amp; Window AC features dedicated photo galleries in{" "}
                <strong>More Details</strong>, full tonnage &amp; copper-coil specs, workshop cooling
                verification, and instant <strong>Add to Cart</strong> checkout.
              </p>
            </div>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", position: "relative", zIndex: 2 }}>
              <Link to="/used-acs" className="btn btn-primary">
                View Used ACs →
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Ask About Availability
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Snow Ref */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">Why Snow Ref</span>
              <h2 className="section-title">Built Around Trust, Speed &amp; Honest Pricing</h2>
            </div>
            <Link to="/about" className="btn btn-ghost">
              Read Our Story →
            </Link>
          </div>

          <div className="grid-3">
            <div className="glass-card">
              <div className="feature-icon-box">❄</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "0.45rem" }}>
                Mess-Free Foam &amp; Jet Tech
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                Waterproof AC jackets, pressure-controlled jet pumps, and nitrogen coil testing keep
                your walls spotless and cooling razor sharp.
              </p>
            </div>
            <div className="glass-card">
              <div className="feature-icon-box">⚡</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "0.45rem" }}>
                In-House Inverter PCB Lab
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                We repair burnt IPMs, SMPS circuits, and sensor faults at component level instead of
                forcing costly full PCB replacements.
              </p>
            </div>
            <div className="glass-card">
              <div className="feature-icon-box">🌙</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "0.45rem" }}>
                Late-Night &amp; Weekend Rescue
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                Cooling failed at midnight or on a Sunday? Every web query is saved for immediate
                dispatch and weekend follow-up.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-sm">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">★ Customer Stories</span>
              <h2 className="section-title">Trusted by Homes, Shops &amp; Offices</h2>
            </div>
          </div>
          <div className="grid-3">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="glass-card">
                <div style={{ color: "var(--accent-amber)", letterSpacing: "2px", marginBottom: "0.65rem" }}>
                  ★★★★★
                </div>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.93rem" }}>“{t.quote}”</p>
                <div
                  style={{
                    marginTop: "1rem",
                    paddingTop: "0.85rem",
                    borderTop: "1px solid var(--border-subtle)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}
                >
                  <div>
                    <strong style={{ fontSize: "0.92rem" }}>{t.name}</strong>
                    <span style={{ display: "block", fontSize: "0.78rem", color: "var(--text-muted)" }}>
                      {t.area}
                    </span>
                  </div>
                  <span className="meta-chip">{t.service}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "start" }}>
            <div>
              <span className="section-kicker">Quick Answers</span>
              <h2 className="section-title">Frequently Asked Questions</h2>
              <p className="section-subtitle">
                Everything you need to know about booking services, adding items to your cart,
                weekend callback saving, and second-hand AC warranties.
              </p>
              <div style={{ marginTop: "1.4rem", display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <Link to="/contact" className="btn btn-primary">
                  Contact Us Directly
                </Link>
                <a href={`tel:${brand.phoneHref}`} className="btn btn-secondary">
                  {brand.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="faq-list">
              {FAQS.map((f, i) => (
                <details key={f.q} className="faq-item" open={i === 0}>
                  <summary>
                    <span>{f.q}</span>
                    <span style={{ color: "var(--brand-cyan)" }}>+</span>
                  </summary>
                  <div className="faq-answer">{f.a}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
