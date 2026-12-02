import React from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export function AboutPage() {
  const { brand } = useStore();

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="page-banner-box">
            <div style={{ maxWidth: "700px", position: "relative", zIndex: 2 }}>
              <span className="section-kicker">❄ About {brand.name}</span>
              <h1 className="section-title">{brand.tagline} — Engineering Comfort with Honesty</h1>
              <p className="section-subtitle">
                Born to eliminate guesswork and hidden HVAC costs, Snow Ref combines modern diagnostic
                tools, component-level PCB expertise, and friendly technicians who treat your home like
                their own.
              </p>
            </div>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", position: "relative", zIndex: 2 }}>
              <Link to="/services" className="btn btn-primary">
                Explore 8 Services
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Talk to Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center" }}>
            <div className="glass-card" style={{ padding: "1rem", overflow: "hidden" }}>
              <img
                src="/assets/images/hero-technician.jpg"
                alt="Snow Ref Lead HVAC Engineer inspecting condenser"
                style={{ borderRadius: "var(--radius-md)", aspectRatio: "16/10", objectFit: "cover", width: "100%" }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <span className="section-kicker" style={{ alignSelf: "flex-start" }}>
                Our Mission
              </span>
              <h2 className="section-title" style={{ fontSize: "clamp(1.6rem, 2.6vw, 2.15rem)" }}>
                Precision Cooling, Zero Unnecessary Replacements
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
                Most AC breakdowns happen during peak heatwaves or late at night—and too often
                customers are told to replace an entire compressor or inverter PCB when a simple
                sensor, relay, or leak braze would restore factory cooling.
              </p>
              <p style={{ color: "var(--text-muted)", fontSize: "0.93rem" }}>
                At <strong className="text-cyan">Snow Ref</strong>, every visit starts with digital
                pressure gauges, clamp meters, and transparent diagnostics. From routine Foam &amp;
                Power Jet maintenance and concealed copper piping to 24×7 night rescue, LPG kitchen
                pipelines, and refurbished second-hand ACs, we stand behind every job with clear
                warranties.
              </p>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "0.4rem" }}>
                <a href={`tel:${brand.phoneHref}`} className="btn btn-primary btn-sm">
                  {brand.phoneDisplay}
                </a>
                <Link to="/used-acs" className="btn btn-secondary btn-sm">
                  Browse Certified Used ACs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">How We Work</span>
              <h2 className="section-title">The Snow Ref 4-Point Standard</h2>
            </div>
          </div>

          <div className="grid-2">
            <div className="glass-card">
              <div className="feature-icon-box">01</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "0.45rem" }}>
                Digital Diagnostics First
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                We measure refrigerant pressure, superheat, grill temperature, and amp draw before
                quoting repairs or gas charging.
              </p>
            </div>
            <div className="glass-card">
              <div className="feature-icon-box">02</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "0.45rem" }}>
                Heavy-Gauge Copper &amp; Genuine Parts
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                Both our AC refrigerant lines and LPG gas pipelines use pure seamless copper tubing,
                brass valves, and nitrogen hold tests.
              </p>
            </div>
            <div className="glass-card">
              <div className="feature-icon-box">03</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "0.45rem" }}>
                Dedicated Inverter PCB Bench
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                Our electronics workshop troubleshoots Inverter &amp; Non-Inverter PCBs at component
                level and load-tests every repaired board.
              </p>
            </div>
            <div className="glass-card">
              <div className="feature-icon-box">04</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", marginBottom: "0.45rem" }}>
                Always-On Weekend &amp; Night Care
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                Submitted website queries are stored for weekend and late-night follow-up so you are
                never left waiting in the heat.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              <span className="section-kicker" style={{ alignSelf: "flex-start" }}>
                In-House Workshop
              </span>
              <h2 className="section-title" style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)" }}>
                Tested Rigorously Before It Reaches Your Wall
              </h2>
              <p style={{ color: "var(--text-muted)", fontSize: "0.93rem" }}>
                Every refurbished second-hand AC and repaired PCB board undergoes continuous
                load-bench testing at our workshop before installation at your home or office.
              </p>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <Link to="/services" className="btn btn-primary">
                  Book a Technician
                </Link>
                <Link to="/contact" className="btn btn-ghost">
                  Visit Our Workshop →
                </Link>
              </div>
            </div>
            <div className="glass-card" style={{ padding: "1rem" }}>
              <img
                src="/assets/images/service-pcb-repair.jpg"
                alt="Snow Ref Inverter PCB repair and diagnostics bench"
                style={{ borderRadius: "var(--radius-md)", aspectRatio: "16/10", objectFit: "cover", width: "100%" }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
