import React from "react";
import { Check } from "lucide-react";
import { useStore } from "../context/StoreContext";

export function ToastStack() {
  const { toasts, dismissToast } = useStore();

  if (!toasts.length) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="toast success">
          <div style={{ color: "var(--brand-cyan)", marginTop: "2px" }}>
            <Check size={16} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <strong style={{ display: "block", fontSize: "0.88rem" }}>{t.title}</strong>
            {t.message && (
              <span style={{ display: "block", fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "2px" }}>
                {t.message}
              </span>
            )}
            {t.action && (
              <button
                type="button"
                onClick={() => {
                  t.action.onClick();
                  dismissToast(t.id);
                }}
                style={{
                  marginTop: "6px",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  color: "var(--brand-cyan)",
                  textDecoration: "underline"
                }}
              >
                {t.action.label}
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
