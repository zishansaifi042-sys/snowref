import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { BUSINESS_CONFIG } from "../config/businessConfig";
import { SERVICES_CATALOG, USED_ACS_CATALOG } from "../data/catalog";
import { supabase } from "../lib/supabaseClient";

const StoreContext = createContext(null);

const { brand: BRAND, storageKeys: KEYS, webhook: WEBHOOK } = BUSINESS_CONFIG;

function sanitizeText(value, maxLen, allowNewlines = false) {
  const cleaned = String(value ?? "")
    .replace(allowNewlines ? /[\u0000-\u0009\u000B-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, "")
    .trim();
  return cleaned.slice(0, maxLen);
}

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function formatINR(amount) {
  const num = Number(amount) || 0;
  try {
    return "₹" + num.toLocaleString("en-IN");
  } catch {
    return `₹${num}`;
  }
}

export function buildWhatsAppUrl(text) {
  const num = (BRAND.whatsappNumber || "919828086693").replace(/\D/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}

export function formatLeadWhatsAppMessage(record) {
  const lines = [
    `Hello ${BRAND.name} (${BRAND.tagline}),`,
    `Ticket ID: *${record.ticketId}*`,
    `Source: ${record.source}`,
    `Name: ${record.name}`,
    `Mobile: ${record.mobile}`
  ];
  if (record.address) lines.push(`Address: ${record.address}`);
  if (record.pincode) lines.push(`PIN Code: ${record.pincode}`);
  if (record.serviceInterest) lines.push(`Service: ${record.serviceInterest}`);
  if (record.preferredSlot) lines.push(`Preferred Time: ${record.preferredSlot}`);
  if (record.items?.length) {
    lines.push("", "*Selected Cart Items:*");
    record.items.forEach((it, idx) => {
      lines.push(`${idx + 1}. ${it.title} × ${it.qty} = ${formatINR(it.price * it.qty)}`);
    });
    lines.push(`*Estimated Total: ${formatINR(record.estimatedTotal)}*`);
  }
  if (record.notes) lines.push(`Notes: ${record.notes}`);
  return lines.join("\n");
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage(KEYS.cart, []));
  const [leads, setLeads] = useState(() => readStorage(KEYS.leads, []));

  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isCallbackModalOpen, setIsCallbackModalOpen] = useState(false);
  const [activeServiceId, setActiveServiceId] = useState(null);
  const [activeUsedAcId, setActiveUsedAcId] = useState(null);
  const [badgeBumpTick, setBadgeBumpTick] = useState(0);
  const [toasts, setToasts] = useState([]);
  const lastSubmitAtRef = useRef(0);

  useEffect(() => writeStorage(KEYS.cart, cart), [cart]);
  useEffect(() => writeStorage(KEYS.leads, leads), [leads]);

  const usedACs = USED_ACS_CATALOG;

  const activeServiceModal = useMemo(
    () => SERVICES_CATALOG.find((s) => s.id === activeServiceId) || null,
    [activeServiceId]
  );

  const activeUsedAcModal = useMemo(
    () => usedACs.find((u) => u.id === activeUsedAcId) || null,
    [usedACs, activeUsedAcId]
  );

  const showToast = useCallback((title, message = "", action = null) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, title, message, action }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const findCatalogItem = useCallback(
    (type, id) => {
      if (type === "service") return SERVICES_CATALOG.find((s) => s.id === id) || null;
      if (type === "used-ac") return usedACs.find((u) => u.id === id) || null;
      return null;
    },
    [usedACs]
  );

  const getItemQty = useCallback(
    (type, id) => {
      const key = `${type}:${id}`;
      return cart.find((item) => item.key === key)?.qty || 0;
    },
    [cart]
  );

  const addToCart = useCallback(
    (type, id) => {
      const catalogItem = findCatalogItem(type, id);
      if (!catalogItem) return;

      const key = `${type}:${id}`;
      const existing = cart.find((c) => c.key === key);
      const isFirstAdd = !existing;
      const nextQty = existing ? existing.qty + 1 : 1;

      setCart((prev) => {
        const found = prev.find((c) => c.key === key);
        if (found) {
          return prev.map((c) => (c.key === key ? { ...c, qty: c.qty + 1 } : c));
        }
        return [
          ...prev,
          {
            key,
            type,
            id,
            title: catalogItem.title,
            subtitle:
              type === "service"
                ? catalogItem.unitLabel || "Service"
                : `${catalogItem.specs?.condition || "Certified"} • ${catalogItem.brand}`,
            price: Number(catalogItem.price) || 0,
            image: type === "service" ? catalogItem.image : catalogItem.images?.[0] || "",
            qty: 1
          }
        ];
      });

      setBadgeBumpTick((n) => n + 1);
      showToast(
        isFirstAdd ? "Added to Snow Ref Cart" : "Updated Quantity",
        `${catalogItem.title} (${nextQty}×)`,
        {
          label: "Open Cart & Book →",
          onClick: () => setIsCartDrawerOpen(true)
        }
      );
    },
    [cart, findCatalogItem, showToast]
  );

  const updateCartQty = useCallback((key, delta) => {
    setCart((prev) =>
      prev
        .map((c) => (c.key === key ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
    setBadgeBumpTick((n) => n + 1);
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartTotals = useMemo(() => {
    return cart.reduce(
      (acc, item) => ({
        count: acc.count + item.qty,
        subtotal: acc.subtotal + (Number(item.price) || 0) * item.qty
      }),
      { count: 0, subtotal: 0 }
    );
  }, [cart]);

  const saveLead = useCallback(async (payload) => {
    const suffix = Math.random().toString(36).slice(2, 5).toUpperCase();
    const ticketId = `SR-${String(Date.now()).slice(-6)}-${suffix}`;

    const safeStatus = payload.status === "Weekend Follow-up" ? "Weekend Follow-up" : "New";
    const safeItems = Array.isArray(payload.items)
      ? payload.items.slice(0, 50).map((it) => ({
          id: sanitizeText(it?.id, 60),
          type: sanitizeText(it?.type, 20),
          title: sanitizeText(it?.title, 160),
          price: Math.max(0, Number(it?.price) || 0),
          qty: Math.max(1, Math.min(999, Math.round(Number(it?.qty) || 1)))
        }))
      : [];

    const record = {
      ticketId,
      createdAt: new Date().toISOString(),
      source: sanitizeText(payload.source || "Website", 80) || "Website",
      status: safeStatus,
      name: sanitizeText(payload.name, 120),
      mobile: sanitizeText(payload.mobile, 25),
      email: sanitizeText(payload.email, 160),
      address: sanitizeText(payload.address, 400),
      pincode: sanitizeText(payload.pincode, 12),
      serviceInterest: sanitizeText(payload.serviceInterest, 160),
      preferredSlot: sanitizeText(payload.preferredSlot, 80),
      notes: sanitizeText(payload.notes, 2000, true),
      items: safeItems,
      estimatedTotal: Math.max(0, Math.min(10000000, Number(payload.estimatedTotal) || 0)),
      syncedToSupabase: false
    };

    // Silently ignore obvious honeypot bot submissions
    if (payload.honeypot) {
      return record;
    }

    const now = Date.now();
    const isRapidDuplicate = now - lastSubmitAtRef.current < 2500;
    lastSubmitAtRef.current = now;

    if (supabase && !isRapidDuplicate && record.name.length > 0 && record.mobile.length >= 6) {
      try {
        const { error } = await supabase.from("inquiries").insert([
          {
            ticket_id: record.ticketId,
            created_at: record.createdAt,
            source: record.source,
            status: record.status,
            name: record.name,
            mobile: record.mobile,
            email: record.email,
            address: record.address,
            pincode: record.pincode,
            service_interest: record.serviceInterest,
            preferred_slot: record.preferredSlot,
            notes: record.notes,
            items: record.items,
            estimated_total: record.estimatedTotal
          }
        ]);
        if (error) {
          console.error("Supabase inquiry insert failed:", error);
        } else {
          record.syncedToSupabase = true;
        }
      } catch (err) {
        console.error("Supabase inquiry insert error:", err);
      }
    }

    setLeads((prev) => [record, ...prev].slice(0, 100));

    if (WEBHOOK?.endpointUrl) {
      fetch(WEBHOOK.endpointUrl, {
        method: WEBHOOK.method || "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(record)
      }).catch(() => {});
    }

    return record;
  }, []);

  const updateLeadStatus = useCallback(
    (ticketId, status) => {
      setLeads((prev) => prev.map((l) => (l.ticketId === ticketId ? { ...l, status } : l)));
      showToast("Status Updated", `${ticketId} marked as ${status}`);
    },
    [showToast]
  );

  const deleteLead = useCallback((ticketId) => {
    setLeads((prev) => prev.filter((l) => l.ticketId !== ticketId));
  }, []);

  const closeAllOverlays = useCallback(() => {
    setIsCartDrawerOpen(false);
    setIsCallbackModalOpen(false);
    setActiveServiceId(null);
    setActiveUsedAcId(null);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeAllOverlays();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeAllOverlays]);

  const value = {
    brand: BRAND,
    services: SERVICES_CATALOG,
    usedACs,
    cart,
    cartTotals,
    badgeBumpTick,
    addToCart,
    updateCartQty,
    clearCart,
    getItemQty,
    leads,
    saveLead,
    updateLeadStatus,
    deleteLead,
    isCartDrawerOpen,
    openCartDrawer: () => setIsCartDrawerOpen(true),
    closeCartDrawer: () => setIsCartDrawerOpen(false),
    isCallbackModalOpen,
    openCallbackModal: () => setIsCallbackModalOpen(true),
    closeCallbackModal: () => setIsCallbackModalOpen(false),
    activeServiceModal,
    openServiceModal: (id) => setActiveServiceId(id),
    closeServiceModal: () => setActiveServiceId(null),
    activeUsedAcModal,
    openUsedAcModal: (id) => setActiveUsedAcId(id),
    closeUsedAcModal: () => setActiveUsedAcId(null),
    toasts,
    showToast,
    dismissToast
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
