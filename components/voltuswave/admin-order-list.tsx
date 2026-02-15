"use client";

import { useState, useMemo } from "react";
import {
  Search, Plus, Download, Eye, Edit3, MapPin, XCircle, ChevronUp, ChevronDown,
  ChevronLeft, ChevronRight, X, Clock, FileText, AlertTriangle, Package,
} from "lucide-react";
import { type FullOrder, type OrderStatus, CUSTOMERS, CONTAINER_TYPES } from "@/lib/admin-orders-data";

const STATUS_COLORS: Record<OrderStatus, { color: string; bg: string; border: string }> = {
  Booked: { color: "var(--info-foreground)", bg: "var(--info-bg)", border: "var(--info)" },
  "In Transit": { color: "var(--warning-foreground)", bg: "var(--warning-bg)", border: "var(--warning)" },
  Arrived: { color: "#8B5CF6", bg: "rgba(139,92,246,0.12)", border: "#8B5CF6" },
  Delivered: { color: "var(--success-foreground)", bg: "var(--success-bg)", border: "var(--success)" },
  Cancelled: { color: "var(--error-foreground)", bg: "var(--error-bg)", border: "var(--error)" },
};

interface Props {
  orders: FullOrder[];
  onCreateOrder: () => void;
  onEditOrder: (order: FullOrder) => void;
  onTrackOrder?: (order: FullOrder) => void;
  onCancelOrder: (orderId: string, reason: string) => void;
  showToast: (msg: string, type?: string) => void;
}

type SortKey = "id" | "customer" | "status" | "loadingDate" | "createdAt" | "containerCount" | "agreedRate";
type SortDir = "asc" | "desc";

export function AdminOrderList({ orders, onCreateOrder, onEditOrder, onTrackOrder, onCancelOrder, showToast }: Props) {
  const [search, setSearch] = useState("");
  const [statusFilters, setStatusFilters] = useState<OrderStatus[]>([]);
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [containerTypeFilter, setContainerTypeFilter] = useState("");
  const [customerFilter, setCustomerFilter] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("createdAt");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [viewOrder, setViewOrder] = useState<FullOrder | null>(null);
  const [cancelOrder, setCancelOrder] = useState<FullOrder | null>(null);
  const [cancelReason, setCancelReason] = useState("");
  const [showFilters, setShowFilters] = useState(true);
  const perPage = 10;

  const toggleStatus = (s: OrderStatus) => {
    setStatusFilters(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
    setPage(1);
  };

  const filtered = useMemo(() => {
    let result = [...orders];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(o =>
        o.id.toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q) ||
        o.bls.some(b => b.toLowerCase().includes(q)) ||
        o.containers.some(c => c.toLowerCase().includes(q))
      );
    }
    if (statusFilters.length > 0) result = result.filter(o => statusFilters.includes(o.status));
    if (dateFrom) result = result.filter(o => o.createdAt >= dateFrom);
    if (dateTo) result = result.filter(o => o.createdAt <= dateTo);
    if (containerTypeFilter) result = result.filter(o => o.containerType === containerTypeFilter);
    if (customerFilter) result = result.filter(o => o.customer === customerFilter);
    return result;
  }, [orders, search, statusFilters, dateFrom, dateTo, containerTypeFilter, customerFilter]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let cmp = 0;
      switch (sortKey) {
        case "id": cmp = a.id.localeCompare(b.id); break;
        case "customer": cmp = a.customer.localeCompare(b.customer); break;
        case "status": cmp = a.status.localeCompare(b.status); break;
        case "loadingDate": cmp = a.loadingDate.localeCompare(b.loadingDate); break;
        case "createdAt": cmp = a.createdAt.localeCompare(b.createdAt); break;
        case "containerCount": cmp = a.containerCount - b.containerCount; break;
        case "agreedRate": cmp = (a.agreedRate * a.containerCount) - (b.agreedRate * b.containerCount); break;
      }
      return sortDir === "desc" ? -cmp : cmp;
    });
  }, [filtered, sortKey, sortDir]);

  const totalPages = Math.ceil(sorted.length / perPage);
  const paged = sorted.slice((page - 1) * perPage, page * perPage);
  const uniqueCustomers = [...new Set(orders.map(o => o.customer))].sort();
  const allStatuses: OrderStatus[] = ["Booked", "In Transit", "Arrived", "Delivered", "Cancelled"];

  const toggleSelectAll = () => {
    if (selected.size === paged.length) setSelected(new Set());
    else setSelected(new Set(paged.map(o => o.id)));
  };
  const toggleSelect = (id: string) => {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  };

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("desc"); }
  };

  const clearFilters = () => {
    setStatusFilters([]); setDateFrom(""); setDateTo(""); setContainerTypeFilter(""); setCustomerFilter("");
    setSearch(""); setPage(1);
  };

  const hasFilters = statusFilters.length > 0 || dateFrom || dateTo || containerTypeFilter || customerFilter || search;

  const SortIcon = ({ col }: { col: SortKey }) => (
    <span className="inline-flex flex-col ml-1 -space-y-1">
      <ChevronUp className="h-2.5 w-2.5" style={{ opacity: sortKey === col && sortDir === "asc" ? 1 : 0.25 }} />
      <ChevronDown className="h-2.5 w-2.5" style={{ opacity: sortKey === col && sortDir === "desc" ? 1 : 0.25 }} />
    </span>
  );

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>
          Orders
        </h1>
        <div className="flex items-center gap-3">
          <button
            onClick={() => showToast(`Exporting ${filtered.length} orders...`, "info")}
            className="flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-200"
            style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--foreground)", backdropFilter: "blur(8px)" }}
            onMouseEnter={e => { e.currentTarget.style.background = "var(--surface-table-hover)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "var(--glass-bg)"; }}
          >
            <Download className="h-3.5 w-3.5" /> Export
          </button>
          <button
            onClick={onCreateOrder}
            className="flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-all duration-200"
            style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-dark))", color: "var(--accent-foreground)", boxShadow: "0 4px 16px var(--glow-accent)" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}
          >
            <Plus className="h-3.5 w-3.5" /> Create Order
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: "var(--muted-foreground)" }} />
        <input
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
          placeholder="Search by Order ID, customer, BL, or container..."
          className="w-full rounded-lg py-2.5 pl-10 pr-4 text-sm font-medium transition-all duration-200 outline-none"
          style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--foreground)", backdropFilter: "blur(8px)" }}
          onFocus={e => { e.currentTarget.style.boxShadow = "0 0 0 2px var(--glow-accent)"; e.currentTarget.style.borderColor = "var(--accent)"; }}
          onBlur={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "var(--glass-border)"; }}
        />
      </div>

      {/* Bulk select bar */}
      {selected.size > 0 && (
        <div className="mb-3 flex items-center gap-4 rounded-lg px-4 py-2 animate-fade-up" style={{ background: "var(--surface-selected)", border: "1px solid var(--accent)" }}>
          <span className="text-sm font-semibold" style={{ color: "var(--accent)" }}>{selected.size} selected</span>
          <button
            onClick={() => { showToast(`Exporting ${selected.size} orders...`, "info"); setSelected(new Set()); }}
            className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: "var(--accent)" }}
          >
            <Download className="h-3 w-3" /> Export Selected
          </button>
          <button onClick={() => setSelected(new Set())} className="ml-auto text-xs" style={{ color: "var(--muted-foreground)" }}>Clear</button>
        </div>
      )}

      {/* Filters */}
      <button onClick={() => setShowFilters(!showFilters)} className="text-xs font-semibold mb-2 flex items-center gap-1" style={{ color: "var(--accent)" }}>
        {showFilters ? "Hide" : "Show"} Filters <ChevronDown className="h-3 w-3 transition-transform" style={{ transform: showFilters ? "rotate(180deg)" : "rotate(0)" }} />
      </button>
      {showFilters && (
        <div className="mb-4 rounded-xl p-4 animate-fade-up" style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", backdropFilter: "blur(8px)" }}>
          <div className="flex flex-wrap items-center gap-3">
            {/* Status checkboxes */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-wider" style={{ color: "var(--muted-foreground)" }}>Status:</span>
              {allStatuses.map(s => {
                const active = statusFilters.includes(s);
                const sc = STATUS_COLORS[s];
                return (
                  <button key={s} onClick={() => toggleStatus(s)}
                    className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all"
                    style={{ background: active ? sc.bg : "transparent", color: active ? sc.color : "var(--muted-foreground)", border: `1px solid ${active ? sc.border : "var(--border)"}` }}
                  >
                    <span className="h-2 w-2 rounded-full" style={{ background: sc.border }} />
                    {s}
                  </button>
                );
              })}
            </div>
            {/* Date range */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-wider" style={{ color: "var(--muted-foreground)" }}>Date:</span>
              <input type="date" value={dateFrom} onChange={e => { setDateFrom(e.target.value); setPage(1); }}
                className="rounded-md px-2 py-1 text-xs outline-none" style={{ background: "var(--input)", border: "1px solid var(--input-border)", color: "var(--foreground)" }} />
              <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>to</span>
              <input type="date" value={dateTo} onChange={e => { setDateTo(e.target.value); setPage(1); }}
                className="rounded-md px-2 py-1 text-xs outline-none" style={{ background: "var(--input)", border: "1px solid var(--input-border)", color: "var(--foreground)" }} />
            </div>
            {/* Container type */}
            <select value={containerTypeFilter} onChange={e => { setContainerTypeFilter(e.target.value); setPage(1); }}
              className="rounded-md px-2 py-1 text-xs outline-none" style={{ background: "var(--input)", border: "1px solid var(--input-border)", color: "var(--foreground)" }}>
              <option value="">All Types</option>
              {CONTAINER_TYPES.map(c => <option key={c.code} value={c.code}>{c.label}</option>)}
            </select>
            {/* Customer */}
            <select value={customerFilter} onChange={e => { setCustomerFilter(e.target.value); setPage(1); }}
              className="rounded-md px-2 py-1 text-xs outline-none" style={{ background: "var(--input)", border: "1px solid var(--input-border)", color: "var(--foreground)" }}>
              <option value="">All Customers</option>
              {uniqueCustomers.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {hasFilters && (
              <button onClick={clearFilters} className="text-xs font-semibold underline" style={{ color: "var(--accent)" }}>Clear All</button>
            )}
          </div>
        </div>
      )}

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={{ border: "1px solid var(--glass-border)" }}>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr style={{ background: "var(--glass-bg)", backdropFilter: "blur(12px)" }}>
                <th className="px-3 py-3 text-left">
                  <input type="checkbox" checked={paged.length > 0 && selected.size === paged.length} onChange={toggleSelectAll}
                    className="h-3.5 w-3.5 rounded cursor-pointer accent-sky-500" />
                </th>
                {([["id","Order ID"],["customer","Customer"],["route","Route"],["containerType","Type"],["containerCount","Count"],["status","Status"],["loadingDate","Loading"],["createdAt","Created"]] as [SortKey|string,string][]).map(([key, label]) => (
                  <th key={key}
                    className="px-3 py-3 text-left font-bold uppercase tracking-wider cursor-pointer select-none whitespace-nowrap"
                    style={{ color: "var(--muted-foreground)", fontSize: "10px" }}
                    onClick={() => key !== "route" && key !== "containerType" ? handleSort(key as SortKey) : undefined}
                  >
                    <span className="flex items-center">{label}{key !== "route" && key !== "containerType" && <SortIcon col={key as SortKey} />}</span>
                  </th>
                ))}
                <th className="px-3 py-3 text-right font-bold uppercase tracking-wider" style={{ color: "var(--muted-foreground)", fontSize: "10px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paged.length === 0 ? (
                <tr><td colSpan={10} className="text-center py-16">
                  <Package className="h-10 w-10 mx-auto mb-3" style={{ color: "var(--muted-foreground)", opacity: 0.4 }} />
                  <p className="text-sm font-semibold" style={{ color: "var(--muted-foreground)" }}>No orders match your filters</p>
                  {hasFilters && <button onClick={clearFilters} className="mt-2 text-xs font-semibold underline" style={{ color: "var(--accent)" }}>Clear all filters</button>}
                </td></tr>
              ) : paged.map((o, i) => {
                const sc = STATUS_COLORS[o.status];
                const isSelected = selected.has(o.id);
                return (
                  <tr key={o.id}
                    className="group transition-all duration-200 cursor-pointer"
                    style={{
                      background: isSelected ? "var(--surface-selected)" : i % 2 === 0 ? "transparent" : "var(--glass-bg)",
                      borderLeft: `3px solid ${sc.border}`,
                    }}
                    onMouseEnter={e => { if (!isSelected) { e.currentTarget.style.background = "var(--surface-table-hover)"; e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = `0 4px 12px ${sc.border}22`; }}}
                    onMouseLeave={e => { if (!isSelected) { e.currentTarget.style.background = i % 2 === 0 ? "transparent" : "var(--glass-bg)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}}
                  >
                    <td className="px-3 py-2.5">
                      <input type="checkbox" checked={isSelected} onChange={() => toggleSelect(o.id)} className="h-3.5 w-3.5 rounded cursor-pointer accent-sky-500" />
                    </td>
                    <td className="px-3 py-2.5 font-mono font-bold" style={{ color: "var(--accent)" }}>{o.id}</td>
                    <td className="px-3 py-2.5">
                      <div className="font-semibold" style={{ color: "var(--foreground)" }}>{o.customer}</div>
                      <div className="text-[10px]" style={{ color: "var(--muted-foreground)" }}>{o.company}</div>
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <span style={{ color: "var(--foreground)" }}>{o.originPort}</span>
                      <span className="mx-1" style={{ color: "var(--muted-foreground)" }}>→</span>
                      <span style={{ color: "var(--foreground)" }}>{o.destPort}</span>
                    </td>
                    <td className="px-3 py-2.5 font-mono" style={{ color: "var(--muted-foreground)" }}>{o.containerType}</td>
                    <td className="px-3 py-2.5 font-mono font-bold" style={{ color: "var(--foreground)" }}>{o.containerCount}</td>
                    <td className="px-3 py-2.5">
                      <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold"
                        style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}>
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: sc.border }} />
                        {o.status}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap" style={{ color: "var(--muted-foreground)" }}>{o.loadingDate}</td>
                    <td className="px-3 py-2.5 whitespace-nowrap" style={{ color: "var(--muted-foreground)" }}>{o.createdAt}</td>
                    <td className="px-3 py-2.5">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => setViewOrder(o)} title="View" className="p-1.5 rounded-md transition-colors shrink-0" style={{ color: "var(--accent)" }}
                          onMouseEnter={e => { e.currentTarget.style.background = "var(--surface-selected)"; }}
                          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
                        ><Eye className="h-3.5 w-3.5" /></button>
                        <button onClick={() => onEditOrder(o)} title="Edit" className="p-1.5 rounded-md transition-colors shrink-0" style={{ color: "var(--warning)" }}
                          onMouseEnter={e => { e.currentTarget.style.background = "var(--warning-bg)"; }}
                          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
                        ><Edit3 className="h-3.5 w-3.5" /></button>
                        <button
                          onClick={() => onTrackOrder ? onTrackOrder(o) : showToast(`Tracking ${o.id}...`, "info")}
                          title="Track"
                          className="p-1.5 rounded-md transition-colors shrink-0"
                          style={{ color: "var(--success)" }}
                          onMouseEnter={e => { e.currentTarget.style.background = "var(--success-bg)"; }}
                          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
                        ><MapPin className="h-3.5 w-3.5" /></button>
                        <button
                          onClick={() => { if (o.status !== "Cancelled" && o.status !== "Delivered") { setCancelOrder(o); setCancelReason(""); } }}
                          title={o.status === "Cancelled" || o.status === "Delivered" ? "Cannot cancel this order" : "Cancel"}
                          disabled={o.status === "Cancelled" || o.status === "Delivered"}
                          className="p-1.5 rounded-md transition-colors shrink-0 disabled:pointer-events-none"
                          style={{
                            color: o.status === "Cancelled" || o.status === "Delivered" ? "var(--muted-foreground)" : "var(--error)",
                            opacity: o.status === "Cancelled" || o.status === "Delivered" ? 0.5 : 1,
                          }}
                          onMouseEnter={e => { if (o.status !== "Cancelled" && o.status !== "Delivered") e.currentTarget.style.background = "var(--error-bg)"; }}
                          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
                        ><XCircle className="h-3.5 w-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4">
          <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>
            Showing {(page-1)*perPage+1}–{Math.min(page*perPage, sorted.length)} of {sorted.length}
          </span>
          <div className="flex items-center gap-1">
            <button disabled={page===1} onClick={() => setPage(p=>p-1)} className="p-1.5 rounded-md disabled:opacity-30" style={{ color: "var(--foreground)" }}><ChevronLeft className="h-3.5 w-3.5" /></button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)}
                className="h-7 min-w-7 rounded-md px-2 text-xs font-bold transition-all"
                style={{ background: page === p ? "var(--accent)" : "transparent", color: page === p ? "var(--accent-foreground)" : "var(--muted-foreground)" }}
              >{p}</button>
            ))}
            <button disabled={page===totalPages} onClick={() => setPage(p=>p+1)} className="p-1.5 rounded-md disabled:opacity-30" style={{ color: "var(--foreground)" }}><ChevronRight className="h-3.5 w-3.5" /></button>
          </div>
        </div>
      )}

      {/* View Order Modal */}
      {viewOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "var(--surface-overlay)" }} onClick={() => setViewOrder(null)}>
          <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl p-6 animate-modal-enter"
            style={{ background: "var(--popover)", border: "1px solid var(--glass-border)", boxShadow: "0 24px 64px rgba(0,0,0,0.3)" }}
            onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>Order {viewOrder.id}</h2>
              <button onClick={() => setViewOrder(null)} className="p-1 rounded-md" style={{ color: "var(--muted-foreground)" }}><X className="h-4 w-4" /></button>
            </div>
            {/* Status badge */}
            <div className="mb-4">
              <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
                style={{ background: STATUS_COLORS[viewOrder.status].bg, color: STATUS_COLORS[viewOrder.status].color, border: `1px solid ${STATUS_COLORS[viewOrder.status].border}` }}>
                <span className="h-2 w-2 rounded-full" style={{ background: STATUS_COLORS[viewOrder.status].border }} />
                {viewOrder.status}
              </span>
              {viewOrder.cancellationReason && <p className="mt-2 text-xs rounded-lg p-2" style={{ background: "var(--error-bg)", color: "var(--error-foreground)" }}>Reason: {viewOrder.cancellationReason}</p>}
            </div>
            {/* Details grid */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                ["Customer", `${viewOrder.customer} (${viewOrder.company})`],
                ["Email", viewOrder.email],
                ["Route", `${viewOrder.originPort} (${viewOrder.originCode}) → ${viewOrder.destPort} (${viewOrder.destCode})`],
                ["Container Type", viewOrder.containerType],
                ["Commodity", viewOrder.commodity],
                ["Weight/Container", `${viewOrder.weightPerContainer.toLocaleString()} kg`],
                ["Container Count", String(viewOrder.containerCount)],
                ["Agreed Rate", `$${viewOrder.agreedRate.toLocaleString()}/container`],
                ["Total Value", `$${(viewOrder.agreedRate * viewOrder.containerCount).toLocaleString()}`],
                ["Hazmat", viewOrder.hazmat ? "Yes" : "No"],
                ["BL Release", viewOrder.blReleaseType],
                ["Loading Date", viewOrder.loadingDate],
                ["ETA", viewOrder.eta],
                ["Created", viewOrder.createdAt],
                ["Created By", viewOrder.createdBy],
              ].map(([label, val]) => (
                <div key={label} className="rounded-lg p-2" style={{ background: "var(--glass-bg)" }}>
                  <div className="text-[10px] uppercase font-bold tracking-wider mb-0.5" style={{ color: "var(--muted-foreground)" }}>{label}</div>
                  <div className="text-xs font-semibold" style={{ color: "var(--foreground)" }}>{val}</div>
                </div>
              ))}
            </div>
            {/* Containers & BLs */}
            {viewOrder.containers.length > 0 && (
              <div className="mb-3">
                <div className="text-[10px] uppercase font-bold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>Containers</div>
                <div className="flex flex-wrap gap-1">{viewOrder.containers.map(c => (
                  <span key={c} className="rounded-md px-2 py-0.5 text-[10px] font-mono font-bold" style={{ background: "var(--info-bg)", color: "var(--info-foreground)" }}>{c}</span>
                ))}</div>
              </div>
            )}
            {viewOrder.bls.length > 0 && (
              <div className="mb-3">
                <div className="text-[10px] uppercase font-bold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>Bills of Lading</div>
                <div className="flex flex-wrap gap-1">{viewOrder.bls.map(b => (
                  <span key={b} className="rounded-md px-2 py-0.5 text-[10px] font-mono font-bold" style={{ background: "var(--success-bg)", color: "var(--success-foreground)" }}>{b}</span>
                ))}</div>
              </div>
            )}
            {/* Audit trail */}
            <div className="mb-3">
              <div className="text-[10px] uppercase font-bold tracking-wider mb-2" style={{ color: "var(--muted-foreground)" }}>Status History</div>
              <div className="space-y-2">
                {viewOrder.statusHistory.map((h, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="flex flex-col items-center">
                      <div className="h-2.5 w-2.5 rounded-full mt-1" style={{ background: "var(--accent)" }} />
                      {i < viewOrder.statusHistory.length - 1 && <div className="w-px flex-1 min-h-4" style={{ background: "var(--border)" }} />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold" style={{ color: "var(--foreground)" }}>{h.status}</span>
                        <span className="text-[10px]" style={{ color: "var(--muted-foreground)" }}>{h.date}</span>
                      </div>
                      <p className="text-[10px]" style={{ color: "var(--muted-foreground)" }}>{h.note} — {h.by}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Notes */}
            {viewOrder.notes.length > 0 && (
              <div>
                <div className="text-[10px] uppercase font-bold tracking-wider mb-2" style={{ color: "var(--muted-foreground)" }}>Internal Notes</div>
                {viewOrder.notes.map(n => (
                  <div key={n.id} className="rounded-lg p-2 mb-1" style={{ background: "var(--glass-bg)" }}>
                    <p className="text-xs" style={{ color: "var(--foreground)" }}>{n.text}</p>
                    <p className="text-[10px] mt-1" style={{ color: "var(--muted-foreground)" }}>— {n.by}, {n.at}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Cancel Order Dialog */}
      {cancelOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "var(--surface-overlay)" }} onClick={() => setCancelOrder(null)}>
          <div className="w-full max-w-md rounded-2xl p-6 animate-modal-enter"
            style={{ background: "var(--popover)", border: "2px solid var(--error)", boxShadow: "0 0 40px var(--glow-danger)", borderTop: "4px solid var(--error)" }}
            onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full" style={{ background: "var(--error-bg)" }}>
                <AlertTriangle className="h-5 w-5" style={{ color: "var(--error)" }} />
              </div>
              <div>
                <h3 className="text-base font-bold" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>Cancel Order {cancelOrder.id}?</h3>
                <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>This action cannot be undone.</p>
              </div>
            </div>
            <div className="rounded-lg p-3 mb-4" style={{ background: "var(--error-bg)", border: "1px solid var(--error)" }}>
              <p className="text-xs" style={{ color: "var(--error-foreground)" }}>
                {cancelOrder.customer} — {cancelOrder.originPort} → {cancelOrder.destPort} — {cancelOrder.containerCount}x {cancelOrder.containerType}
              </p>
            </div>
            <label className="block text-xs font-bold mb-1" style={{ color: "var(--foreground)" }}>Cancellation Reason <span style={{ color: "var(--error)" }}>*</span></label>
            <textarea value={cancelReason} onChange={e => setCancelReason(e.target.value)}
              rows={3} placeholder="Please provide a reason for cancellation..."
              className="w-full rounded-lg p-3 text-xs outline-none resize-none"
              style={{ background: "var(--input)", border: "1px solid var(--input-border)", color: "var(--foreground)" }}
            />
            <div className="flex items-center justify-end gap-3 mt-4">
              <button onClick={() => setCancelOrder(null)} className="px-4 py-2 text-xs font-semibold rounded-lg" style={{ color: "var(--muted-foreground)" }}>Keep Order</button>
              <button
                disabled={!cancelReason.trim()}
                onClick={() => { onCancelOrder(cancelOrder.id, cancelReason); setCancelOrder(null); showToast(`Order ${cancelOrder.id} cancelled.`, "warning"); }}
                className="px-4 py-2 text-xs font-bold rounded-lg transition-all disabled:opacity-40"
                style={{ background: "var(--error)", color: "#FFF", boxShadow: cancelReason.trim() ? "0 4px 16px var(--glow-danger)" : "none" }}
              >Cancel Order</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
