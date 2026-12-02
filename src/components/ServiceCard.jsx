import React from "react";
import { Check } from "lucide-react";
import { formatINR, useStore } from "../context/StoreContext";
import { CartStepper } from "./CartStepper";

export function ServiceCard({ service, compact = false }) {
  const { openServiceModal } = useStore();
  const bullets = compact ? service.included.slice(0, 2) : service.included;

  return (
    <article className="service-card">
      <div className="service-media">
        <img src={service.image} alt={service.title} loading="lazy" />
        <span className={`service-badge${service.category === "emergency" ? " urgent" : ""}`}>
          {service.badge}
        </span>
        <span className="service-rating-chip">
          ★ {service.rating} ({service.bookings})
        </span>
      </div>

      <div className="service-body">
        <h3 className="service-title">{service.title}</h3>
        <p className="service-desc">{service.shortDesc}</p>

        <ul className="service-bullets">
          {bullets.map((b, idx) => (
            <li key={idx}>
              <Check size={15} />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="service-meta-row">
          <span className="meta-chip">⏱ {service.duration}</span>
          <span className="meta-chip">🛡 {service.warranty}</span>
        </div>

        <div className="service-footer">
          <div className="price-block">
            <strong>{formatINR(service.price)}</strong>
            <span>{service.unitLabel}</span>
          </div>

          <div className="card-action-pair">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => openServiceModal(service.id)}
            >
              Details
            </button>
            <CartStepper type="service" id={service.id} />
          </div>
        </div>
      </div>
    </article>
  );
}
