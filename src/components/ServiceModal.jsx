import React from "react";
import { Check, X } from "lucide-react";
import { formatINR, useStore } from "../context/StoreContext";
import { CartStepper } from "./CartStepper";

export function ServiceModal() {
  const { activeServiceModal, closeServiceModal } = useStore();
  if (!activeServiceModal) return null;

  const svc = activeServiceModal;

  return (
    <div
      className="modal-backdrop open"
      aria-hidden="false"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeServiceModal();
      }}
    >
      <div className="modal-box" role="dialog" aria-modal="true" aria-label={svc.title}>
        <div className="modal-header">
          <div>
            <span className="section-kicker" style={{ marginBottom: "0.4rem" }}>
              {svc.badge}
            </span>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 800 }}>
              {svc.title}
            </h3>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={closeServiceModal}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-detail-grid">
          <div>
            <div className="gallery-main">
              <img src={svc.image} alt={svc.title} />
            </div>
            <div className="specs-table" style={{ marginTop: "0.9rem" }}>
              <div className="spec-cell">
                <small>Standard Rate</small>
                <strong>
                  {formatINR(svc.price)} ({svc.unitLabel})
                </strong>
              </div>
              <div className="spec-cell">
                <small>Service Duration</small>
                <strong>{svc.duration}</strong>
              </div>
              <div className="spec-cell">
                <small>Warranty</small>
                <strong>{svc.warranty}</strong>
              </div>
              <div className="spec-cell">
                <small>Customer Rating</small>
                <strong>
                  ★ {svc.rating} ({svc.bookings})
                </strong>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.94rem" }}>{svc.fullDesc}</p>

            <div>
              <h4
                style={{
                  fontSize: "0.86rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: "var(--brand-cyan)",
                  marginBottom: "0.5rem"
                }}
              >
                What Is Included
              </h4>
              <ul className="service-bullets">
                {svc.included.map((item, idx) => (
                  <li key={idx}>
                    <Check size={15} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4
                style={{
                  fontSize: "0.86rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: "var(--brand-cyan)",
                  marginBottom: "0.5rem"
                }}
              >
                3-Step Execution
              </h4>
              <ol
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.4rem",
                  paddingLeft: "1.15rem",
                  fontSize: "0.86rem",
                  color: "var(--text-secondary)"
                }}
              >
                {svc.process.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </div>

            <div
              style={{
                marginTop: "auto",
                paddingTop: "0.85rem",
                borderTop: "1px solid var(--border-subtle)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem"
              }}
            >
              <div className="price-block">
                <strong>{formatINR(svc.price)}</strong>
                <span>{svc.unitLabel}</span>
              </div>
              <CartStepper type="service" id={svc.id} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
