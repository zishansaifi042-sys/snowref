import React, { useEffect, useState } from "react";
import { Camera, Check, X } from "lucide-react";
import { formatINR, useStore } from "../context/StoreContext";
import { CartStepper } from "./CartStepper";

export function UsedAcModal() {
  const { activeUsedAcModal, closeUsedAcModal } = useStore();

  const [activeImgIdx, setActiveImgIdx] = useState(0);

  useEffect(() => {
    setActiveImgIdx(0);
  }, [activeUsedAcModal?.id]);

  if (!activeUsedAcModal) return null;

  const unit = activeUsedAcModal;
  const slotTitles = unit.photoSlots || ["Front View", "Coil View", "Outdoor Unit", "Remote & Label"];
  const images = Array.isArray(unit.images) ? unit.images : [];
  const currentImg = images[activeImgIdx];

  const specEntries = [
    ["Capacity", unit.specs.capacity],
    ["AC Type", unit.specs.type],
    ["Energy Rating", unit.specs.starRating],
    ["Coil Material", unit.specs.coilMaterial],
    ["Refrigerant", unit.specs.refrigerant],
    ["Approx. Age", unit.specs.age],
    ["Condition", unit.specs.condition],
    ["Cooling Test", unit.specs.coolingTest]
  ];

  return (
    <div
      className="modal-backdrop open"
      aria-hidden="false"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeUsedAcModal();
      }}
    >
      <div className="modal-box" role="dialog" aria-modal="true" aria-label={unit.title}>
        <div className="modal-header">
          <div>
            <span className="section-kicker" style={{ marginBottom: "0.4rem" }}>
              {unit.specs.condition} • {unit.brand}
            </span>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.45rem", fontWeight: 800 }}>
              {unit.title}
            </h3>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={closeUsedAcModal}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-detail-grid">
          <div>
            <div className="gallery-main">
              {currentImg ? (
                <img src={currentImg} alt={slotTitles[activeImgIdx] || unit.title} />
              ) : (
                <div className="empty-slot-frame" style={{ margin: "0.85rem", height: "calc(100% - 1.7rem)" }}>
                  <div className="empty-slot-icon">
                    <Camera size={22} />
                  </div>
                  <div className="empty-slot-title">
                    {unit.title} — {slotTitles[activeImgIdx] || `Angle ${activeImgIdx + 1}`}
                  </div>
                  <div className="empty-slot-sub">
                    Contact us on WhatsApp or call for live unit photos
                  </div>
                </div>
              )}
            </div>

            {images.length > 1 && (
              <div className="gallery-thumbs">
                {images.map((thumbImg, i) => (
                  <button
                    key={thumbImg}
                    type="button"
                    className={`gallery-thumb-btn${activeImgIdx === i ? " active" : ""}`}
                    onClick={() => setActiveImgIdx(i)}
                  >
                    <img src={thumbImg} alt={slotTitles[i] || `Angle ${i + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>{unit.shortDesc}</p>

            <div className="specs-table">
              {specEntries.map(([label, val]) => (
                <div key={label} className="spec-cell">
                  <small>{label}</small>
                  <strong>{val}</strong>
                </div>
              ))}
            </div>

            <ul className="service-bullets">
              {unit.highlights.map((h, i) => (
                <li key={i}>
                  <Check size={15} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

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
              <div>
                <strong style={{ fontFamily: "var(--font-display)", fontSize: "1.45rem" }}>
                  {formatINR(unit.price)}
                </strong>{" "}
                <del style={{ color: "var(--text-faint)", fontSize: "0.88rem" }}>
                  {formatINR(unit.originalPrice)}
                </del>
                <span style={{ display: "block", fontSize: "0.74rem", color: "var(--brand-cyan)" }}>
                  {unit.specs.warranty}
                </span>
              </div>
              <CartStepper type="used-ac" id={unit.id} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
