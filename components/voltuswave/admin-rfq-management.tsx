"use client";

import { useState, useMemo } from "react";
import {
  Eye, Plus, CheckCircle2, XCircle, User, X,
  Phone, Mail, MapPin, Package, FileText, Clock,
  AlertTriangle,
} from "lucide-react";
import { type FullRFQ, type RFQStatus, CUSTOMERS } from "@/lib/admin-orders-data";

const RFQ_COLORS: Record<RFQStatus, { color: string; bg: string; border: string }> = {
  Pending: { color: "var(--warning-foreground)", bg: "var(--warning-bg)", border: "var(--warning)" },
  Quoted: { color: "var(--info-foreground)", bg: "var(--info-bg)", border: "var(--info)" },
  Converted: { color: "var(--success-foreground)", bg: "var(--success-bg)", border: "var(--success)" },
  Dismissed: { color: "var(--muted-foreground)", bg: "var(--glass-bg)", border: "var(--border)" },
};

interface Props {
  rfqs: FullRFQ[];
  onCreateOrderFromRFQ: (rfq: FullRFQ) => void;
  onUpdateRFQ: (id: string, status: RFQStatus) => void;
  showToast: (msg: string, type?: string) => void;
}

export function AdminRFQManagement({ rfqs, onCreateOrderFromRFQ, onUpdateRFQ, showToast }: Props) {
  const [activeTab, setActiveTab] = useState<RFQStatus | "All">("Pending");
  const [viewRFQ, setViewRFQ] = useState<FullRFQ | null>(null);
  const [dismissRFQ, setDismissRFQ] = useState<FullRFQ | null>(null);

  const counts = useMemo(() => ({
    Pending: rfqs.filter(r => r.status === "Pending").length,
    Quoted: rfqs.filter(r => r.status === "Quoted").length,
    Converted: rfqs.filter(r => r.status === "Converted").length,
    Dismissed: rfqs.filter(r => r.status === "Dismissed").length,
    All: rfqs.length,
  }), [rfqs]);

  const filtered = useMemo(() => {
    if (activeTab === "All") return rfqs;
    return rfqs.filter(r => r.status === activeTab);
  }, [rfqs, activeTab]);

  const tabs: (RFQStatus | "All")[] = ["Pending", "Quoted", "Converted", "All"];

  const matchedCustomer = (email: string) => CUSTOMERS.find(c => c.email === email);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>
          Quote Requests
        </h1>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 mb-6 rounded-xl p-1" style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", backdropFilter: "blur(8px)" }}>
        {tabs.map(tab => {
          const isActive = activeTab === tab;
          const count = counts[tab];
          const tabColor = tab !== "All" ? RFQ_COLORS[tab] : undefined;
          return (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className="relative flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition-all duration-200"
              style={{
                background: isActive ? (tabColor ? tabColor.bg : "var(--surface-selected)") : "transparent",
                color: isActive ? (tabColor ? tabColor.color : "var(--accent)") : "var(--muted-foreground)",
                border: isActive ? `1px solid ${tabColor ? tabColor.border : "var(--accent)"}` : "1px solid transparent",
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = "var(--surface-table-hover)"; }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = "transparent"; }}>
              {tab}
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold"
                style={{
                  background: isActive ? (tabColor ? tabColor.border : "var(--accent)") : "var(--border)",
                  color: isActive ? "#fff" : "var(--muted-foreground)",
                }}>
                {count}
              </span>
              {tab === "Pending" && count > 0 && <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full animate-pulse-ring" style={{ background: "var(--warning)" }} />}
            </button>
          );
        })}
      </div>

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={{ border: "1px solid var(--glass-border)" }}>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr style={{ background: "var(--glass-bg)", backdropFilter: "blur(12px)" }}>
                {["RFQ ID","Name","Email","Phone","Route","Type","Count","Hazmat","Submitted","Status","Actions"].map(h => (
                  <th key={h} className="px-3 py-3 text-left font-bold uppercase tracking-wider whitespace-nowrap" style={{ color: "var(--muted-foreground)", fontSize: "10px" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={11} className="text-center py-16">
                  <FileText className="h-10 w-10 mx-auto mb-3" style={{ color: "var(--muted-foreground)", opacity: 0.4 }} />
                  <p className="text-sm font-semibold" style={{ color: "var(--muted-foreground)" }}>No RFQs in this category</p>
                </td></tr>
              ) : filtered.map((r, i) => {
                const sc = RFQ_COLORS[r.status];
                return (
                  <tr key={r.id}
                    className="group transition-all duration-200"
                    style={{ background: i % 2 === 0 ? "transparent" : "var(--glass-bg)", borderLeft: `3px solid ${sc.border}` }}
                    onMouseEnter={e => { e.currentTarget.style.background = "var(--surface-table-hover)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = i % 2 === 0 ? "transparent" : "var(--glass-bg)"; }}>
                    <td className="px-3 py-2.5 font-mono font-bold" style={{ color: "var(--accent)" }}>{r.id}</td>
                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold" style={{ color: "var(--foreground)" }}>{r.customerName}</span>
                        {r.isGuest && (
                          <span className="inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9px] font-bold"
                            style={{ background: "var(--warning-bg)", color: "var(--warning-foreground)", border: "1px solid var(--warning)" }}>
                            <User className="h-2 w-2" /> Guest
                          </span>
                        )}
                      </div>
                      {r.company !== "N/A" && <p className="text-[10px]" style={{ color: "var(--muted-foreground)" }}>{r.company}</p>}
                    </td>
                    <td className="px-3 py-2.5" style={{ color: "var(--muted-foreground)" }}>{r.email}</td>
                    <td className="px-3 py-2.5 whitespace-nowrap" style={{ color: "var(--muted-foreground)" }}>{r.phone}</td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <span style={{ color: "var(--foreground)" }}>{r.originPort}</span>
                      <span className="mx-1" style={{ color: "var(--muted-foreground)" }}>→</span>
                      <span style={{ color: "var(--foreground)" }}>{r.destPort}</span>
                    </td>
                    <td className="px-3 py-2.5 font-mono" style={{ color: "var(--muted-foreground)" }}>{r.containerType}</td>
                    <td className="px-3 py-2.5 font-mono font-bold" style={{ color: "var(--foreground)" }}>{r.containerCount}</td>
                    <td className="px-3 py-2.5">
                      {r.hazmat ? (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: "var(--error-bg)", color: "var(--error)" }}>Yes</span>
                      ) : (
                        <span style={{ color: "var(--muted-foreground)" }}>No</span>
                      )}
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap" style={{ color: "var(--muted-foreground)" }}>{r.submittedRelative}</td>
                    <td className="px-3 py-2.5">
                      <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold"
                        style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}>
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: sc.border }} />
                        {r.status}
                      </span>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => setViewRFQ(r)} title="View" className="p-1.5 rounded-md transition-colors" style={{ color: "var(--accent)" }}
                          onMouseEnter={e => { e.currentTarget.style.background = "var(--surface-selected)"; }}
                          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        {(r.status === "Pending" || r.status === "Quoted") && (
                          <>
                            <button onClick={() => onCreateOrderFromRFQ(r)} title="Create Order" className="p-1.5 rounded-md transition-colors" style={{ color: "var(--success)" }}
                              onMouseEnter={e => { e.currentTarget.style.background = "var(--success-bg)"; }}
                              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                            {r.status === "Pending" && (
                              <button onClick={() => { onUpdateRFQ(r.id, "Quoted"); showToast(`${r.id} marked as Quoted`, "info"); }}
                                title="Mark Quoted" className="p-1.5 rounded-md transition-colors" style={{ color: "var(--info)" }}
                                onMouseEnter={e => { e.currentTarget.style.background = "var(--info-bg)"; }}
                                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
                                <CheckCircle2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                            <button onClick={() => setDismissRFQ(r)} title="Dismiss" className="p-1.5 rounded-md transition-colors" style={{ color: "var(--error)" }}
                              onMouseEnter={e => { e.currentTarget.style.background = "var(--error-bg)"; }}
                              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
                              <XCircle className="h-3.5 w-3.5" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* RFQ Detail Modal */}
      {viewRFQ && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "var(--surface-overlay)" }} onClick={() => setViewRFQ(null)}>
          <div className="w-full max-w-lg max-h-[80vh] overflow-y-auto rounded-2xl p-6 animate-modal-enter"
            style={{ background: "var(--popover)", border: "1px solid var(--glass-border)", boxShadow: "0 24px 64px rgba(0,0,0,0.3)" }}
            onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>
                {viewRFQ.id}
              </h2>
              <button onClick={() => setViewRFQ(null)} className="p-1 rounded-md" style={{ color: "var(--muted-foreground)" }}><X className="h-4 w-4" /></button>
            </div>

            {/* Status */}
            <div className="mb-4">
              <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
                style={{ background: RFQ_COLORS[viewRFQ.status].bg, color: RFQ_COLORS[viewRFQ.status].color, border: `1px solid ${RFQ_COLORS[viewRFQ.status].border}` }}>
                <span className="h-2 w-2 rounded-full" style={{ background: RFQ_COLORS[viewRFQ.status].border }} />
                {viewRFQ.status}
              </span>
              {viewRFQ.isGuest && (
                <span className="ml-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold"
                  style={{ background: "var(--warning-bg)", color: "var(--warning-foreground)", border: "1px solid var(--warning)" }}>
                  <User className="h-2.5 w-2.5" /> Guest User
                </span>
              )}
            </div>

            {/* Contact info */}
            <div className="rounded-xl p-4 mb-4" style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)" }}>
              <div className="text-[10px] uppercase font-bold tracking-wider mb-2" style={{ color: "var(--muted-foreground)" }}>Contact Information</div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <User className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                  <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>{viewRFQ.customerName}</span>
                  {viewRFQ.company !== "N/A" && <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>({viewRFQ.company})</span>}
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                  <span className="text-sm" style={{ color: "var(--foreground)" }}>{viewRFQ.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                  <span className="text-sm" style={{ color: "var(--foreground)" }}>{viewRFQ.phone}</span>
                </div>
              </div>
              {/* Guest → customer match */}
              {viewRFQ.isGuest && matchedCustomer(viewRFQ.email) && (
                <div className="mt-3 rounded-lg p-2" style={{ background: "var(--success-bg)", border: "1px solid var(--success)" }}>
                  <p className="text-[10px] font-bold" style={{ color: "var(--success-foreground)" }}>
                    Customer Account: {matchedCustomer(viewRFQ.email)?.name}
                  </p>
                </div>
              )}
            </div>

            {/* Shipment details */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                ["Route", `${viewRFQ.originPort} (${viewRFQ.originCode}) → ${viewRFQ.destPort} (${viewRFQ.destCode})`],
                ["Container Type", viewRFQ.containerType],
                ["Count", String(viewRFQ.containerCount)],
                ["Commodity", viewRFQ.commodity],
                ["Weight", viewRFQ.weight],
                ["Hazmat", viewRFQ.hazmat ? "Yes" : "No"],
                ["Submitted", new Date(viewRFQ.submittedAt).toLocaleString()],
              ].map(([label, val]) => (
                <div key={label} className="rounded-lg p-2" style={{ background: "var(--glass-bg)" }}>
                  <div className="text-[10px] uppercase font-bold tracking-wider mb-0.5" style={{ color: "var(--muted-foreground)" }}>{label}</div>
                  <div className="text-xs font-semibold" style={{ color: "var(--foreground)" }}>{val}</div>
                </div>
              ))}
            </div>

            {/* Notes */}
            {viewRFQ.notes && (
              <div className="rounded-lg p-3 mb-4" style={{ background: "var(--glass-bg)" }}>
                <div className="text-[10px] uppercase font-bold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>Customer Notes</div>
                <p className="text-xs" style={{ color: "var(--foreground)" }}>{viewRFQ.notes}</p>
              </div>
            )}

            {/* Action buttons */}
            {(viewRFQ.status === "Pending" || viewRFQ.status === "Quoted") && (
              <div className="flex items-center gap-2 pt-2" style={{ borderTop: "1px solid var(--border)" }}>
                <button onClick={() => { onCreateOrderFromRFQ(viewRFQ); setViewRFQ(null); }}
                  className="flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold"
                  style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-dark))", color: "var(--accent-foreground)", boxShadow: "0 4px 12px var(--glow-accent)" }}>
                  <Plus className="h-3.5 w-3.5" /> Create Order
                </button>
                {viewRFQ.status === "Pending" && (
                  <button onClick={() => { onUpdateRFQ(viewRFQ.id, "Quoted"); showToast(`${viewRFQ.id} marked as Quoted`, "info"); setViewRFQ(null); }}
                    className="flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold"
                    style={{ background: "var(--info-bg)", color: "var(--info-foreground)", border: "1px solid var(--info)" }}>
                    <CheckCircle2 className="h-3.5 w-3.5" /> Mark Quoted
                  </button>
                )}
                <button onClick={() => { setDismissRFQ(viewRFQ); setViewRFQ(null); }}
                  className="flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold"
                  style={{ color: "var(--error)" }}>
                  <XCircle className="h-3.5 w-3.5" /> Dismiss
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Dismiss Confirmation */}
      {dismissRFQ && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "var(--surface-overlay)" }} onClick={() => setDismissRFQ(null)}>
          <div className="w-full max-w-sm rounded-2xl p-6 animate-modal-enter"
            style={{ background: "var(--popover)", border: "1px solid var(--glass-border)", boxShadow: "0 24px 64px rgba(0,0,0,0.3)" }}
            onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full" style={{ background: "var(--error-bg)" }}>
                <AlertTriangle className="h-5 w-5" style={{ color: "var(--error)" }} />
              </div>
              <div>
                <h3 className="text-sm font-bold" style={{ color: "var(--foreground)" }}>Dismiss {dismissRFQ.id}?</h3>
                <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>This RFQ will be marked as dismissed.</p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3">
              <button onClick={() => setDismissRFQ(null)} className="px-4 py-2 text-xs font-semibold" style={{ color: "var(--muted-foreground)" }}>Cancel</button>
              <button onClick={() => { onUpdateRFQ(dismissRFQ.id, "Dismissed"); showToast(`${dismissRFQ.id} dismissed`, "warning"); setDismissRFQ(null); }}
                className="px-4 py-2 text-xs font-bold rounded-lg" style={{ background: "var(--error)", color: "#FFF" }}>
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
