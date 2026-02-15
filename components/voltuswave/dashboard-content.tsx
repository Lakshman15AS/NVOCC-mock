"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Ship,
  Package,
  FileText,
  Clock,
  Search,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  ChevronRight,
  Upload,
  CheckCircle2,
  Timer,
  Anchor,
} from "lucide-react";
import {
  orders,
  documents,
  activeOrders,
  statusColors,
  currentUser,
  findByBLOrContainer,
  type Order,
  type OrderStatus,
} from "@/lib/dashboard-data";

/* =============== TOAST =============== */
interface Toast {
  id: number;
  message: string;
  type: "success" | "error" | "info";
}

function ToastContainer({ toasts, onDismiss }: { toasts: Toast[]; onDismiss: (id: number) => void }) {
  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 max-w-sm">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="animate-toast-enter relative overflow-hidden rounded-xl px-4 py-3 backdrop-blur-xl cursor-pointer"
          style={{
            background: t.type === "success" ? "var(--success-bg)" : t.type === "error" ? "var(--error-bg)" : "var(--info-bg)",
            border: `1px solid ${t.type === "success" ? "var(--success)" : t.type === "error" ? "var(--error)" : "var(--info)"}`,
            color: t.type === "success" ? "var(--success-foreground)" : t.type === "error" ? "var(--error-foreground)" : "var(--info-foreground)",
          }}
          onClick={() => onDismiss(t.id)}
        >
          <p className="text-sm font-medium pr-2">{t.message}</p>
          <div
            className="absolute bottom-0 left-0 h-[2px] animate-progress-bar"
            style={{
              background: t.type === "success" ? "var(--success)" : t.type === "error" ? "var(--error)" : "var(--info)",
            }}
          />
        </div>
      ))}
    </div>
  );
}

function useToasts() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const show = useCallback((message: string, type: Toast["type"] = "info") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3200);
  }, []);
  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);
  return { toasts, show, dismiss };
}

/* =============== TYPING ANIMATION =============== */
function TypingGreeting() {
  const fullText = `Welcome back, ${currentUser.name.split(" ")[0]}`;
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setDisplayed(fullText.slice(0, i));
        i++;
      } else {
        setDone(true);
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, [fullText]);

  return (
    <h1
      className="text-2xl md:text-3xl font-bold tracking-tight"
      style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
    >
      {displayed}
      {!done && (
        <span
          className="inline-block w-[2px] h-7 ml-0.5 align-middle animate-typing-cursor"
          style={{ background: "var(--accent)", borderRight: "2px solid var(--accent)" }}
        />
      )}
    </h1>
  );
}

/* =============== KPI CARD =============== */
function KPICard({
  title,
  value,
  trend,
  trendUp,
  icon: Icon,
  accentColor,
  delay,
}: {
  title: string;
  value: string;
  trend: string;
  trendUp: boolean;
  icon: React.ElementType;
  accentColor: string;
  delay: number;
}) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className="noise-overlay relative flex flex-col gap-3 overflow-hidden rounded-2xl p-5 backdrop-blur-md transition-all duration-500"
      style={{
        background: "var(--card)",
        border: "1px solid var(--card-border)",
        borderTop: `2px solid ${accentColor}`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(12px)",
      }}
    >
      {/* Watermark icon */}
      <span className="absolute -right-2 -top-2 opacity-[0.06]" style={{ color: accentColor }}>
        <Icon className="h-20 w-20" />
      </span>
      <div className="relative z-10 flex items-center justify-between">
        <span
          className="text-xs font-medium uppercase tracking-wider"
          style={{ color: "var(--muted-foreground)" }}
        >
          {title}
        </span>
        <div
          className="flex h-8 w-8 items-center justify-center rounded-lg"
          style={{ background: `${accentColor}15`, color: accentColor }}
        >
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <span
        className="relative z-10 text-3xl font-semibold"
        style={{ fontFamily: "var(--font-mono)", color: "var(--foreground)" }}
      >
        {value}
      </span>
      <div
        className="relative z-10 flex items-center gap-1 text-xs font-medium"
        style={{ color: trendUp ? "var(--success)" : "var(--error)" }}
      >
        {trendUp ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
        {trend}
      </div>
    </div>
  );
}

/* =============== EMPTY STATE =============== */
function EmptyState({ onSearchRates }: { onSearchRates: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      {/* CSS animated ship on water */}
      <div className="relative mb-8 w-64 h-32">
        <svg viewBox="0 0 320 100" className="w-full h-full" style={{ color: "var(--accent)" }}>
          {/* Water waves */}
          <path
            d="M0 60 Q40 50 80 60 T160 60 T240 60 T320 60 V100 H0 Z"
            fill="var(--accent)"
            opacity="0.1"
          >
            <animate
              attributeName="d"
              values="M0 60 Q40 50 80 60 T160 60 T240 60 T320 60 V100 H0 Z;M0 55 Q40 65 80 55 T160 55 T240 55 T320 55 V100 H0 Z;M0 60 Q40 50 80 60 T160 60 T240 60 T320 60 V100 H0 Z"
              dur="3s"
              repeatCount="indefinite"
            />
          </path>
          <path
            d="M0 65 Q40 55 80 65 T160 65 T240 65 T320 65 V100 H0 Z"
            fill="var(--accent)"
            opacity="0.07"
          >
            <animate
              attributeName="d"
              values="M0 65 Q40 55 80 65 T160 65 T240 65 T320 65 V100 H0 Z;M0 70 Q40 60 80 70 T160 70 T240 70 T320 70 V100 H0 Z;M0 65 Q40 55 80 65 T160 65 T240 65 T320 65 V100 H0 Z"
              dur="4s"
              repeatCount="indefinite"
            />
          </path>
          {/* Ship hull */}
          <g>
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0;3,-2;0,0;-3,2;0,0"
              dur="4s"
              repeatCount="indefinite"
            />
            <path d="M120 55 L130 30 L190 30 L200 55 Z" fill="var(--accent)" opacity="0.3" />
            <rect x="148" y="15" width="4" height="15" fill="var(--accent)" opacity="0.5" rx="1" />
            <polygon points="152,15 152,25 170,20" fill="var(--accent)" opacity="0.25" />
            <rect x="138" y="35" width="44" height="12" rx="2" fill="var(--accent)" opacity="0.2" />
          </g>
        </svg>
      </div>

      <h2
        className="text-2xl font-bold mb-3"
        style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
      >
        Welcome to Voltuswave!
      </h2>
      <p
        className="text-base mb-8 max-w-md leading-relaxed"
        style={{ color: "var(--muted-foreground)" }}
      >
        Get your first freight quote in 60 seconds. Compare rates from top carriers, book instantly, and
        track your shipments in real-time.
      </p>
      <button
        onClick={onSearchRates}
        className="inline-flex items-center gap-2 rounded-xl px-8 py-3 text-sm font-semibold transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
        style={{
          background: "linear-gradient(135deg, var(--cta), var(--cta-dark))",
          color: "var(--cta-foreground)",
          boxShadow: "0 4px 24px var(--glow-cta)",
        }}
      >
        <Search className="h-4 w-4" />
        Search Rates
      </button>
    </div>
  );
}

/* =============== ACTIVE SHIPMENT ROW =============== */
function ShipmentRow({
  order,
  onClick,
}: {
  order: Order;
  onClick: () => void;
}) {
  const sc = statusColors[order.status];
  const borderColor =
    order.status === "Booked"
      ? "var(--info)"
      : order.status === "In Transit"
        ? "var(--warning)"
        : order.status === "Arrived"
          ? "#8B5CF6"
          : "var(--success)";

  return (
    <tr
      className="group cursor-pointer transition-all duration-200"
      style={{ borderLeft: `3px solid ${borderColor}` }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "var(--surface-table-hover)";
        e.currentTarget.style.transform = "translateY(-1px)";
        e.currentTarget.style.boxShadow = `0 4px 16px ${borderColor}20`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
      onClick={onClick}
    >
      <td
        className="px-4 py-3.5 text-xs font-medium"
        style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}
      >
        {order.id}
      </td>
      <td className="px-4 py-3.5">
        <div className="flex items-center gap-2">
          <span
            className="rounded-md px-1.5 py-0.5 text-[11px] font-medium"
            style={{
              background: "var(--secondary)",
              color: "var(--secondary-foreground)",
              fontFamily: "var(--font-mono)",
            }}
          >
            {order.originCode}
          </span>
          <ArrowRight className="h-3 w-3" style={{ color: "var(--muted-foreground)" }} />
          <span
            className="rounded-md px-1.5 py-0.5 text-[11px] font-medium"
            style={{
              background: "var(--secondary)",
              color: "var(--secondary-foreground)",
              fontFamily: "var(--font-mono)",
            }}
          >
            {order.destCode}
          </span>
        </div>
      </td>
      <td className="px-4 py-3.5">
        <span
          className="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium"
          style={{ background: sc.bg, color: sc.color }}
        >
          {order.status}
        </span>
      </td>
      <td
        className="hidden lg:table-cell px-4 py-3.5 text-xs"
        style={{ color: "var(--foreground)", fontFamily: "var(--font-mono)" }}
      >
        {order.containers}
      </td>
      <td
        className="px-4 py-3.5 text-xs font-medium"
        style={{ color: "var(--foreground)" }}
      >
        {order.eta}
      </td>
      <td className="px-4 py-3.5 text-right">
        <ChevronRight
          className="h-4 w-4 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1"
          style={{ color: "var(--muted-foreground)" }}
        />
      </td>
    </tr>
  );
}

/* =============== MOBILE SHIPMENT CARD =============== */
function ShipmentCard({ order, onClick }: { order: Order; onClick: () => void }) {
  const sc = statusColors[order.status];
  const borderColor =
    order.status === "Booked"
      ? "var(--info)"
      : order.status === "In Transit"
        ? "var(--warning)"
        : order.status === "Arrived"
          ? "#8B5CF6"
          : "var(--success)";

  return (
    <div
      className="rounded-xl p-4 cursor-pointer transition-all duration-200 hover:-translate-y-0.5"
      style={{
        background: "var(--card)",
        border: "1px solid var(--card-border)",
        borderLeft: `3px solid ${borderColor}`,
      }}
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-2">
        <span
          className="text-xs font-medium"
          style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}
        >
          {order.id}
        </span>
        <span
          className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium"
          style={{ background: sc.bg, color: sc.color }}
        >
          {order.status}
        </span>
      </div>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs font-medium" style={{ color: "var(--foreground)" }}>
          {order.originCode}
        </span>
        <ArrowRight className="h-3 w-3" style={{ color: "var(--muted-foreground)" }} />
        <span className="text-xs font-medium" style={{ color: "var(--foreground)" }}>
          {order.destCode}
        </span>
      </div>
      <div className="flex items-center gap-3 text-[11px]" style={{ color: "var(--muted-foreground)" }}>
        <span>{order.containers}</span>
        <span>ETA: {order.eta}</span>
      </div>
    </div>
  );
}

/* =============== MAIN DASHBOARD CONTENT =============== */
export function DashboardContent({ isEmpty }: { isEmpty: boolean }) {
  const router = useRouter();
  const { toasts, show, dismiss } = useToasts();
  const [trackInput, setTrackInput] = useState("");
  const [trackFocused, setTrackFocused] = useState(false);

  // Computed values
  const totalOrders = orders.length;
  const activeCount = activeOrders.length;
  const pendingDocs = documents.filter((d) => !d.verified).length;
  const nextEta = activeOrders
    .filter((o) => o.status !== "Arrived")
    .sort((a, b) => new Date(a.eta).getTime() - new Date(b.eta).getTime())[0];
  const nextEtaStr = nextEta ? nextEta.eta : "N/A";

  const handleTrack = () => {
    if (!trackInput.trim()) return;
    const found = findByBLOrContainer(trackInput);
    if (found) {
      show(`Found: ${found.id} -- Status: ${found.status}`, "success");
    } else {
      show("No shipment found for that BL or container number.", "error");
    }
    setTrackInput("");
  };

  const handleRowClick = (order: Order) => {
    show(`Navigate to order detail: ${order.id}`, "info");
  };

  const handleQuickAction = (section: string) => {
    const navigationMap: { [key: string]: string } = {
      "Search Rates": "/rates",
      "My Orders": "/orders",
      "Upload Document": "/documents",
    };
    
    const path = navigationMap[section];
    if (path) {
      router.push(path);
    }
  };

  if (isEmpty) {
    return (
      <>
        <ToastContainer toasts={toasts} onDismiss={dismiss} />
        <EmptyState onSearchRates={() => handleQuickAction("Search Rates")} />
      </>
    );
  }

  return (
    <>
      <ToastContainer toasts={toasts} onDismiss={dismiss} />

      {/* Welcome Header */}
      <div
        className="relative overflow-hidden rounded-2xl p-6 md:p-8 mb-6"
        style={{
          background: "var(--card)",
          border: "1px solid var(--card-border)",
        }}
      >
        <div className="relative z-10">
          <TypingGreeting />
          <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
            Saturday, February 14, 2026
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPICard
          title="Active Shipments"
          value={String(activeCount)}
          trend="+2 from last week"
          trendUp
          icon={Ship}
          accentColor="var(--info)"
          delay={0}
        />
        <KPICard
          title="Total Orders"
          value={String(totalOrders)}
          trend="+12.5% vs last month"
          trendUp
          icon={Package}
          accentColor="var(--success)"
          delay={80}
        />
        <KPICard
          title="Docs Pending"
          value={String(pendingDocs)}
          trend="-1 from yesterday"
          trendUp={false}
          icon={FileText}
          accentColor="var(--warning)"
          delay={160}
        />
        <KPICard
          title="Next ETA"
          value={nextEtaStr.replace(", 2026", "")}
          trend={nextEta ? nextEta.id : ""}
          trendUp
          icon={Clock}
          accentColor="#8B5CF6"
          delay={240}
        />
      </div>

      {/* Quick Track */}
      <div
        className="relative rounded-2xl p-4 md:p-5 mb-6 overflow-hidden"
        style={{
          background: "var(--card)",
          border: "1px solid var(--card-border)",
        }}
      >
        <h3
          className="text-sm font-semibold mb-3 uppercase tracking-wider"
          style={{ color: "var(--muted-foreground)" }}
        >
          Quick Track
        </h3>
        <div className="flex flex-col sm:flex-row gap-3">
          <div
            className="relative flex-1 transition-all duration-300"
            style={{
              boxShadow: trackFocused ? "0 0 0 2px var(--accent), 0 0 20px var(--glow-accent)" : "none",
              borderRadius: "var(--radius)",
            }}
          >
            <Search
              className="absolute left-3 top-1/2 h-4 w-4 transition-all duration-300"
              style={{
                color: trackFocused ? "var(--accent)" : "var(--muted-foreground)",
                transform: trackFocused ? "translateY(-50%) scale(1.1)" : "translateY(-50%)",
              }}
            />
            <input
              type="text"
              value={trackInput}
              onChange={(e) => setTrackInput(e.target.value)}
              onFocus={() => setTrackFocused(true)}
              onBlur={() => setTrackFocused(false)}
              onKeyDown={(e) => e.key === "Enter" && handleTrack()}
              placeholder="Enter BL or Container Number"
              className="w-full rounded-[var(--radius)] py-3 pl-10 pr-4 text-sm outline-none transition-all"
              style={{
                background: "var(--input)",
                border: "1px solid var(--input-border)",
                color: "var(--foreground)",
                fontFamily: "var(--font-mono)",
              }}
            />
          </div>
          <button
            onClick={handleTrack}
            className="flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-[0.97] shrink-0"
            style={{
              background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
              color: "var(--accent-foreground)",
              boxShadow: "0 4px 16px var(--glow-accent)",
            }}
          >
            Track
          </button>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {["BL-2026-00142", "MSKU5544332", "TCNU8877665"].map((hint) => (
            <button
              key={hint}
              className="rounded-full px-3 py-1 text-[11px] font-medium transition-all hover:scale-[1.03]"
              style={{
                background: "var(--secondary)",
                color: "var(--muted-foreground)",
                border: "1px solid var(--border)",
                fontFamily: "var(--font-mono)",
              }}
              onClick={() => {
                setTrackInput(hint);
                const found = findByBLOrContainer(hint);
                if (found) show(`Found: ${found.id} -- Status: ${found.status}`, "success");
              }}
            >
              {hint}
            </button>
          ))}
          <span className="text-[11px] self-center" style={{ color: "var(--muted-foreground)" }}>
            Try these
          </span>
        </div>
      </div>

      {/* Active Shipments */}
      <div
        className="rounded-2xl overflow-hidden mb-6"
        style={{ border: "1px solid var(--card-border)" }}
      >
        <div
          className="flex items-center justify-between px-4 md:px-5 py-4"
          style={{ background: "var(--glass-bg)", borderBottom: "1px solid var(--card-border)" }}
        >
          <h3
            className="text-sm md:text-base font-semibold"
            style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
          >
            Active Shipments
          </h3>
          <button
            className="flex items-center gap-1 text-xs font-medium transition-colors"
            style={{ color: "var(--accent)" }}
            onClick={() => handleQuickAction("My Orders")}
          >
            <span className="hidden sm:inline">View All</span>
            <span className="sm:hidden">All</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        {/* Desktop table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "var(--surface-card)" }}>
                <th className="px-4 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Order ID</th>
                <th className="px-4 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Route</th>
                <th className="px-4 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Status</th>
                <th className="hidden lg:table-cell px-4 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Containers</th>
                <th className="px-4 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>ETA</th>
                <th className="px-4 py-2.5 w-10" />
              </tr>
            </thead>
            <tbody>
              {activeOrders.map((order) => (
                <ShipmentRow
                  key={order.id}
                  order={order}
                  onClick={() => handleRowClick(order)}
                />
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden p-3 space-y-2">
          {activeOrders.map((order) => (
            <ShipmentCard
              key={order.id}
              order={order}
              onClick={() => handleRowClick(order)}
            />
          ))}
        </div>
      </div>

      {/* Recent Documents */}
      <div
        className="rounded-2xl p-5 mb-6"
        style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}
      >
        <h3
          className="text-base font-semibold mb-4"
          style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
        >
          Recent Documents
        </h3>
        <div className="space-y-2">
          {documents.slice(0, 5).map((doc, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-xl px-4 py-3 transition-all hover:translate-x-0.5 cursor-pointer"
              style={{ background: "transparent" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-table-hover)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                style={{ background: "var(--secondary)", color: "var(--accent)" }}
              >
                <FileText className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p
                  className="text-sm font-medium truncate"
                  style={{ color: "var(--foreground)" }}
                >
                  {doc.fileName}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span
                    className="rounded-md px-1.5 py-0.5 text-[10px] font-medium"
                    style={{
                      background: "var(--surface-selected)",
                      color: "var(--accent)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {doc.orderId}
                  </span>
                  <span
                    className="rounded-md px-1.5 py-0.5 text-[10px] font-medium"
                    style={{
                      background: doc.type === "Bill of Lading" ? "var(--info-bg)" : "var(--secondary)",
                      color: doc.type === "Bill of Lading" ? "var(--info-foreground)" : "var(--muted-foreground)",
                    }}
                  >
                    {doc.type}
                  </span>
                </div>
              </div>
              <div className="shrink-0">
                {doc.verified ? (
                  <span className="flex items-center gap-1 text-[11px] font-medium" style={{ color: "var(--success)" }}>
                    <CheckCircle2 className="h-3.5 w-3.5" /> Verified
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-[11px] font-medium" style={{ color: "var(--warning)" }}>
                    <Timer className="h-3.5 w-3.5" /> Pending
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3">
        <button
          data-nav-id="search-rates-action"
          onClick={() => handleQuickAction("Search Rates")}
          className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-[0.97]"
          style={{
            background: "linear-gradient(135deg, var(--cta), var(--cta-dark))",
            color: "var(--cta-foreground)",
            boxShadow: "0 4px 16px var(--glow-cta)",
          }}
        >
          <Search className="h-4 w-4" />
          Search Rates
        </button>
        <button
          onClick={() => handleQuickAction("My Orders")}
          className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-[0.97]"
          style={{
            background: "var(--secondary)",
            color: "var(--secondary-foreground)",
            border: "1px solid var(--border)",
          }}
        >
          <Package className="h-4 w-4" />
          View All Orders
        </button>
        <button
          onClick={() => handleQuickAction("Upload Document")}
          className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-[0.97]"
          style={{
            background: "transparent",
            color: "var(--foreground)",
            border: "1px solid var(--border)",
          }}
        >
          <Upload className="h-4 w-4" />
          Upload Document
        </button>
      </div>
    </>
  );
}
