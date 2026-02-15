"use client";

import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import {
  Search,
  Ship,
  ArrowRight,
  Check,
  Clock,
  Calendar,
  Package,
  Compass,
  Share2,
  Copy,
  UserPlus,
  X,
  Anchor,
  MapPin,
} from "lucide-react";
import { CustomerHeader } from "@/components/voltuswave/customer-header";
import {
  SHIPMENTS,
  findShipment,
  daysRemaining,
  milestoneProgress,
  type Shipment,
  type TrackingMilestone,
} from "@/lib/tracking-data";

/* ──────────────────── SEARCH BAR ──────────────────── */

function TrackingSearch({
  onSearch,
  isLoading,
}: {
  onSearch: (q: string) => void;
  isLoading: boolean;
}) {
  const [query, setQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([
    "BL-2026-00142",
    "TCNU8877665",
    "BL-2026-00150",
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const [contracted, setContracted] = useState(false);

  const handleSubmit = (q?: string) => {
    const searchQuery = q ?? query;
    if (!searchQuery.trim()) return;
    setContracted(true);
    setTimeout(() => setContracted(false), 900);
    onSearch(searchQuery.trim());
    setRecentSearches((prev) => {
      const filtered = prev.filter((s) => s !== searchQuery.trim());
      return [searchQuery.trim(), ...filtered].slice(0, 3);
    });
  };

  const handlePillClick = (val: string) => {
    setQuery(val);
    handleSubmit(val);
  };

  return (
    <div className="w-full max-w-[600px] mx-auto">
      {/* Search input */}
      <div
        className="relative flex items-center overflow-hidden rounded-2xl transition-all duration-300"
        style={{
          background: "var(--glass-bg)",
          backdropFilter: "blur(16px)",
          border: "1px solid var(--glass-border)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
          transform: contracted ? "scaleX(0.97)" : "scaleX(1)",
        }}
      >
        <div className="flex items-center pl-5">
          <Search
            className="h-5 w-5 transition-colors"
            style={{ color: "var(--muted-foreground)" }}
          />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="Enter BL or Container Number"
          className="flex-1 bg-transparent px-4 py-4 text-[15px] font-medium outline-none placeholder:font-normal"
          style={{
            color: "var(--foreground)",
            fontFamily: "var(--font-mono)",
          }}
        />
        <button
          onClick={() => handleSubmit()}
          disabled={isLoading || !query.trim()}
          className="mr-2 flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100"
          style={{
            background:
              "linear-gradient(135deg, var(--accent), var(--accent-dark))",
            color: "var(--accent-foreground)",
            boxShadow: "0 2px 12px var(--glow-accent)",
          }}
        >
          {isLoading ? (
            <span
              className="h-4 w-4 animate-spin rounded-full border-2 border-current"
              style={{ borderTopColor: "transparent" }}
            />
          ) : (
            <>
              <Search className="h-3.5 w-3.5" />
              Track
            </>
          )}
        </button>
      </div>

      {/* Recent searches */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span
          className="text-xs font-medium"
          style={{ color: "var(--muted-foreground)" }}
        >
          Recent:
        </span>
        {recentSearches.map((s) => (
          <button
            key={s}
            onClick={() => handlePillClick(s)}
            className="rounded-full px-3 py-1.5 text-xs font-mono font-medium transition-all hover:scale-[1.03]"
            style={{
              background: "var(--secondary)",
              color: "var(--foreground)",
              border: "1px solid var(--border)",
            }}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ──────────────────── SKELETON LOADING ──────────────────── */

function TrackingSkeleton() {
  return (
    <div className="w-full max-w-[800px] mx-auto space-y-6 mt-10">
      {/* Summary card skeleton */}
      <div
        className="rounded-2xl p-6"
        style={{
          background: "var(--card)",
          border: "1px solid var(--card-border)",
        }}
      >
        <div className="flex items-center gap-4">
          <div
            className="h-8 w-28 rounded-lg animate-skeleton-shimmer"
          />
          <div
            className="h-3 w-16 rounded animate-skeleton-shimmer"
          />
          <div
            className="h-8 w-28 rounded-lg animate-skeleton-shimmer"
          />
        </div>
        <div className="mt-4 flex gap-4">
          <div
            className="h-6 w-20 rounded animate-skeleton-shimmer"
          />
          <div
            className="h-6 w-24 rounded animate-skeleton-shimmer"
          />
          <div
            className="h-6 w-16 rounded animate-skeleton-shimmer"
          />
        </div>
      </div>

      {/* ETA card skeleton */}
      <div
        className="h-24 rounded-2xl animate-skeleton-shimmer"
      />

      {/* Timeline skeleton */}
      <div className="relative pl-10 space-y-6">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-start gap-4">
            <div
              className="h-6 w-6 shrink-0 rounded-full animate-skeleton-shimmer"
            />
            <div className="flex-1 space-y-2">
              <div
                className="h-4 w-24 rounded animate-skeleton-shimmer"
              />
              <div
                className="h-16 rounded-xl animate-skeleton-shimmer"
              />
            </div>
          </div>
        ))}
        {/* Connecting line */}
        <div
          className="absolute left-[22px] top-3 bottom-3 w-[2px] animate-skeleton-shimmer"
        />
      </div>
    </div>
  );
}

/* ──────────────────── NOT FOUND ──────────────────── */

function TrackingNotFound({ query }: { query: string }) {
  return (
    <div className="w-full max-w-[500px] mx-auto mt-16 flex flex-col items-center text-center">
      {/* Animated compass */}
      <div
        className="mb-6 flex h-24 w-24 items-center justify-center rounded-full"
        style={{
          background: "var(--surface-card)",
          border: "1px solid var(--card-border)",
        }}
      >
        <Compass
          className="h-12 w-12 animate-compass"
          style={{ color: "var(--muted-foreground)" }}
        />
      </div>
      <h2
        className="mb-2 text-xl font-bold"
        style={{
          fontFamily: "var(--font-heading)",
          color: "var(--foreground)",
        }}
      >
        No Shipment Found
      </h2>
      <p
        className="mb-1 text-sm"
        style={{ color: "var(--muted-foreground)" }}
      >
        We couldn{"'"}t find a shipment matching{" "}
        <span
          className="font-mono font-semibold"
          style={{ color: "var(--foreground)" }}
        >
          {query}
        </span>
      </p>
      <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
        Double-check your BL number or container ID and try again. Format
        example: BL-2026-XXXXX or MSKU1234567
      </p>
    </div>
  );
}

/* ──────────────────── ROUTE VISUALIZATION ──────────────────── */

function RouteVisualization({
  shipment,
}: {
  shipment: Shipment;
}) {
  const progress = milestoneProgress(shipment.milestones);

  return (
    <div className="flex items-center gap-3 py-2">
      {/* Origin */}
      <div className="flex flex-col items-center gap-1 shrink-0">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-full"
          style={{
            background: "var(--accent)",
            boxShadow: "0 0 12px var(--glow-accent)",
          }}
        >
          <Anchor className="h-5 w-5" style={{ color: "var(--accent-foreground)" }} />
        </div>
        <span
          className="text-xs font-semibold"
          style={{ color: "var(--foreground)" }}
        >
          {shipment.originCode}
        </span>
        <span
          className="text-[10px] max-w-[80px] text-center leading-tight"
          style={{ color: "var(--muted-foreground)" }}
        >
          {shipment.origin}
        </span>
      </div>

      {/* Route line */}
      <div className="relative flex-1 h-10 flex items-center">
        <svg className="w-full h-4 overflow-visible" preserveAspectRatio="none">
          {/* Background dashed line */}
          <line
            x1="0"
            y1="8"
            x2="100%"
            y2="8"
            stroke="var(--border)"
            strokeWidth="2"
            strokeDasharray="6 4"
            className="animate-route-dash"
          />
          {/* Progress filled line */}
          <line
            x1="0"
            y1="8"
            x2={`${progress}%`}
            y2="8"
            stroke="var(--accent)"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        {/* Ship icon on the line */}
        <div
          className="absolute top-1/2 -translate-y-1/2 transition-all duration-700"
          style={{ left: `calc(${Math.min(progress, 95)}% - 10px)` }}
        >
          <Ship
            className="h-5 w-5"
            style={{
              color: "var(--accent)",
              filter: `drop-shadow(0 0 6px var(--glow-accent))`,
            }}
          />
        </div>
      </div>

      {/* Destination */}
      <div className="flex flex-col items-center gap-1 shrink-0">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-full"
          style={{
            background:
              progress >= 75
                ? "var(--accent)"
                : "var(--secondary)",
            border:
              progress >= 75
                ? "none"
                : "2px dashed var(--muted-foreground)",
            boxShadow:
              progress >= 75
                ? "0 0 12px var(--glow-accent)"
                : "none",
          }}
        >
          <MapPin
            className="h-5 w-5"
            style={{
              color:
                progress >= 75
                  ? "var(--accent-foreground)"
                  : "var(--muted-foreground)",
            }}
          />
        </div>
        <span
          className="text-xs font-semibold"
          style={{ color: "var(--foreground)" }}
        >
          {shipment.destinationCode}
        </span>
        <span
          className="text-[10px] max-w-[80px] text-center leading-tight"
          style={{ color: "var(--muted-foreground)" }}
        >
          {shipment.destination}
        </span>
      </div>
    </div>
  );
}

/* ──────────────────── ETA CARD ──────────────────── */

function EtaCard({ shipment }: { shipment: Shipment }) {
  const days = daysRemaining(shipment.etaDate);
  const progress = milestoneProgress(shipment.milestones);
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div
      className="relative overflow-hidden rounded-2xl p-5 flex items-center gap-6"
      style={{
        background:
          "linear-gradient(135deg, var(--accent), var(--accent-dark))",
        boxShadow: "0 8px 32px var(--glow-accent)",
      }}
    >
      {/* Noise */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.05,
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'1\'/%3E%3C/svg%3E")',
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      {/* Progress ring */}
      <div className="relative h-[100px] w-[100px] shrink-0">
        <svg
          className="h-full w-full -rotate-90"
          viewBox="0 0 100 100"
        >
          {/* Background ring */}
          <circle
            cx="50"
            cy="50"
            r="40"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="6"
            fill="none"
          />
          {/* Progress ring */}
          <circle
            cx="50"
            cy="50"
            r="40"
            stroke="var(--accent-foreground)"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{
              transition: "stroke-dashoffset 1s ease-out",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="text-2xl font-bold"
            style={{
              color: "var(--accent-foreground)",
              fontFamily: "var(--font-heading)",
            }}
          >
            {progress}%
          </span>
        </div>
      </div>

      {/* ETA info */}
      <div className="relative z-10 flex-1">
        <p
          className="text-xs font-medium uppercase tracking-wider mb-1"
          style={{ color: "rgba(255,255,255,0.7)" }}
        >
          Estimated Arrival
        </p>
        <p
          className="text-2xl font-bold md:text-3xl"
          style={{
            color: "var(--accent-foreground)",
            fontFamily: "var(--font-heading)",
          }}
        >
          {shipment.eta}
        </p>
        <div className="mt-2 flex items-center gap-2">
          <Clock
            className="h-4 w-4"
            style={{ color: "rgba(255,255,255,0.8)" }}
          />
          <span
            className="text-sm font-semibold"
            style={{ color: "var(--accent-foreground)" }}
          >
            {days === 0
              ? "Arrived today"
              : `${days} day${days !== 1 ? "s" : ""} remaining`}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────── TIMELINE ──────────────────── */

function TrackingTimeline({
  milestones,
  visible,
}: {
  milestones: TrackingMilestone[];
  visible: boolean;
}) {
  return (
    <div className="relative pl-10 md:pl-12">
      {milestones.map((m, i) => {
        const isLast = i === milestones.length - 1;
        const isCompleted = m.status === "completed";
        const isActive = m.status === "active";
        const isPending = m.status === "pending";

        return (
          <div
            key={`${m.label}-${i}`}
            className="relative pb-10 last:pb-0"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(16px)",
              transition: `opacity 0.5s ease ${i * 0.15}s, transform 0.5s ease ${i * 0.15}s`,
            }}
          >
            {/* Connecting line */}
            {!isLast && (
              <div
                className="absolute left-[-24px] md:left-[-28px] top-[36px] w-[3px]"
                style={{
                  height: "calc(100% - 20px)",
                  background: isCompleted
                    ? "linear-gradient(to bottom, var(--accent), var(--accent-dark))"
                    : "transparent",
                  backgroundImage: isPending || isActive
                    ? "repeating-linear-gradient(to bottom, var(--muted-foreground) 0, var(--muted-foreground) 4px, transparent 4px, transparent 10px)"
                    : "none",
                  opacity: isPending ? 0.3 : 1,
                  borderRadius: "2px",
                }}
              />
            )}

            {/* Circle */}
            <div
              className="absolute left-[-33px] md:left-[-37px] top-[6px] flex items-center justify-center"
              style={{
                width: isActive ? "24px" : "20px",
                height: isActive ? "24px" : "20px",
              }}
            >
              {/* Active pulse rings */}
              {isActive && (
                <>
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{
                      border: "2px solid var(--accent)",
                      animation:
                        "tracking-pulse-ring-1 2s ease-out infinite",
                    }}
                  />
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{
                      border: "1.5px solid var(--accent)",
                      animation:
                        "tracking-pulse-ring-2 2s ease-out infinite 0.5s",
                    }}
                  />
                </>
              )}
              <div
                className="relative z-10 flex items-center justify-center rounded-full"
                style={{
                  width: isActive ? "24px" : "20px",
                  height: isActive ? "24px" : "20px",
                  background: isCompleted
                    ? "var(--accent)"
                    : isActive
                      ? "linear-gradient(135deg, var(--accent), var(--accent-dark))"
                      : "transparent",
                  border: isPending
                    ? "2px solid var(--muted-foreground)"
                    : "none",
                  boxShadow: isActive
                    ? "0 0 16px var(--glow-accent)"
                    : isCompleted
                      ? "0 0 8px var(--glow-accent)"
                      : "none",
                  opacity: isPending ? 0.4 : 1,
                }}
              >
                {isCompleted && (
                  <Check
                    className="h-3 w-3"
                    style={{ color: "var(--accent-foreground)" }}
                  />
                )}
                {isActive && (
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: "var(--accent-foreground)" }}
                  />
                )}
              </div>
            </div>

            {/* Info card */}
            <div
              className="ml-3 md:ml-4 rounded-xl px-5 py-4 backdrop-blur-sm"
              style={{
                background: isActive
                  ? "var(--surface-selected)"
                  : "var(--surface-card)",
                border: `1px solid ${
                  isActive ? "var(--accent)" : "var(--card-border)"
                }`,
                boxShadow: isActive
                  ? "0 0 20px var(--glow-accent)"
                  : "none",
                opacity: isPending ? 0.5 : 1,
              }}
            >
              <div className="flex items-center gap-3 mb-1.5">
                <span
                  className="text-sm font-bold"
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: isActive
                      ? "var(--accent)"
                      : "var(--foreground)",
                  }}
                >
                  {m.label}
                </span>
                <span
                  className="flex items-center gap-1 text-[11px] font-mono"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  <Calendar className="h-3 w-3" />
                  {m.date}
                </span>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--foreground)" }}
              >
                {m.description}
              </p>
              {m.notes && (
                <p
                  className="mt-1.5 text-xs font-mono leading-relaxed"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {m.notes}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ──────────────────── CONTAINER TABS ──────────────────── */

function ContainerTabs({
  shipment,
  activeContainer,
  onSelect,
}: {
  shipment: Shipment;
  activeContainer: number;
  onSelect: (i: number) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Package className="h-4 w-4" style={{ color: "var(--muted-foreground)" }} />
      <span className="text-xs font-medium" style={{ color: "var(--muted-foreground)" }}>
        Containers:
      </span>
      {shipment.containers.map((c, i) => (
        <button
          key={c.id}
          onClick={() => onSelect(i)}
          className="relative rounded-full px-3 py-1.5 text-xs font-mono font-medium transition-all"
          style={{
            background:
              activeContainer === i
                ? "var(--surface-selected)"
                : "var(--secondary)",
            color:
              activeContainer === i
                ? "var(--accent)"
                : "var(--foreground)",
            border: `1px solid ${
              activeContainer === i ? "var(--accent)" : "var(--border)"
            }`,
          }}
        >
          {c.id}
          <span
            className="ml-1.5 rounded-sm px-1 py-0.5 text-[9px] font-semibold"
            style={{
              background:
                activeContainer === i
                  ? "var(--accent)"
                  : "var(--muted)",
              color:
                activeContainer === i
                  ? "var(--accent-foreground)"
                  : "var(--muted-foreground)",
            }}
          >
            {c.type}
          </span>
          {activeContainer === i && (
            <span
              className="absolute -bottom-[3px] left-1/2 -translate-x-1/2 h-[2px] w-8 rounded-full"
              style={{ background: "var(--accent)" }}
            />
          )}
        </button>
      ))}
    </div>
  );
}

/* ──────────────────── SHARE TOAST ──────────────────── */

function ShareToast({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (visible) {
      const t = setTimeout(onClose, 3000);
      return () => clearTimeout(t);
    }
  }, [visible, onClose]);

  if (!visible) return null;
  return (
    <div className="fixed top-16 right-4 z-[60]">
      <div
        className="animate-toast-enter flex items-center gap-3 rounded-xl px-4 py-3 backdrop-blur-xl"
        style={{
          background: "var(--card)",
          border: "1px solid var(--card-border)",
          boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
        }}
      >
        <div
          className="flex h-8 w-8 items-center justify-center rounded-full"
          style={{ background: "var(--success-bg)" }}
        >
          <Copy className="h-4 w-4" style={{ color: "var(--success)" }} />
        </div>
        <div>
          <p
            className="text-sm font-semibold"
            style={{ color: "var(--foreground)" }}
          >
            Link Copied!
          </p>
          <p
            className="text-xs"
            style={{ color: "var(--muted-foreground)" }}
          >
            Tracking link copied to clipboard
          </p>
        </div>
        <button
          onClick={onClose}
          className="ml-2 rounded-md p-1"
          style={{ color: "var(--muted-foreground)" }}
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

/* ──────────────────── STATUS BADGE ──────────────────── */

function StatusBadge({ status }: { status: Shipment["status"] }) {
  const config: Record<
    Shipment["status"],
    { bg: string; fg: string; dot: string }
  > = {
    Booked: {
      bg: "var(--info-bg)",
      fg: "var(--info-foreground)",
      dot: "var(--info)",
    },
    "In Transit": {
      bg: "var(--warning-bg)",
      fg: "var(--warning-foreground)",
      dot: "var(--warning)",
    },
    Arrived: {
      bg: "var(--success-bg)",
      fg: "var(--success-foreground)",
      dot: "var(--success)",
    },
    Delivered: {
      bg: "var(--success-bg)",
      fg: "var(--success-foreground)",
      dot: "var(--success)",
    },
  };
  const c = config[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
      style={{ background: c.bg, color: c.fg }}
    >
      <span
        className="h-2 w-2 rounded-full animate-pulse"
        style={{ background: c.dot }}
      />
      {status}
    </span>
  );
}

/* ──────────────────── TRACKING RESULT ──────────────────── */

function TrackingResult({ shipment }: { shipment: Shipment }) {
  const [activeContainer, setActiveContainer] = useState(0);
  const [showToast, setShowToast] = useState(false);
  const [timelineVisible, setTimelineVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setTimelineVisible(true), 200);
    return () => clearTimeout(t);
  }, []);

  const handleShare = useCallback(() => {
    const url = `${typeof window !== "undefined" ? window.location.origin : ""}/tracking?bl=${shipment.bl}`;
    navigator.clipboard.writeText(url).then(() => setShowToast(true));
  }, [shipment.bl]);

  return (
    <div className="w-full max-w-[800px] mx-auto mt-10 space-y-6">
      <ShareToast
        visible={showToast}
        onClose={() => setShowToast(false)}
      />

      {/* Order summary card */}
      <div
        className="rounded-2xl p-6"
        style={{
          background: "var(--card)",
          border: "1px solid var(--card-border)",
          backdropFilter: "blur(12px)",
        }}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <span
              className="text-sm font-bold font-mono"
              style={{ color: "var(--accent)" }}
            >
              {shipment.orderId}
            </span>
            <span
              className="text-xs font-mono"
              style={{ color: "var(--muted-foreground)" }}
            >
              BL: {shipment.bl}
            </span>
          </div>
          <StatusBadge status={shipment.status} />
        </div>

        {/* Route visualization */}
        <RouteVisualization shipment={shipment} />

        {/* Info row */}
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
          <span
            className="flex items-center gap-1.5"
            style={{ color: "var(--muted-foreground)" }}
          >
            <Package className="h-3.5 w-3.5" />
            {shipment.containerSummary}
          </span>
          <span
            className="flex items-center gap-1.5"
            style={{ color: "var(--muted-foreground)" }}
          >
            <Calendar className="h-3.5 w-3.5" />
            ETA: {shipment.eta}
          </span>
        </div>
      </div>

      {/* Container tabs */}
      <ContainerTabs
        shipment={shipment}
        activeContainer={activeContainer}
        onSelect={setActiveContainer}
      />

      {/* ETA card */}
      <EtaCard shipment={shipment} />

      {/* Timeline section */}
      <div>
        <h3
          className="mb-5 text-lg font-bold flex items-center gap-2"
          style={{
            fontFamily: "var(--font-heading)",
            color: "var(--foreground)",
          }}
        >
          <Clock className="h-5 w-5" style={{ color: "var(--accent)" }} />
          Shipment Timeline
        </h3>
        <TrackingTimeline
          milestones={shipment.milestones}
          visible={timelineVisible}
        />
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap items-center gap-3 pt-4">
        <button
          onClick={handleShare}
          className="flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all hover:scale-[1.02]"
          style={{
            background: "var(--glass-bg)",
            backdropFilter: "blur(12px)",
            border: "1px solid var(--glass-border)",
            color: "var(--foreground)",
          }}
        >
          <Share2 className="h-4 w-4" style={{ color: "var(--accent)" }} />
          Share Tracking Link
        </button>
        <a
          href="/auth"
          className="flex items-center gap-2 text-sm font-medium transition-colors"
          style={{ color: "var(--accent)" }}
        >
          <UserPlus className="h-4 w-4" />
          Create an account for full access
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

/* ──────────────────── MAIN EXPORT ──────────────────── */

type ViewState = "idle" | "loading" | "found" | "not-found";

export function TrackingPage() {
  const [viewState, setViewState] = useState<ViewState>("idle");
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [lastQuery, setLastQuery] = useState("");

  const handleSearch = useCallback((query: string) => {
    setViewState("loading");
    setLastQuery(query);

    // Simulate 800ms network delay
    setTimeout(() => {
      const found = findShipment(query);
      if (found) {
        setShipment(found);
        setViewState("found");
      } else {
        setShipment(null);
        setViewState("not-found");
      }
    }, 800);
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "var(--background)" }}
    >
      <CustomerHeader />

      {/* Hero area */}
      <div className="flex flex-col items-center px-5 pt-20 pb-6 md:pt-24">
        <div
          className="mb-2 flex h-14 w-14 items-center justify-center rounded-2xl"
          style={{
            background:
              "linear-gradient(135deg, var(--accent), var(--accent-dark))",
            boxShadow: "0 0 24px var(--glow-accent)",
          }}
        >
          <Ship
            className="h-7 w-7"
            style={{ color: "var(--accent-foreground)" }}
          />
        </div>
        <h1
          className="mb-2 text-2xl font-bold md:text-3xl text-center text-balance"
          style={{
            fontFamily: "var(--font-heading)",
            color: "var(--foreground)",
          }}
        >
          Track Your Shipment
        </h1>
        <p
          className="mb-8 max-w-md text-center text-sm leading-relaxed"
          style={{ color: "var(--muted-foreground)" }}
        >
          Enter your Bill of Lading number or container ID below to get
          real-time updates on your shipment.
        </p>

        <TrackingSearch
          onSearch={handleSearch}
          isLoading={viewState === "loading"}
        />
      </div>

      {/* Results area */}
      <div className="flex-1 px-5 pb-16">
        {viewState === "loading" && <TrackingSkeleton />}
        {viewState === "found" && shipment && (
          <TrackingResult shipment={shipment} />
        )}
        {viewState === "not-found" && (
          <TrackingNotFound query={lastQuery} />
        )}
      </div>

      {/* Footer */}
      <footer
        className="px-5 py-6 text-center"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        <p
          className="text-xs"
          style={{ color: "var(--muted-foreground)" }}
        >
          Voltuswave Tracking v2.0 — Real-time shipment visibility for
          NVOCC freight
        </p>
      </footer>
    </div>
  );
}
