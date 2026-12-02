import React, { useRef } from "react";
import { Camera } from "lucide-react";
import { formatINR, useStore } from "../context/StoreContext";
import { CartStepper } from "./CartStepper";

export function UsedAcCard({ unit }) {
  const { ownerMode, openUsedAcModal, uploadUsedAcPhotos } = useStore();
  const fileInputRef = useRef(null);
  const hasPhotos = Array.isArray(unit.images) && unit.images.length > 0;

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <article className="used-card">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => {
          uploadUsedAcPhotos(unit.id, e.target.files);
          e.target.value = "";
        }}
      />

      {hasPhotos ? (
        <div className="used-photo-slot">
          <img className="used-real-photo" src={unit.images[0]} alt={unit.title} />
          <span className="slot-number-badge">{unit.specs.condition}</span>
          <span className="photo-count-badge">
            {unit.images.length} {unit.images.length === 1 ? "Photo" : "Photos"}
          </span>
        </div>
      ) : (
        <div className="used-photo-slot empty-slot">
          <span className="slot-number-badge">{unit.specs.condition}</span>
          <span className="photo-count-badge">No Photos</span>
          <div className="empty-slot-frame">
            <div className="empty-slot-icon">
              <Camera size={21} />
            </div>
            <div className="empty-slot-title">Add Second-Hand AC Photo</div>
            <div className="empty-slot-sub">
              Upload photos in Owner Mode or add to public/assets/used-ac/
            </div>
            {ownerMode && (
              <button type="button" className="owner-upload-btn" onClick={triggerUpload}>
                + Upload Photos
              </button>
            )}
          </div>
        </div>
      )}

      <div className="used-body">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
          <span className="used-brand">{unit.brand}</span>
          {ownerMode && hasPhotos && (
            <button type="button" className="owner-upload-btn" onClick={triggerUpload}>
              Edit Photos
            </button>
          )}
        </div>

        <h3 className="service-title">{unit.title}</h3>
        <p className="service-desc">{unit.shortDesc}</p>

        <div className="used-specs-mini">
          <div className="used-spec-pill">❄ {unit.specs.capacity}</div>
          <div className="used-spec-pill">★ {unit.specs.starRating}</div>
          <div className="used-spec-pill">⚡ {unit.specs.coilMaterial}</div>
          <div className="used-spec-pill">🛡 {unit.specs.warranty}</div>
        </div>

        <div className="used-price-row">
          <strong>{formatINR(unit.price)}</strong>
          <del>{formatINR(unit.originalPrice)}</del>
          <span style={{ fontSize: "0.74rem", color: "var(--accent-emerald)", fontWeight: 700, marginLeft: "auto" }}>
            Tested OK
          </span>
        </div>

        <div className="used-actions-row">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => openUsedAcModal(unit.id)}
          >
            More Details &amp; Photos
          </button>
          <CartStepper type="used-ac" id={unit.id} />
        </div>
      </div>
    </article>
  );
}
