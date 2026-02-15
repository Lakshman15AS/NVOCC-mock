"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Package, Anchor, MessageSquarePlus, DollarSign, CalendarPlus, Users,
  Container, FileWarning, Eye, Plus, Trash2, X, AlertTriangle, Clock,
  FileText, ArrowUpRight, ArrowDownRight, Upload, MapPin, BookOpen,
  ChevronRight, User,
} from "lucide-react";
import {
  kpis, pendingRFQs, recentOrders, adminStatusColors,
  noTrackingIn5Days, docsPending3PlusDays, approachingETANoUpdate,
  type RFQ, type AdminOrderStatus,
} from "@/lib/admin-data";

/* ========== Animated Counter ========== */
function AnimatedCounter({ target, prefix = "", suffix = "", duration = 600 }: {
  target: number; prefix?: string; suffix?: string; duration?: number;
}) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          started.current = true;
          const start = performance.now();
          const step = (ts: number) => {
            const progress = Math.min((ts - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  const formatted = target >= 1000
    ? prefix + value.toLocaleString() + suffix
    : prefix + value + suffix;

  return (
    <span ref={ref} className="font-mono font-bold" style={{ fontFamily: "var(--font-mono)" }}>
      {formatted}
    </span>
  );
}

/* ========== Toast ========== */
function useToasts() {
  const [toasts, setToasts] = useState<{ id: number; msg: string; type: string }[]>([]);
  const add = useCallback((msg: string, type = "info") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, msg, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3000);
  }, []);
  return { toasts, add };
}

function ToastContainer({ toasts }: { toasts: { id: number; msg: string; type: string }[] }) {
  if (!toasts.length) return null;
  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 max-w-sm">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="animate-toast-enter rounded-xl px-4 py-3 text-sm font-medium shadow-lg"
          style={{
            background: "var(--glass-bg)",
            backdropFilter: "blur(16px)",
            border: "1px solid var(--glass-border)",
            color: "var(--foreground)",
            borderLeft: `3px solid ${t.type === "success" ? "var(--success)" : t.type === "warning" ? "var(--warning)" : "var(--accent)"}`,
          }}
        >
          {t.msg}
        </div>
      ))}
    </div>
  );
}

/* ========== RFQ Detail Modal ========== */
function RFQDetailModal({ rfq, onClose }: { rfq: RFQ; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0" style={{ background: "var(--surface-overlay)", backdropFilter: "blur(4px)" }} />
      <div
        className="relative w-full max-w-lg rounded-2xl p-6 animate-modal-enter"
        style={{
          background: "var(--popover)",
          border: "1px solid var(--glass-border)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 rounded-lg p-1 transition-colors" style={{ color: "var(--muted-foreground)" }}>
          <X className="h-4 w-4" />
        </button>
        <h3 className="text-lg font-bold mb-4" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>
          {rfq.id}
        </h3>
        <div className="space-y-3 text-sm" style={{ color: "var(--foreground)" }}>
          <Row label="Customer" value={rfq.customerName} />
          {rfq.isGuest && (
            <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold" style={{ background: "var(--warning-bg)", color: "var(--warning-foreground)" }}>
              <User className="h-3 w-3" /> Guest
            </span>
          )}
          <Row label="Company" value={rfq.company} />
          <Row label="Email" value={rfq.email} />
          <Row label="Phone" value={rfq.phone} />
          <Row label="Route" value={`${rfq.origin} (${rfq.originCode}) → ${rfq.destination} (${rfq.destCode})`} />
          <Row label="Container" value={`${rfq.containerCount}x ${rfq.containerType}`} />
          <Row label="Commodity" value={rfq.commodity} />
          <Row label="Weight" value={rfq.weight} />
          <Row label="Hazmat" value={rfq.hazmat ? "Yes" : "No"} />
          <div>
            <span className="font-medium" style={{ color: "var(--muted-foreground)" }}>Notes:</span>
            <p className="mt-1 rounded-lg p-3 text-xs leading-relaxed" style={{ background: "var(--secondary)", color: "var(--foreground)" }}>
              {rfq.notes}
            </p>
          </div>
          <Row label="Submitted" value={rfq.submittedRelative} />
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-xs font-medium" style={{ color: "var(--muted-foreground)" }}>{label}</span>
      <span className="text-xs font-semibold text-right" style={{ color: "var(--foreground)" }}>{value}</span>
    </div>
  );
}

/* ========== Confirm Dialog ========== */
function ConfirmDialog({ message, onConfirm, onCancel }: { message: string; onConfirm: () => void; onCancel: () => void }) {
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4" onClick={onCancel}>
      <div className="absolute inset-0" style={{ background: "var(--surface-overlay)", backdropFilter: "blur(4px)" }} />
      <div
        className="relative w-full max-w-sm rounded-2xl p-6 animate-modal-enter"
        style={{ background: "var(--popover)", border: "1px solid var(--glass-border)", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-sm font-medium mb-4" style={{ color: "var(--foreground)" }}>{message}</p>
        <div className="flex gap-3 justify-end">
          <button onClick={onCancel} className="rounded-lg px-4 py-2 text-xs font-medium" style={{ background: "var(--secondary)", color: "var(--muted-foreground)" }}>
            Cancel
          </button>
          <button onClick={onConfirm} className="rounded-lg px-4 py-2 text-xs font-semibold text-white" style={{ background: "var(--error)" }}>
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

/* ========== MAIN CONTENT ========== */
export function AdminDashboardContent() {
  const router = useRouter();
  const { toasts, add: addToast } = useToasts();
  const [rfqs, setRfqs] = useState(pendingRFQs);
  const [viewRFQ, setViewRFQ] = useState<RFQ | null>(null);
  const [dismissRFQ, setDismissRFQ] = useState<RFQ | null>(null);

  const handleCreateOrder = (rfq: RFQ) => {
    addToast(`Creating order from ${rfq.id}...`, "success");
    setRfqs((prev) => prev.filter((r) => r.id !== rfq.id));
    // Navigate to order creation page
    router.push("/admin/orders/new");
  };

  const handleDismiss = (rfq: RFQ) => {
    setDismissRFQ(rfq);
  };

  const confirmDismiss = () => {
    if (dismissRFQ) {
      setRfqs((prev) => prev.filter((r) => r.id !== dismissRFQ.id));
      addToast(`Dismissed ${dismissRFQ.id}`, "warning");
      setDismissRFQ(null);
    }
  };

  const handleQuickAction = (action: string) => {
    const routes: { [key: string]: string } = {
      "+ Create Order": "/admin/orders/new",
      "Update Tracking": "/admin/tracking",
      "Upload Rates": "/admin/rates",
      "Manage Documents": "/admin/documents",
    };
    
    const path = routes[action];
    if (path) {
      router.push(path);
    }
  };

  const handleReviewAlert = (type: string) => {
    const routes: { [key: string]: string } = {
      "error": "/admin/tracking",
      "warning": "/admin/documents",
    };
    
    const path = routes[type];
    if (path) {
      router.push(path);
    }
  };

  /* KPI definitions */
  const mainKPIs = [
    { label: "Total Orders", value: kpis.totalOrders, prefix: "", suffix: "", icon: Package, trend: "+12%", trendUp: true, gradient: "linear-gradient(135deg, var(--accent), var(--accent-dark))" },
    { label: "Active Shipments", value: kpis.activeShipments, prefix: "", suffix: "", icon: Anchor, trend: "+3", trendUp: true, gradient: "linear-gradient(135deg, var(--warning), var(--cta-dark))" },
    { label: "Pending RFQs", value: rfqs.length, prefix: "", suffix: "", icon: MessageSquarePlus, trend: "Urgent", trendUp: false, gradient: "linear-gradient(135deg, var(--warning), #D97706)" },
    { label: "Revenue This Month", value: kpis.revenueThisMonth, prefix: "$", suffix: "", icon: DollarSign, trend: "+18%", trendUp: true, gradient: "linear-gradient(135deg, var(--success), #059669)" },
  ];

  const secondaryKPIs = [
    { label: "Today's New Orders", value: kpis.todayNewOrders, icon: CalendarPlus, color: "var(--info)" },
    { label: "Total Customers", value: kpis.totalCustomers, icon: Users, color: "var(--accent)" },
    { label: "Containers This Month", value: kpis.containersThisMonth, icon: Container, color: "var(--cta)" },
    { label: "Pending Documents", value: kpis.pendingDocuments, icon: FileWarning, color: "var(--warning)" },
  ];

  const alertCards = [
    {
      count: noTrackingIn5Days.length,
      label: `${noTrackingIn5Days.length} orders with no tracking update in 5+ days`,
      type: "error" as const,
      borderColor: "var(--error)",
      bgColor: "var(--error-bg)",
      textColor: "var(--error-foreground)",
      icon: AlertTriangle,
    },
    {
      count: docsPending3PlusDays.length,
      label: `${docsPending3PlusDays.length} documents pending verification for 3+ days`,
      type: "warning" as const,
      borderColor: "var(--warning)",
      bgColor: "var(--warning-bg)",
      textColor: "var(--warning-foreground)",
      icon: Clock,
    },
    {
      count: approachingETANoUpdate.length,
      label: `${approachingETANoUpdate.length} orders approaching ETA with no arrival update`,
      type: "warning" as const,
      borderColor: "var(--warning)",
      bgColor: "var(--warning-bg)",
      textColor: "var(--warning-foreground)",
      icon: FileText,
    },
  ];

  const quickActions = [
    { label: "+ Create Order", icon: Plus, gradient: "linear-gradient(135deg, var(--accent), var(--accent-dark))" },
    { label: "Update Tracking", icon: MapPin, gradient: "linear-gradient(135deg, var(--cta), var(--cta-dark))" },
    { label: "Upload Rates", icon: Upload, gradient: "linear-gradient(135deg, var(--success), #047857)" },
    { label: "Manage Documents", icon: BookOpen, gradient: "linear-gradient(135deg, var(--warning), #B45309)" },
  ];

  return (
    <>
      <ToastContainer toasts={toasts} />
      {viewRFQ && <RFQDetailModal rfq={viewRFQ} onClose={() => setViewRFQ(null)} />}
      {dismissRFQ && (
        <ConfirmDialog
          message={`Are you sure you want to dismiss ${dismissRFQ.id}? This cannot be undone.`}
          onConfirm={confirmDismiss}
          onCancel={() => setDismissRFQ(null)}
        />
      )}

      {/* Header */}
      <div className="mb-6">
        <h1
          className="text-2xl font-bold tracking-tight"
          style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
        >
          Admin Dashboard
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--muted-foreground)" }}>
          Overview for February 14, 2026
        </p>
      </div>

      {/* ===== MAIN KPI ROW ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {mainKPIs.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="relative overflow-hidden rounded-2xl p-5 animate-fade-up"
              style={{
                animationDelay: `${i * 80}ms`,
                animationFillMode: "both",
                background: "var(--card)",
                border: "1px solid var(--card-border)",
                backdropFilter: "blur(12px)",
              }}
            >
              {/* Gradient top accent border */}
              <div
                className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl"
                style={{ background: kpi.gradient }}
              />
              {/* Watermark icon */}
              <Icon
                className="absolute right-3 bottom-3 h-14 w-14"
                style={{ color: "var(--foreground)", opacity: 0.03 }}
              />
              <div className="relative z-10">
                <p className="text-xs font-medium mb-2" style={{ color: "var(--muted-foreground)" }}>
                  {kpi.label}
                </p>
                <div className="text-3xl leading-none mb-2" style={{ color: "var(--foreground)" }}>
                  <AnimatedCounter
                    target={kpi.value}
                    prefix={kpi.prefix}
                    suffix={kpi.suffix}
                    duration={700}
                  />
                </div>
                <div className="flex items-center gap-1">
                  {kpi.trendUp ? (
                    <ArrowUpRight className="h-3 w-3" style={{ color: "var(--success)" }} />
                  ) : (
                    <span
                      className="flex h-4 items-center rounded-full px-1.5 text-[9px] font-bold"
                      style={{
                        background: kpi.label === "Pending RFQs" ? "var(--warning-bg)" : "var(--error-bg)",
                        color: kpi.label === "Pending RFQs" ? "var(--warning-foreground)" : "var(--error-foreground)",
                      }}
                    >
                      {kpi.trend}
                    </span>
                  )}
                  {kpi.trendUp && (
                    <span className="text-[11px] font-medium" style={{ color: "var(--success)" }}>
                      {kpi.trend}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ===== SECONDARY KPI ROW ===== */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {secondaryKPIs.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="relative overflow-hidden rounded-xl p-4 animate-fade-up"
              style={{
                animationDelay: `${(i + 4) * 80}ms`,
                animationFillMode: "both",
                background: "var(--card)",
                border: "1px solid var(--card-border)",
                backdropFilter: "blur(12px)",
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-[2px]"
                style={{ background: kpi.color }}
              />
              <Icon
                className="absolute right-2 bottom-2 h-10 w-10"
                style={{ color: "var(--foreground)", opacity: 0.03 }}
              />
              <p className="text-[11px] font-medium mb-1" style={{ color: "var(--muted-foreground)" }}>
                {kpi.label}
              </p>
              <div className="text-xl leading-none" style={{ color: "var(--foreground)" }}>
                <AnimatedCounter target={kpi.value} duration={500} />
              </div>
            </div>
          );
        })}
      </div>

      {/* ===== ORDERS NEEDING ATTENTION ===== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
        {alertCards.map((alert, i) => {
          if (alert.count === 0) return null;
          const Icon = alert.icon;
          return (
            <div
              key={i}
              className="relative overflow-hidden rounded-xl p-4 animate-fade-up"
              style={{
                animationDelay: `${(i + 8) * 80}ms`,
                animationFillMode: "both",
                background: alert.bgColor,
                borderLeft: `3px solid ${alert.borderColor}`,
                backdropFilter: "blur(8px)",
              }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                  style={{ background: `${alert.borderColor}20`, color: alert.borderColor }}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium leading-relaxed" style={{ color: alert.textColor }}>
                    {alert.label}
                  </p>
                  <button
                    onClick={() => handleReviewAlert(alert.type)}
                    className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold transition-opacity hover:opacity-80"
                    style={{ color: alert.borderColor }}
                  >
                    Review <ChevronRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
              {/* Animated attention indicator */}
              <div
                className="absolute top-3 right-3 h-2 w-2 rounded-full animate-pulse-ring"
                style={{ background: alert.borderColor }}
              />
            </div>
          );
        })}
      </div>

      {/* ===== PENDING RFQ QUEUE ===== */}
      <div
        className="rounded-2xl overflow-hidden mb-8"
        style={{
          background: "var(--card)",
          border: "1px solid var(--card-border)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div
          className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <div className="flex items-center gap-2.5">
            <h2
              className="text-sm font-bold"
              style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
            >
              Quote Requests Awaiting Action
            </h2>
            <span
              className="flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold"
              style={{ background: "var(--warning)", color: "#000" }}
            >
              {rfqs.length}
            </span>
          </div>
        </div>

        {rfqs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 px-4">
            <MessageSquarePlus className="h-10 w-10 mb-3" style={{ color: "var(--muted-foreground)", opacity: 0.3 }} />
            <p className="text-sm font-medium" style={{ color: "var(--muted-foreground)" }}>
              All quote requests have been handled
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr style={{ background: "var(--glass-bg)" }}>
                  {["RFQ ID", "Customer", "Route", "Container", "Count", "Submitted", "Actions"].map(
                    (h) => (
                      <th
                        key={h}
                        className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider"
                        style={{ color: "var(--muted-foreground)", borderBottom: "1px solid var(--border)" }}
                      >
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {rfqs.map((rfq, idx) => {
                  const isUrgent = ["8h ago", "7h ago", "6h ago"].includes(rfq.submittedRelative);
                  return (
                    <tr
                      key={rfq.id}
                      className="transition-all duration-200 group"
                      style={{
                        borderBottom: "1px solid var(--border)",
                        background: idx % 2 === 0 ? "transparent" : "var(--glass-bg)",
                        ...(isUrgent
                          ? {
                              borderLeft: "3px solid var(--warning)",
                              animation: "overdue-glow 3s ease-in-out infinite",
                              animationName: undefined,
                            }
                          : {}),
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "var(--surface-table-hover)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background =
                          idx % 2 === 0 ? "transparent" : "var(--glass-bg)";
                      }}
                    >
                      <td className="px-4 py-3">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setViewRFQ(rfq);
                          }}
                          className="text-xs font-semibold hover:underline cursor-pointer"
                          style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}
                        >
                          {rfq.id}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium" style={{ color: "var(--foreground)" }}>
                            {rfq.customerName}
                          </span>
                          {rfq.isGuest && (
                            <span
                              className="inline-flex items-center gap-0.5 rounded-full px-1.5 py-[1px] text-[9px] font-bold"
                              style={{
                                background: "var(--warning-bg)",
                                color: "var(--warning-foreground)",
                              }}
                            >
                              <User className="h-2.5 w-2.5" /> Guest
                            </span>
                          )}
                        </div>
                        {rfq.company !== "—" && (
                          <p className="text-[10px] mt-0.5" style={{ color: "var(--muted-foreground)" }}>
                            {rfq.company}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs" style={{ color: "var(--foreground)" }}>
                          {rfq.originCode} → {rfq.destCode}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs" style={{ color: "var(--foreground)" }}>
                          {rfq.containerType}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className="text-xs font-semibold"
                          style={{ fontFamily: "var(--font-mono)", color: "var(--foreground)" }}
                        >
                          {rfq.containerCount}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[11px]" style={{ color: "var(--muted-foreground)" }}>
                          {rfq.submittedRelative}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleCreateOrder(rfq)}
                            className="rounded-lg px-2.5 py-1.5 text-[10px] font-semibold transition-all duration-200 hover:shadow-lg"
                            style={{
                              background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                              color: "#FFF",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.boxShadow = "0 0 16px var(--glow-accent)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.boxShadow = "none";
                            }}
                          >
                            <Plus className="h-3 w-3 inline mr-0.5" />
                            Create Order
                          </button>
                          <button
                            onClick={() => setViewRFQ(rfq)}
                            className="rounded-lg px-2.5 py-1.5 text-[10px] font-medium transition-all"
                            style={{
                              background: "var(--secondary)",
                              color: "var(--muted-foreground)",
                              border: "1px solid var(--border)",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.boxShadow = "0 0 8px var(--glow-accent)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.boxShadow = "none";
                            }}
                          >
                            <Eye className="h-3 w-3 inline mr-0.5" />
                            View
                          </button>
                          <button
                            onClick={() => handleDismiss(rfq)}
                            className="rounded-lg px-2 py-1.5 text-[10px] transition-all"
                            style={{ color: "var(--muted-foreground)" }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.color = "var(--error)";
                              e.currentTarget.style.boxShadow = "0 0 8px var(--glow-danger)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.color = "var(--muted-foreground)";
                              e.currentTarget.style.boxShadow = "none";
                            }}
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ===== RECENT ORDERS + QUICK ACTIONS ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div
          className="lg:col-span-2 rounded-2xl overflow-hidden"
          style={{
            background: "var(--card)",
            border: "1px solid var(--card-border)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div
            className="flex items-center justify-between px-5 py-4"
            style={{ borderBottom: "1px solid var(--border)" }}
          >
            <h2
              className="text-sm font-bold"
              style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
            >
              Recent Orders
            </h2>
            <button
              onClick={() => router.push("/admin/orders")}
              className="text-[11px] font-medium flex items-center gap-1 transition-opacity hover:opacity-80"
              style={{ color: "var(--accent)" }}
            >
              View All Orders <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr style={{ background: "var(--glass-bg)" }}>
                  {["Order ID", "Customer", "Route", "Status", "Date"].map(
                    (h) => (
                      <th
                        key={h}
                        className="px-4 py-2.5 text-[10px] font-semibold uppercase tracking-wider"
                        style={{ color: "var(--muted-foreground)", borderBottom: "1px solid var(--border)" }}
                      >
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order, idx) => {
                  const sc = adminStatusColors[order.status];
                  return (
                    <tr
                      key={order.id}
                      className="transition-all duration-200 cursor-pointer"
                      style={{
                        borderBottom: "1px solid var(--border)",
                        borderLeft: `3px solid ${sc.border}`,
                        background: idx % 2 === 0 ? "transparent" : "var(--glass-bg)",
                      }}
                      onClick={() => router.push(`/admin/orders/${order.id}`)}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "var(--surface-table-hover)";
                        e.currentTarget.style.transform = "translateY(-1px)";
                        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background =
                          idx % 2 === 0 ? "transparent" : "var(--glass-bg)";
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    >
                      <td className="px-4 py-3">
                        <span
                          className="text-xs font-semibold"
                          style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}
                        >
                          {order.id}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs font-medium" style={{ color: "var(--foreground)" }}>
                          {order.customer}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs" style={{ color: "var(--foreground)" }}>
                          {order.originCode} → {order.destCode}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold"
                          style={{ background: sc.bg, color: sc.color }}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[11px]" style={{ color: "var(--muted-foreground)" }}>
                          {order.createdAt}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <h2
            className="text-sm font-bold mb-3"
            style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
          >
            Quick Actions
          </h2>
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.label}
                onClick={() => handleQuickAction(action.label)}
                className="flex w-full items-center gap-3 rounded-xl p-3.5 transition-all duration-200"
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--card-border)",
                  backdropFilter: "blur(12px)",
                  color: "var(--foreground)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                  style={{ background: action.gradient }}
                >
                  <Icon className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm font-semibold">{action.label}</span>
                <ChevronRight
                  className="h-4 w-4 ml-auto"
                  style={{ color: "var(--muted-foreground)" }}
                />
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
