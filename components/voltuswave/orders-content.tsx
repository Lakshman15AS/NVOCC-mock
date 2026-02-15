"use client";

import { useState, useMemo, useRef, useEffect, useCallback } from "react";
import {
  Search,
  Eye,
  MapPin,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
  Download,
  Upload,
  ArrowRight,
  Package,
  FileText,
  CheckCircle2,
  Clock,
  Circle,
  AlertTriangle,
  Filter,
} from "lucide-react";
import {
  fullOrders,
  orderStatusColors,
  type FullOrder,
  type FullOrderStatus,
} from "@/lib/orders-data";

/* ───── helpers ───── */
function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function highlightMatch(text: string, query: string) {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark
        className="rounded px-0.5"
        style={{ background: "var(--glow-accent)", color: "var(--foreground)" }}
      >
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </>
  );
}

/* ───── tab definitions ───── */
type TabKey = "all" | "active" | "completed" | "cancelled";

function getTabCounts() {
  return {
    all: fullOrders.length,
    active: fullOrders.filter((o) =>
      ["Booked", "In Transit", "Arrived"].includes(o.status)
    ).length,
    completed: fullOrders.filter((o) => o.status === "Delivered").length,
    cancelled: fullOrders.filter((o) => o.status === "Cancelled").length,
  };
}

const tabDefs: { key: TabKey; label: string }[] = [
  { key: "all", label: "All Orders" },
  { key: "active", label: "Active" },
  { key: "completed", label: "Completed" },
  { key: "cancelled", label: "Cancelled" },
];

/* ───── sort key ───── */
type SortKey =
  | "order_id"
  | "route"
  | "status"
  | "containers"
  | "loading_date"
  | "eta";

const PAGE_SIZE = 5;

/* ════════════════════════════════════════════
   MAIN COMPONENT
   ════════════════════════════════════════════ */
export function OrdersContent() {
  /* ---- state ---- */
  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("loading_date");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState<FullOrder | null>(null);
  const [panelClosing, setPanelClosing] = useState(false);
  const [toasts, setToasts] = useState<{ id: number; msg: string }[]>([]);

  // Filters
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [containerTypeFilter, setContainerTypeFilter] = useState("All");

  // Tab indicator
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  const updateIndicator = useCallback(() => {
    const idx = tabDefs.findIndex((t) => t.key === activeTab);
    const el = tabRefs.current[idx];
    if (el) {
      setIndicatorStyle({ left: el.offsetLeft, width: el.offsetWidth });
    }
  }, [activeTab]);

  useEffect(() => {
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [updateIndicator]);

  /* ---- toast helper ---- */
  const showToast = (msg: string) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, msg }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  };

  /* ---- close panel ---- */
  const closePanel = () => {
    setPanelClosing(true);
    setTimeout(() => {
      setSelectedOrder(null);
      setPanelClosing(false);
    }, 250);
  };

  /* ---- filtering ---- */
  const filtered = useMemo(() => {
    let data = [...fullOrders];

    // Tab filter
    if (activeTab === "active")
      data = data.filter((o) =>
        ["Booked", "In Transit", "Arrived"].includes(o.status)
      );
    else if (activeTab === "completed")
      data = data.filter((o) => o.status === "Delivered");
    else if (activeTab === "cancelled")
      data = data.filter((o) => o.status === "Cancelled");

    // Search
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      data = data.filter(
        (o) =>
          o.order_id.toLowerCase().includes(q) ||
          o.bl_numbers.some((b) => b.toLowerCase().includes(q)) ||
          o.containers.some((c) => c.toLowerCase().includes(q))
      );
    }

    // Date filter
    if (dateFrom) data = data.filter((o) => o.loading_date >= dateFrom);
    if (dateTo) data = data.filter((o) => o.loading_date <= dateTo);

    // Container type filter
    if (containerTypeFilter !== "All")
      data = data.filter((o) => o.container_type === containerTypeFilter);

    // Sort
    data.sort((a, b) => {
      let cmp = 0;
      switch (sortKey) {
        case "order_id":
          cmp = a.order_id.localeCompare(b.order_id);
          break;
        case "route":
          cmp = `${a.origin}${a.destination}`.localeCompare(
            `${b.origin}${b.destination}`
          );
          break;
        case "status":
          cmp = a.status.localeCompare(b.status);
          break;
        case "containers":
          cmp = a.container_count - b.container_count;
          break;
        case "loading_date":
          cmp = a.loading_date.localeCompare(b.loading_date);
          break;
        case "eta":
          cmp = a.eta.localeCompare(b.eta);
          break;
      }
      return sortDir === "asc" ? cmp : -cmp;
    });

    return data;
  }, [activeTab, search, dateFrom, dateTo, containerTypeFilter, sortKey, sortDir]);

  // Reset page on filter change
  useEffect(() => {
    setPage(1);
  }, [activeTab, search, dateFrom, dateTo, containerTypeFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const tabCounts = useMemo(() => {
    // Recalculate based on current search + date/container filters (not tab)
    let base = [...fullOrders];
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      base = base.filter(
        (o) =>
          o.order_id.toLowerCase().includes(q) ||
          o.bl_numbers.some((b) => b.toLowerCase().includes(q)) ||
          o.containers.some((c) => c.toLowerCase().includes(q))
      );
    }
    if (dateFrom) base = base.filter((o) => o.loading_date >= dateFrom);
    if (dateTo) base = base.filter((o) => o.loading_date <= dateTo);
    if (containerTypeFilter !== "All")
      base = base.filter((o) => o.container_type === containerTypeFilter);

    return {
      all: base.length,
      active: base.filter((o) =>
        ["Booked", "In Transit", "Arrived"].includes(o.status)
      ).length,
      completed: base.filter((o) => o.status === "Delivered").length,
      cancelled: base.filter((o) => o.status === "Cancelled").length,
    };
  }, [search, dateFrom, dateTo, containerTypeFilter]);

  const hasAnyFilter =
    search || dateFrom || dateTo || containerTypeFilter !== "All";

  const clearAllFilters = () => {
    setSearch("");
    setDateFrom("");
    setDateTo("");
    setContainerTypeFilter("All");
  };

  /* ---- sort handler ---- */
  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const SortIcon = ({ col }: { col: SortKey }) => (
    <span className="inline-flex flex-col ml-1 -space-y-1">
      <ChevronUp
        className="h-3 w-3"
        style={{
          color:
            sortKey === col && sortDir === "asc"
              ? "var(--accent)"
              : "var(--muted-foreground)",
          opacity: sortKey === col && sortDir === "asc" ? 1 : 0.3,
        }}
      />
      <ChevronDown
        className="h-3 w-3"
        style={{
          color:
            sortKey === col && sortDir === "desc"
              ? "var(--accent)"
              : "var(--muted-foreground)",
          opacity: sortKey === col && sortDir === "desc" ? 1 : 0.3,
        }}
      />
    </span>
  );

  /* ════════════════════════════════════════
     RENDER
     ════════════════════════════════════════ */
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1
          className="text-2xl font-bold tracking-tight"
          style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
        >
          My Orders
        </h1>
        <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
          Manage and track all your shipment orders
        </p>
      </div>

      {/* ───── Tab Bar with sliding indicator ───── */}
      <div className="relative">
        <div
          className="flex gap-1 rounded-xl p-1"
          style={{
            background: "var(--glass-bg)",
            backdropFilter: "blur(12px)",
            border: "1px solid var(--glass-border)",
          }}
        >
          {/* Sliding active pill */}
          <div
            className="absolute top-1 h-[calc(100%-8px)] rounded-lg transition-all duration-300 ease-out"
            style={{
              left: indicatorStyle.left,
              width: indicatorStyle.width,
              background: "var(--accent)",
              boxShadow: "0 2px 12px var(--glow-accent)",
            }}
          />

          {tabDefs.map((tab, i) => (
            <button
              key={tab.key}
              ref={(el) => { tabRefs.current[i] = el; }}
              onClick={() => setActiveTab(tab.key)}
              className="relative z-10 flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200"
              style={{
                color:
                  activeTab === tab.key
                    ? "var(--accent-foreground)"
                    : "var(--muted-foreground)",
              }}
            >
              {tab.label}
              <span
                className="rounded-full px-2 py-0.5 text-xs font-semibold"
                style={{
                  fontFamily: "var(--font-mono)",
                  background:
                    activeTab === tab.key
                      ? "rgba(255,255,255,0.25)"
                      : "var(--secondary)",
                  color:
                    activeTab === tab.key
                      ? "var(--accent-foreground)"
                      : "var(--muted-foreground)",
                }}
              >
                {tabCounts[tab.key]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ───── Search Bar ───── */}
      <div className="relative">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 transition-colors duration-200"
          style={{ color: search ? "var(--accent)" : "var(--muted-foreground)" }}
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by Order ID, BL number, or container number..."
          className="w-full rounded-xl py-3 pl-11 pr-4 text-sm font-medium outline-none transition-all duration-300"
          style={{
            background: "var(--input)",
            border: "1px solid var(--input-border)",
            color: "var(--foreground)",
            boxShadow: "none",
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
        {search && (
          <button
            onClick={() => setSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 transition-colors"
            style={{ color: "var(--muted-foreground)" }}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* ───── Filter Row ───── */}
      <div
        className="flex flex-wrap items-center gap-3 rounded-xl p-3"
        style={{
          background: "var(--glass-bg)",
          backdropFilter: "blur(8px)",
          border: "1px solid var(--glass-border)",
        }}
      >
        <Filter className="h-4 w-4" style={{ color: "var(--muted-foreground)" }} />

        {/* Date From */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium" style={{ color: "var(--muted-foreground)" }}>
            From
          </span>
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="rounded-lg px-2.5 py-1.5 text-xs outline-none"
            style={{
              background: "var(--input)",
              border: "1px solid var(--input-border)",
              color: "var(--foreground)",
            }}
          />
        </div>

        {/* Date To */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium" style={{ color: "var(--muted-foreground)" }}>
            To
          </span>
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="rounded-lg px-2.5 py-1.5 text-xs outline-none"
            style={{
              background: "var(--input)",
              border: "1px solid var(--input-border)",
              color: "var(--foreground)",
            }}
          />
        </div>

        {/* Container Type */}
        <select
          value={containerTypeFilter}
          onChange={(e) => setContainerTypeFilter(e.target.value)}
          className="rounded-lg px-2.5 py-1.5 text-xs font-medium outline-none cursor-pointer"
          style={{
            background: "var(--input)",
            border: "1px solid var(--input-border)",
            color: "var(--foreground)",
          }}
        >
          {["All", "20GP", "40GP", "40HC", "20RF", "40RH"].map((t) => (
            <option key={t} value={t}>
              {t === "All" ? "All Types" : t}
            </option>
          ))}
        </select>

        {hasAnyFilter && (
          <button
            onClick={clearAllFilters}
            className="ml-auto text-xs font-medium underline underline-offset-2 transition-colors"
            style={{ color: "var(--accent)" }}
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* ───── Table ───── */}
      {filtered.length === 0 ? (
        /* ── Empty state ── */
        <div
          className="flex flex-col items-center justify-center rounded-2xl py-16 px-6"
          style={{
            background: "var(--glass-bg)",
            backdropFilter: "blur(12px)",
            border: "1px solid var(--glass-border)",
          }}
        >
          {/* Animated search illustration */}
          <div className="relative mb-6">
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
              <circle cx="52" cy="52" r="30" stroke="var(--muted-foreground)" strokeWidth="2" strokeDasharray="4 4" opacity="0.4">
                <animateTransform attributeName="transform" type="rotate" values="0 52 52;360 52 52" dur="20s" repeatCount="indefinite" />
              </circle>
              <circle cx="52" cy="52" r="18" stroke="var(--accent)" strokeWidth="2" opacity="0.3">
                <animate attributeName="r" values="18;22;18" dur="2s" repeatCount="indefinite" />
              </circle>
              <line x1="74" y1="74" x2="100" y2="100" stroke="var(--muted-foreground)" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
              <Package className="h-8 w-8" x="36" y="36" style={{ color: "var(--muted-foreground)" }} />
              <text x="36" y="58" fontSize="20" fill="var(--muted-foreground)" opacity="0.6">
                {"?"}
              </text>
            </svg>
          </div>
          <p
            className="text-lg font-semibold"
            style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
          >
            No orders match your filters
          </p>
          <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
            Try adjusting your search or filter criteria
          </p>
          <button
            onClick={clearAllFilters}
            className="mt-5 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
              color: "var(--accent-foreground)",
              boxShadow: "0 4px 20px var(--glow-accent)",
            }}
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div
          className="overflow-hidden rounded-2xl"
          style={{
            border: "1px solid var(--glass-border)",
          }}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              {/* Glass header */}
              <thead>
                <tr
                  style={{
                    background: "var(--glass-bg)",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  {[
                    { key: "order_id" as SortKey, label: "Order ID" },
                    { key: "route" as SortKey, label: "Route" },
                    { key: "status" as SortKey, label: "Status" },
                    { key: "containers" as SortKey, label: "Containers" },
                    { key: "loading_date" as SortKey, label: "Loading Date" },
                    { key: "eta" as SortKey, label: "ETA" },
                  ].map((col) => (
                    <th
                      key={col.key}
                      className="cursor-pointer select-none whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider transition-colors"
                      style={{ color: "var(--muted-foreground)", borderBottom: "1px solid var(--glass-border)" }}
                      onClick={() => toggleSort(col.key)}
                    >
                      <span className="inline-flex items-center">
                        {col.label}
                        <SortIcon col={col.key} />
                      </span>
                    </th>
                  ))}
                  <th
                    className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--muted-foreground)", borderBottom: "1px solid var(--glass-border)" }}
                  >
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {paged.map((order, idx) => {
                  const sc = orderStatusColors[order.status];
                  return (
                    <tr
                      key={order.order_id}
                      className="group relative transition-all duration-200 cursor-pointer"
                      style={{
                        background:
                          idx % 2 === 0
                            ? "transparent"
                            : "var(--surface-card)",
                        borderLeft: `3px solid ${sc.border}`,
                      }}
                      onClick={() => setSelectedOrder(order)}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background =
                          "var(--surface-table-hover)";
                        e.currentTarget.style.transform = "translateY(-1px)";
                        e.currentTarget.style.boxShadow =
                          "0 4px 20px var(--glow-accent)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background =
                          idx % 2 === 0
                            ? "transparent"
                            : "var(--surface-card)";
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    >
                      {/* Order ID */}
                      <td
                        className="whitespace-nowrap px-4 py-3.5 font-semibold"
                        style={{
                          fontFamily: "var(--font-mono)",
                          color: "var(--accent)",
                          fontSize: "13px",
                          borderBottom: "1px solid var(--border)",
                        }}
                      >
                        {highlightMatch(order.order_id, search)}
                      </td>

                      {/* Route */}
                      <td
                        className="whitespace-nowrap px-4 py-3.5"
                        style={{
                          color: "var(--foreground)",
                          borderBottom: "1px solid var(--border)",
                        }}
                      >
                        <span className="font-medium">{order.origin}</span>
                        <ArrowRight
                          className="inline h-3 w-3 mx-1.5"
                          style={{ color: "var(--muted-foreground)" }}
                        />
                        <span className="font-medium">{order.destination}</span>
                      </td>

                      {/* Status badge */}
                      <td
                        className="whitespace-nowrap px-4 py-3.5"
                        style={{ borderBottom: "1px solid var(--border)" }}
                      >
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold"
                          style={{ background: sc.bg, color: sc.color }}
                        >
                          {order.status === "In Transit" && (
                            <span
                              className="h-1.5 w-1.5 rounded-full animate-pulse"
                              style={{ background: sc.color }}
                            />
                          )}
                          {order.status === "Booked" && (
                            <Clock className="h-3 w-3" />
                          )}
                          {order.status === "Arrived" && (
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ background: sc.color }}
                            />
                          )}
                          {order.status === "Delivered" && (
                            <CheckCircle2 className="h-3 w-3" />
                          )}
                          {order.status === "Cancelled" && (
                            <X className="h-3 w-3" />
                          )}
                          {order.status}
                        </span>
                      </td>

                      {/* Containers */}
                      <td
                        className="whitespace-nowrap px-4 py-3.5 text-xs font-medium"
                        style={{
                          fontFamily: "var(--font-mono)",
                          color: "var(--foreground)",
                          borderBottom: "1px solid var(--border)",
                        }}
                      >
                        {order.container_count}x {order.container_type}
                      </td>

                      {/* Loading Date */}
                      <td
                        className="whitespace-nowrap px-4 py-3.5 text-xs"
                        style={{
                          color: "var(--foreground)",
                          borderBottom: "1px solid var(--border)",
                        }}
                      >
                        {formatDate(order.loading_date)}
                      </td>

                      {/* ETA */}
                      <td
                        className="whitespace-nowrap px-4 py-3.5 text-xs"
                        style={{
                          color: "var(--foreground)",
                          borderBottom: "1px solid var(--border)",
                        }}
                      >
                        {formatDate(order.eta)}
                      </td>

                      {/* Actions */}
                      <td
                        className="whitespace-nowrap px-4 py-3.5 text-right"
                        style={{ borderBottom: "1px solid var(--border)" }}
                      >
                        <div
                          className="inline-flex items-center gap-1"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="rounded-lg p-2 transition-all duration-200"
                            style={{ color: "var(--accent)" }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background =
                                "var(--surface-selected)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = "transparent";
                            }}
                            aria-label="View order details"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() =>
                              showToast(
                                `Tracking ${order.order_id}...`
                              )
                            }
                            className="rounded-lg p-2 transition-all duration-200"
                            style={{ color: "var(--muted-foreground)" }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background =
                                "var(--surface-selected)";
                              e.currentTarget.style.color = "var(--accent)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = "transparent";
                              e.currentTarget.style.color =
                                "var(--muted-foreground)";
                            }}
                            aria-label="Track shipment"
                          >
                            <MapPin className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* ───── Pagination ───── */}
          <div
            className="flex items-center justify-between px-4 py-3"
            style={{
              background: "var(--glass-bg)",
              borderTop: "1px solid var(--glass-border)",
            }}
          >
            <span
              className="text-xs font-medium"
              style={{ color: "var(--muted-foreground)" }}
            >
              Showing {(page - 1) * PAGE_SIZE + 1}-
              {Math.min(page * PAGE_SIZE, filtered.length)} of{" "}
              {filtered.length} orders
            </span>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="rounded-lg p-2 transition-all duration-200 disabled:opacity-30"
                style={{ color: "var(--foreground)" }}
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (num) => (
                  <button
                    key={num}
                    onClick={() => setPage(num)}
                    className="h-8 w-8 rounded-lg text-xs font-semibold transition-all duration-200"
                    style={{
                      background:
                        page === num ? "var(--accent)" : "transparent",
                      color:
                        page === num
                          ? "var(--accent-foreground)"
                          : "var(--muted-foreground)",
                      boxShadow:
                        page === num
                          ? "0 2px 8px var(--glow-accent)"
                          : "none",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {num}
                  </button>
                )
              )}

              <button
                onClick={() =>
                  setPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={page === totalPages}
                className="rounded-lg p-2 transition-all duration-200 disabled:opacity-30"
                style={{ color: "var(--foreground)" }}
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <span
              className="text-xs"
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--muted-foreground)",
              }}
            >
              Page {page} of {totalPages}
            </span>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════
         ORDER DETAIL SLIDE-OVER PANEL
         ════════════════════════════════════════ */}
      {selectedOrder && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-50 transition-opacity duration-250"
            style={{
              background: "var(--surface-overlay)",
              backdropFilter: "blur(4px)",
              opacity: panelClosing ? 0 : 1,
            }}
            onClick={closePanel}
          />

          {/* Panel */}
          <div
            className="fixed top-0 right-0 bottom-0 z-50 flex flex-col w-full md:w-[50%] overflow-hidden transition-transform duration-300 ease-out"
            style={{
              background: "var(--card)",
              backdropFilter: "blur(20px) saturate(1.8)",
              borderLeft: "1px solid var(--glass-border)",
              borderTop: `3px solid ${orderStatusColors[selectedOrder.status].border}`,
              boxShadow: "-8px 0 40px rgba(0,0,0,0.2)",
              transform: panelClosing
                ? "translateX(100%)"
                : "translateX(0)",
            }}
          >
            {/* Panel header */}
            <div
              className="flex items-center justify-between px-6 py-4"
              style={{ borderBottom: "1px solid var(--glass-border)" }}
            >
              <div className="flex items-center gap-3">
                <h2
                  className="text-lg font-bold"
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "var(--foreground)",
                  }}
                >
                  Order #{selectedOrder.order_id}
                </h2>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold"
                  style={{
                    background:
                      orderStatusColors[selectedOrder.status].bg,
                    color:
                      orderStatusColors[selectedOrder.status].color,
                  }}
                >
                  {selectedOrder.status}
                </span>
              </div>
              <button
                onClick={closePanel}
                className="rounded-lg p-2 transition-colors"
                style={{ color: "var(--muted-foreground)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background =
                    "var(--surface-selected)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
                aria-label="Close panel"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {/* ── Route & Details card ── */}
              <div
                className="rounded-xl p-5 space-y-4"
                style={{
                  background: "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                }}
              >
                <h3
                  className="text-sm font-semibold uppercase tracking-wider"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  Route & Details
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Origin", value: `${selectedOrder.origin} (${selectedOrder.origin_code})` },
                    { label: "Destination", value: `${selectedOrder.destination} (${selectedOrder.destination_code})` },
                    { label: "Loading Date", value: formatDate(selectedOrder.loading_date) },
                    { label: "ETA", value: formatDate(selectedOrder.eta) },
                    { label: "Container Type", value: selectedOrder.container_type },
                    { label: "Count", value: String(selectedOrder.container_count) },
                    { label: "Commodity", value: selectedOrder.commodity },
                    { label: "Weight", value: `${selectedOrder.weight_mt} MT` },
                    { label: "Hazardous", value: selectedOrder.is_hazardous ? "Yes" : "No" },
                    { label: "BL Release", value: selectedOrder.bl_release_type },
                    { label: "Rate", value: `$${selectedOrder.agreed_rate.toLocaleString()}/container` },
                    { label: "Created", value: formatDate(selectedOrder.created_at) },
                  ].map((item) => (
                    <div key={item.label}>
                      <span
                        className="text-[10px] font-semibold uppercase tracking-wider"
                        style={{ color: "var(--muted-foreground)" }}
                      >
                        {item.label}
                      </span>
                      <p
                        className="mt-0.5 text-sm font-medium"
                        style={{
                          color:
                            item.label === "Hazardous" &&
                            selectedOrder.is_hazardous
                              ? "var(--error)"
                              : "var(--foreground)",
                        }}
                      >
                        {item.label === "Hazardous" &&
                        selectedOrder.is_hazardous ? (
                          <span className="inline-flex items-center gap-1">
                            <AlertTriangle className="h-3 w-3" />
                            {item.value}
                          </span>
                        ) : (
                          item.value
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Container Numbers ── */}
              <div>
                <h3
                  className="mb-2 text-sm font-semibold uppercase tracking-wider"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  Container Numbers
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedOrder.containers.map((c) => (
                    <span
                      key={c}
                      className="rounded-lg px-3 py-1.5 text-xs font-semibold"
                      style={{
                        fontFamily: "var(--font-mono)",
                        background: "var(--secondary)",
                        color: "var(--foreground)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* ── BL Numbers ── */}
              {selectedOrder.bl_numbers.length > 0 && (
                <div>
                  <h3
                    className="mb-2 text-sm font-semibold uppercase tracking-wider"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    BL Numbers
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedOrder.bl_numbers.map((bl) => (
                      <span
                        key={bl}
                        className="rounded-lg px-3 py-1.5 text-xs font-semibold"
                        style={{
                          fontFamily: "var(--font-mono)",
                          background: "var(--surface-selected)",
                          color: "var(--accent)",
                          border: "1px solid var(--glow-accent)",
                        }}
                      >
                        {bl}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Status History Timeline ── */}
              <div>
                <h3
                  className="mb-3 text-sm font-semibold uppercase tracking-wider"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  Status History
                </h3>
                <div className="relative ml-3">
                  {selectedOrder.status_history.map((entry, i) => {
                    const isLast =
                      i === selectedOrder.status_history.length - 1;
                    const isCurrent = isLast;
                    const isCompleted = !isLast;

                    return (
                      <div
                        key={i}
                        className="relative flex gap-4 pb-5"
                        style={{
                          animation: `fade-up 0.3s ease-out ${i * 80}ms both`,
                        }}
                      >
                        {/* Line */}
                        {!isLast && (
                          <div
                            className="absolute left-[9px] top-5 w-[2px]"
                            style={{
                              height: "calc(100% - 8px)",
                              background: isCompleted
                                ? "linear-gradient(180deg, var(--success), var(--accent))"
                                : "var(--border)",
                            }}
                          />
                        )}

                        {/* Dot */}
                        <div className="relative z-10 shrink-0">
                          {isCompleted ? (
                            <div
                              className="flex h-5 w-5 items-center justify-center rounded-full"
                              style={{
                                background: "var(--success)",
                              }}
                            >
                              <CheckCircle2
                                className="h-3 w-3"
                                style={{ color: "#FFFFFF" }}
                              />
                            </div>
                          ) : isCurrent ? (
                            <div className="relative">
                              <div
                                className="h-5 w-5 rounded-full"
                                style={{
                                  background: "var(--accent)",
                                  boxShadow:
                                    "0 0 12px var(--glow-accent)",
                                }}
                              />
                              <div
                                className="absolute inset-0 rounded-full animate-ping"
                                style={{
                                  background: "var(--accent)",
                                  opacity: 0.3,
                                }}
                              />
                            </div>
                          ) : (
                            <div
                              className="h-5 w-5 rounded-full border-2"
                              style={{
                                borderColor: "var(--border)",
                                background: "var(--background)",
                              }}
                            />
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 -mt-0.5">
                          <div className="flex items-center gap-2">
                            <span
                              className="text-sm font-semibold"
                              style={{
                                color: isCurrent
                                  ? "var(--accent)"
                                  : "var(--foreground)",
                              }}
                            >
                              {entry.status}
                            </span>
                            <span
                              className="text-[10px] font-medium"
                              style={{
                                fontFamily: "var(--font-mono)",
                                color: "var(--muted-foreground)",
                              }}
                            >
                              {formatDate(entry.date)}
                            </span>
                          </div>
                          <p
                            className="mt-0.5 text-xs leading-relaxed"
                            style={{
                              color: "var(--muted-foreground)",
                            }}
                          >
                            {entry.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ── Documents ── */}
              <div>
                <h3
                  className="mb-3 text-sm font-semibold uppercase tracking-wider"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  Documents
                </h3>
                <div className="space-y-2">
                  {selectedOrder.documents.map((doc, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 rounded-xl px-4 py-3 transition-colors"
                      style={{
                        background: "var(--glass-bg)",
                        border: "1px solid var(--glass-border)",
                      }}
                    >
                      <FileText
                        className="h-4 w-4 shrink-0"
                        style={{ color: "var(--accent)" }}
                      />
                      <div className="flex-1 min-w-0">
                        <p
                          className="text-sm font-medium truncate"
                          style={{ color: "var(--foreground)" }}
                        >
                          {doc.name}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span
                            className="rounded-md px-1.5 py-0.5 text-[10px] font-semibold"
                            style={{
                              background: "var(--secondary)",
                              color: "var(--muted-foreground)",
                            }}
                          >
                            {doc.type}
                          </span>
                          <span
                            className="inline-flex items-center gap-1 text-[10px] font-semibold"
                            style={{
                              color: doc.verified
                                ? "var(--success)"
                                : "var(--warning)",
                            }}
                          >
                            {doc.verified ? (
                              <CheckCircle2 className="h-2.5 w-2.5" />
                            ) : (
                              <Circle className="h-2.5 w-2.5" />
                            )}
                            {doc.verified ? "Verified" : "Pending"}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() =>
                          showToast(`Downloading ${doc.name}...`)
                        }
                        className="rounded-lg p-2 transition-colors"
                        style={{ color: "var(--muted-foreground)" }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = "var(--accent)";
                          e.currentTarget.style.background =
                            "var(--surface-selected)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color =
                            "var(--muted-foreground)";
                          e.currentTarget.style.background =
                            "transparent";
                        }}
                        aria-label={`Download ${doc.name}`}
                      >
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Panel footer actions */}
            <div
              className="flex items-center gap-3 px-6 py-4"
              style={{
                borderTop: "1px solid var(--glass-border)",
                background: "var(--glass-bg)",
              }}
            >
              <button
                onClick={() => {
                  showToast(
                    `Tracking shipment ${selectedOrder.order_id}...`
                  );
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all duration-300"
                style={{
                  background:
                    "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                  color: "var(--accent-foreground)",
                  boxShadow: "0 4px 16px var(--glow-accent)",
                }}
              >
                <MapPin className="h-4 w-4" />
                Track Shipment
              </button>
              <button
                onClick={() =>
                  showToast("Upload document dialog opening...")
                }
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all duration-200"
                style={{
                  background: "var(--secondary)",
                  color: "var(--foreground)",
                  border: "1px solid var(--border)",
                }}
              >
                <Upload className="h-4 w-4" />
                Upload Document
              </button>
            </div>
          </div>
        </>
      )}

      {/* ───── Toast notifications ───── */}
      <div className="fixed bottom-6 right-6 z-[60] space-y-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="animate-toast-enter rounded-xl px-4 py-3 text-sm font-medium shadow-lg"
            style={{
              background: "var(--popover)",
              color: "var(--foreground)",
              border: "1px solid var(--glass-border)",
              backdropFilter: "blur(12px)",
            }}
          >
            {t.msg}
          </div>
        ))}
      </div>
    </div>
  );
}
