import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Trash2 } from "lucide-react";
import { buildWhatsAppUrl, formatINR, useStore } from "../context/StoreContext";

const STATUS_TABS = [
  { id: "all", label: "All Inquiries" },
  { id: "New", label: "New" },
  { id: "Weekend Follow-up", label: "Weekend Follow-up" },
  { id: "Contacted", label: "Contacted" },
  { id: "Completed", label: "Completed" }
];

export function LeadsPage() {
  const { leads, updateLeadStatus, deleteLead, showToast } = useStore();
  const [statusFilter, setStatusFilter] = useState("all");

  const newCount = leads.filter((l) => l.status === "New").length;
  const weekendCount = leads.filter((l) => l.status === "Weekend Follow-up").length;
  const filtered = leads.filter((l) => statusFilter === "all" || l.status === statusFilter);

  const exportCsv = () => {
    if (!leads.length) {
      showToast("Nothing to Export", "No saved inquiries found yet.");
      return;
    }
    const headers = [
      "Ticket ID",
      "Created At",
      "Source",
      "Status",
      "Name",
      "Mobile",
      "Email",
      "Address",
      "PIN Code",
      "Slot",
      "Items",
      "Est Total",
      "Notes"
    ];
    const csvCell = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
    const rows = [headers.map(csvCell).join(",")];
    leads.forEach((l) => {
      const itemsStr = (l.items || []).map((i) => `${i.title} x${i.qty}`).join(" | ");
      rows.push(
        [
          l.ticketId,
          l.createdAt,
          l.source,
          l.status,
          l.name,
          l.mobile,
          l.email,
          l.address,
          l.pincode,
          l.preferredSlot,
          itemsStr || l.serviceInterest,
          l.estimatedTotal,
          l.notes
        ]
          .map(csvCell)
          .join(",")
      );
    });
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "snowref-customer-inquiries.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("CSV Exported", "Downloaded snowref-customer-inquiries.csv");
  };

  return (
    <>
      <section className="page-banner">
        <div className="container-wide">
          <div className="page-banner-box">
            <div style={{ maxWidth: "700px", position: "relative", zIndex: 2 }}>
              <span className="section-kicker">📋 Staff Inquiry &amp; Lead Tracker</span>
              <h1 className="section-title">Saved Customer Queries for Immediate &amp; Weekend Follow-Up</h1>
              <p className="section-subtitle">
                Every Home callback query, Cart order, and Contact message submitted on this browser is
                saved here with its Ticket ID, mobile number, address, PIN code, and selected items.
                Export to CSV anytime.
              </p>
            </div>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", position: "relative", zIndex: 2 }}>
              <button type="button" className="btn btn-primary" onClick={exportCsv}>
                Export CSV (Excel)
              </button>
              <Link to="/#home-callback" className="btn btn-secondary">
                Test Home Form
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container-wide">
          <div className="stats-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)", marginBottom: "1.5rem" }}>
            <div className="stat-card">
              <div className="stat-value">{leads.length}</div>
              <div className="stat-label">Total Saved Inquiries</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{newCount}</div>
              <div className="stat-label">New / Pending Calls</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{weekendCount}</div>
              <div className="stat-label">Weekend Follow-Ups</div>
            </div>
          </div>

          <div className="filter-bar">
            <div className="filter-tabs">
              {STATUS_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`filter-tab${statusFilter === tab.id ? " active" : ""}`}
                  onClick={() => setStatusFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="leads-table-wrap">
            <table className="leads-table">
              <thead>
                <tr>
                  <th>Ticket / Source</th>
                  <th>Customer</th>
                  <th>Address &amp; PIN</th>
                  <th>Requested Items / Query</th>
                  <th>Status</th>
                  <th>Quick Actions</th>
                </tr>
              </thead>
              <tbody>
                {!filtered.length ? (
                  <tr>
                    <td colSpan={6} style={{ textAlign: "center", padding: "2.5rem", color: "var(--text-muted)" }}>
                      No customer inquiries saved in this browser yet. Submit the Home callback form,
                      Cart checkout form, or Contact form to see leads appear here for weekend
                      follow-up.
                    </td>
                  </tr>
                ) : (
                  filtered.map((lead) => {
                    const dateLabel = new Date(lead.createdAt).toLocaleString("en-IN", {
                      dateStyle: "medium",
                      timeStyle: "short"
                    });
                    const itemsSummary = lead.items?.length
                      ? `${lead.items.map((it) => `${it.title} ×${it.qty}`).join(", ")} (${formatINR(lead.estimatedTotal)})`
                      : lead.serviceInterest || "General Inquiry";

                    return (
                      <tr key={lead.ticketId}>
                        <td>
                          <strong>{lead.ticketId}</strong>
                          <span style={{ display: "block", fontSize: "0.75rem", color: "var(--text-muted)" }}>
                            {dateLabel}
                          </span>
                          <span className="meta-chip" style={{ marginTop: "4px", display: "inline-block" }}>
                            {lead.source}
                          </span>
                        </td>
                        <td>
                          <strong>{lead.name}</strong>
                          <span style={{ display: "block", color: "var(--brand-cyan)", fontWeight: 600 }}>
                            {lead.mobile}
                          </span>
                          {lead.email && (
                            <span style={{ display: "block", fontSize: "0.76rem", color: "var(--text-muted)" }}>
                              {lead.email}
                            </span>
                          )}
                        </td>
                        <td>
                          {lead.address || "—"}
                          <span style={{ display: "block", fontSize: "0.78rem", color: "var(--text-muted)" }}>
                            PIN: {lead.pincode || "—"}
                          </span>
                        </td>
                        <td>
                          <strong style={{ fontSize: "0.84rem" }}>{itemsSummary}</strong>
                          {lead.preferredSlot && (
                            <span style={{ display: "block", fontSize: "0.76rem", color: "var(--brand-cyan)" }}>
                              Slot: {lead.preferredSlot}
                            </span>
                          )}
                          {lead.notes && (
                            <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "4px" }}>
                              {lead.notes}
                            </p>
                          )}
                        </td>
                        <td>
                          <select
                            className="form-control"
                            style={{ padding: "0.4rem 0.6rem", fontSize: "0.78rem" }}
                            value={lead.status}
                            onChange={(e) => updateLeadStatus(lead.ticketId, e.target.value)}
                          >
                            <option value="New">New</option>
                            <option value="Weekend Follow-up">Weekend Follow-up</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </td>
                        <td>
                          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                            <a href={`tel:${lead.mobile}`} className="btn btn-secondary btn-sm">
                              <Phone size={14} /> Call
                            </a>
                            <a
                              href={buildWhatsAppUrl(
                                `Hi ${lead.name}, following up from Snow Ref regarding Ticket ${lead.ticketId}.`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-whatsapp btn-sm"
                            >
                              WhatsApp
                            </a>
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() => deleteLead(lead.ticketId)}
                              title="Delete"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
