"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  Search,
  MapPin,
  Ship,
  Calendar,
  Package,
  Clock,
  Share2,
  FileText,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Compass,
  Copy,
  ChevronRight,
  Box,
  Anchor,
} from "lucide-react";
import { fullOrders, type FullOrder, orderStatusColors } from "@/lib/orders-data";

/* ======== helper ======== */
function daysUntil(date: string) {
  const d = new Date(date);
  const now = new Date("2026-02-14");
  return Math.max(0, Math.ceil((d.getTime() - now.getTime()) / 86400000));
}

/* ======== toast ======== */
function MiniToast({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2800);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div
      className="fixed bottom-24 right-6 z-[60] flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium animate-toast-enter"
      style={{
        background: "var(--glass-bg)",
        backdropFilter: "blur(16px)",
        border: "1px solid var(--glass-border)",
        color: "var(--foreground)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
      }}
    >
      <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: "var(--success)" }} />
      {message}
    </div>
  );
}

/* ======== main ======== */
interface Props {
  onSwitchToDocuments?: () => void;
}

export function PortalTracking({ onSwitchToDocuments }: Props) {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<FullOrder | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeContainer, setActiveContainer] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const recentSearches = ["BL-2026-00183", "MSKU1234567", "BL-2026-00175"];

  const doSearch = useCallback((q: string) => {
    const trimmed = q.trim().toUpperCase();
    if (!trimmed) return;
    setLoading(true);
    setResult(null);
    setNotFound(false);
    setActiveContainer(0);

    setTimeout(() => {
      const found = fullOrders.find(
        (o) =>
          o.bl_numbers.some((b) => b.toUpperCase() === trimmed) ||
          o.containers.some((c) => c.toUpperCase() === trimmed)
      );
      if (found) {
        setResult(found);
        setNotFound(false);
      } else {
        setNotFound(true);
      }
      setLoading(false);
    }, 800);
  }, []);

  const handleSearch = () => doSearch(query);
  const handlePill = (v: string) => {
    setQuery(v);
    doSearch(v);
  };

  /* ---- status timeline state map ---- */
  const timelineStages = ["Booked", "In Transit", "Arrived", "Delivered"];
  const getStageState = (stage: string, order: FullOrder) => {
    const completedStatuses = order.status_history.map((h) => h.status);
    if (order.status === "Cancelled") {
      if (completedStatuses.includes(stage)) return "completed";
      if (stage === "Cancelled") return "active";
      return "pending";
    }
    const stageIdx = timelineStages.indexOf(stage);
    const currentIdx = timelineStages.indexOf(order.status);
    if (stageIdx < currentIdx) return "completed";
    if (stageIdx === currentIdx) return "active";
    return "pending";
  };

  const getHistoryForStage = (stage: string, order: FullOrder) => {
    return order.status_history.find((h) => h.status === stage);
  };

  return (
    <div className="space-y-6">
      {/* Search section */}
      <div
        className="rounded-2xl p-6"
        style={{
          background: "var(--card)",
          border: "1px solid var(--card-border)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
        }}
      >
        <h2
          className="text-lg font-bold mb-1"
          style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
        >
          Track Shipment
        </h2>
        <p className="text-sm mb-4" style={{ color: "var(--muted-foreground)" }}>
          Enter your BL Number or Container Number to track your shipment
        </p>

        {/* Input row */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search
              className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors"
              style={{ color: "var(--muted-foreground)" }}
            />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Enter BL Number or Container Number"
              className="w-full rounded-xl py-3 pl-10 pr-4 text-sm font-medium outline-none transition-all duration-300"
              style={{
                background: "var(--input)",
                border: "1.5px solid var(--input-border)",
                color: "var(--foreground)",
                fontFamily: "var(--font-mono)",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.boxShadow = "0 0 0 3px var(--glow-accent)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "var(--input-border)";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>
          <button
            onClick={handleSearch}
            disabled={loading}
            className="rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-200"
            style={{
              background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
              color: "var(--accent-foreground)",
              boxShadow: "0 4px 16px var(--glow-accent)",
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span
                  className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin"
                />
                Tracking...
              </span>
            ) : (
              "Track"
            )}
          </button>
        </div>

        {/* Recent searches */}
        <div className="mt-3 flex items-center gap-2 flex-wrap">
          <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>
            Recent:
          </span>
          {recentSearches.map((s) => (
            <button
              key={s}
              onClick={() => handlePill(s)}
              className="rounded-full px-3 py-1 text-xs font-mono font-medium transition-all duration-200"
              style={{
                background: "var(--secondary)",
                color: "var(--foreground)",
                border: "1px solid var(--border)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--surface-selected)";
                e.currentTarget.style.borderColor = "var(--accent)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "var(--secondary)";
                e.currentTarget.style.borderColor = "var(--border)";
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Loading skeleton */}
      {loading && (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-20 rounded-xl animate-skeleton-shimmer"
              style={{ opacity: 1 - i * 0.15 }}
            />
          ))}
        </div>
      )}

      {/* Not found */}
      {notFound && !loading && (
        <div
          className="rounded-2xl p-10 text-center"
          style={{
            background: "var(--card)",
            border: "1px solid var(--card-border)",
          }}
        >
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full" style={{ background: "var(--secondary)" }}>
            <Compass className="h-8 w-8 animate-compass" style={{ color: "var(--muted-foreground)" }} />
          </div>
          <h3 className="text-base font-bold" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>
            No Shipment Found
          </h3>
          <p className="mt-1.5 text-sm" style={{ color: "var(--muted-foreground)" }}>
            {"We couldn't find a shipment matching \""}{query}{"\""}. Please verify the BL or Container number and try again.
          </p>
        </div>
      )}

      {/* Result */}
      {result && !loading && (
        <div className="space-y-5 animate-tab-slide">
          {/* Order summary card */}
          <div
            className="rounded-2xl p-5"
            style={{
              background: "var(--card)",
              border: "1px solid var(--card-border)",
              boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
            }}
          >
            <div className="flex items-start justify-between flex-wrap gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <button
                    onClick={() => setToast("Navigate to order " + result.order_id)}
                    className="text-sm font-bold font-mono transition-colors"
                    style={{ color: "var(--accent)" }}
                  >
                    {result.order_id}
                  </button>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                    style={{
                      background: orderStatusColors[result.status].bg,
                      color: orderStatusColors[result.status].color,
                      border: `1px solid ${orderStatusColors[result.status].border}`,
                    }}
                  >
                    {result.status}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm" style={{ color: "var(--foreground)" }}>
                  <MapPin className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                  <span className="font-medium">{result.origin} ({result.origin_code})</span>
                  <ChevronRight className="h-3 w-3" style={{ color: "var(--muted-foreground)" }} />
                  <span className="font-medium">{result.destination} ({result.destination_code})</span>
                </div>
              </div>
              <div className="flex gap-4 text-xs" style={{ color: "var(--muted-foreground)" }}>
                <div className="flex items-center gap-1.5">
                  <Box className="h-3.5 w-3.5" />
                  <span>{result.container_count}x {result.container_type}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{result.loading_date}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Container tabs */}
          {result.containers.length > 1 && (
            <div className="flex items-center gap-1.5 flex-wrap">
              {result.containers.map((c, i) => (
                <button
                  key={c}
                  onClick={() => setActiveContainer(i)}
                  className="relative rounded-lg px-3 py-1.5 text-xs font-mono font-medium transition-all duration-200"
                  style={{
                    background: activeContainer === i ? "var(--surface-selected)" : "var(--secondary)",
                    color: activeContainer === i ? "var(--accent)" : "var(--muted-foreground)",
                    border: activeContainer === i ? "1px solid var(--accent)" : "1px solid var(--border)",
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          {/* ETA card */}
          {result.status !== "Delivered" && result.status !== "Cancelled" && (
            <div
              className="rounded-2xl p-5"
              style={{
                background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                color: "var(--accent-foreground)",
                boxShadow: "0 4px 24px var(--glow-accent)",
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-xs font-medium" style={{ opacity: 0.8 }}>
                    Estimated Arrival
                  </p>
                  <p className="text-2xl font-bold font-mono">{result.eta}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" style={{ opacity: 0.8 }} />
                    <span className="text-3xl font-extrabold font-mono">{daysUntil(result.eta)}</span>
                  </div>
                  <p className="text-xs font-medium" style={{ opacity: 0.8 }}>
                    days remaining
                  </p>
                </div>
              </div>
              {/* Progress bar */}
              <div className="h-2 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }}>
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${Math.min(100, Math.max(5, 100 - (daysUntil(result.eta) / 30) * 100))}%`,
                    background: "rgba(255,255,255,0.8)",
                    boxShadow: "0 0 8px rgba(255,255,255,0.4)",
                  }}
                />
              </div>
            </div>
          )}

          {/* Premium vertical timeline */}
          <div
            className="rounded-2xl p-6"
            style={{
              background: "var(--card)",
              border: "1px solid var(--card-border)",
              boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
            }}
          >
            <h3
              className="text-sm font-bold mb-5"
              style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
            >
              Shipment Timeline
            </h3>

            <div className="relative">
              {timelineStages.map((stage, idx) => {
                const state = getStageState(stage, result);
                const entry = getHistoryForStage(stage, result);
                const isLast = idx === timelineStages.length - 1;

                return (
                  <div key={stage} className="relative flex gap-4 pb-7 last:pb-0" style={{ animationDelay: `${idx * 100}ms` }}>
                    {/* Vertical line */}
                    {!isLast && (
                      <div
                        className="absolute left-[15px] top-[32px] w-[2px]"
                        style={{
                          height: "calc(100% - 24px)",
                          background:
                            state === "completed"
                              ? "linear-gradient(180deg, var(--success), var(--success))"
                              : state === "active"
                              ? "linear-gradient(180deg, var(--accent), var(--border))"
                              : "var(--border)",
                          borderStyle: state === "pending" ? "dashed" : "solid",
                        }}
                      />
                    )}

                    {/* Node */}
                    <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center">
                      {state === "completed" ? (
                        <div
                          className="flex h-8 w-8 items-center justify-center rounded-full"
                          style={{
                            background: "var(--success-bg)",
                            border: "2px solid var(--success)",
                          }}
                        >
                          <CheckCircle2 className="h-4 w-4" style={{ color: "var(--success)" }} />
                        </div>
                      ) : state === "active" ? (
                        <div className="relative flex h-8 w-8 items-center justify-center">
                          {/* Pulse rings */}
                          <span
                            className="absolute inset-0 rounded-full"
                            style={{
                              border: "2px solid var(--accent)",
                              animation: "tracking-pulse-ring-1 2s ease-out infinite",
                            }}
                          />
                          <span
                            className="absolute inset-0 rounded-full"
                            style={{
                              border: "1.5px solid var(--accent)",
                              animation: "tracking-pulse-ring-2 2s ease-out infinite 0.3s",
                            }}
                          />
                          <div
                            className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full"
                            style={{
                              background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                              boxShadow: "0 0 12px var(--glow-accent)",
                            }}
                          >
                            {stage === "In Transit" ? (
                              <Ship className="h-4 w-4" style={{ color: "var(--accent-foreground)" }} />
                            ) : stage === "Arrived" ? (
                              <Anchor className="h-4 w-4" style={{ color: "var(--accent-foreground)" }} />
                            ) : (
                              <Package className="h-4 w-4" style={{ color: "var(--accent-foreground)" }} />
                            )}
                          </div>
                        </div>
                      ) : (
                        <div
                          className="flex h-8 w-8 items-center justify-center rounded-full"
                          style={{
                            background: "var(--secondary)",
                            border: "2px dashed var(--border)",
                          }}
                        >
                          <div
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ background: "var(--muted-foreground)", opacity: 0.3 }}
                          />
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 pt-0.5">
                      <div className="flex items-center gap-2">
                        <span
                          className="text-sm font-semibold"
                          style={{
                            color:
                              state === "completed"
                                ? "var(--success)"
                                : state === "active"
                                ? "var(--accent)"
                                : "var(--muted-foreground)",
                            fontFamily: "var(--font-heading)",
                          }}
                        >
                          {stage}
                        </span>
                        {state === "active" && (
                          <span
                            className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                            style={{
                              background: "var(--surface-selected)",
                              color: "var(--accent)",
                            }}
                          >
                            Current
                          </span>
                        )}
                      </div>
                      {entry ? (
                        <>
                          <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>
                            {entry.date}
                          </p>
                          <p className="text-sm mt-1 leading-relaxed" style={{ color: "var(--foreground)", opacity: state === "pending" ? 0.5 : 1 }}>
                            {entry.description}
                          </p>
                        </>
                      ) : (
                        <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)", opacity: 0.5 }}>
                          Pending
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Cancelled stage if applicable */}
              {result.status === "Cancelled" && (() => {
                const cancelEntry = result.status_history.find((h) => h.status === "Cancelled");
                return (
                  <div className="relative flex gap-4 pb-0">
                    <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center">
                      <div
                        className="flex h-8 w-8 items-center justify-center rounded-full"
                        style={{
                          background: "var(--error-bg)",
                          border: "2px solid var(--error)",
                        }}
                      >
                        <AlertCircle className="h-4 w-4" style={{ color: "var(--error)" }} />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0 pt-0.5">
                      <span className="text-sm font-semibold" style={{ color: "var(--error)", fontFamily: "var(--font-heading)" }}>
                        Cancelled
                      </span>
                      {cancelEntry && (
                        <>
                          <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>{cancelEntry.date}</p>
                          <p className="text-sm mt-1 leading-relaxed" style={{ color: "var(--foreground)" }}>{cancelEntry.description}</p>
                        </>
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => {
                navigator.clipboard?.writeText(`${typeof window !== "undefined" ? window.location.origin : ""}/tracking?q=${result.order_id}`);
                setToast("Tracking link copied to clipboard");
              }}
              className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "blur(8px)",
                border: "1px solid var(--glass-border)",
                color: "var(--foreground)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--surface-selected)";
                e.currentTarget.style.borderColor = "var(--accent)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "var(--glass-bg)";
                e.currentTarget.style.borderColor = "var(--glass-border)";
              }}
            >
              <Share2 className="h-4 w-4" />
              Share Tracking Link
            </button>
            <button
              onClick={() => onSwitchToDocuments?.()}
              className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "blur(8px)",
                border: "1px solid var(--glass-border)",
                color: "var(--foreground)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--surface-selected)";
                e.currentTarget.style.borderColor = "var(--accent)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "var(--glass-bg)";
                e.currentTarget.style.borderColor = "var(--glass-border)";
              }}
            >
              <FileText className="h-4 w-4" />
              View Documents
            </button>
            <button
              onClick={() => setToast("Navigate to order " + result.order_id)}
              className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "blur(8px)",
                border: "1px solid var(--glass-border)",
                color: "var(--foreground)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--surface-selected)";
                e.currentTarget.style.borderColor = "var(--accent)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "var(--glass-bg)";
                e.currentTarget.style.borderColor = "var(--glass-border)";
              }}
            >
              <ExternalLink className="h-4 w-4" />
              View Order Details
            </button>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && <MiniToast message={toast} onDone={() => setToast(null)} />}
    </div>
  );
}
