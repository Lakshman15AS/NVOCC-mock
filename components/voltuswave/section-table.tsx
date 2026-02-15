"use client";

import { useState } from "react";
import { ArrowUpDown, ChevronLeft, ChevronRight, MoreHorizontal, Eye, Download, Trash2 } from "lucide-react";

interface Row {
  id: string;
  route: string;
  status: string;
  statusColor: string;
  statusBg: string;
  containers: string;
}

const DATA: Row[] = [
  { id: "ORD-20260189", route: "INNSA \u2192 AEJEA", status: "In Transit", statusColor: "var(--warning-foreground)", statusBg: "var(--warning-bg)", containers: "3x 40ft HC" },
  { id: "ORD-20260192", route: "CNSHA \u2192 NLRTM", status: "Booked", statusColor: "var(--info-foreground)", statusBg: "var(--info-bg)", containers: "2x 20ft Dry" },
  { id: "ORD-20260195", route: "SGSIN \u2192 GBFXT", status: "Delivered", statusColor: "var(--success-foreground)", statusBg: "var(--success-bg)", containers: "1x 40ft Reefer" },
  { id: "ORD-20260201", route: "KRPUS \u2192 USLAX", status: "Arrived", statusColor: "#8B5CF6", statusBg: "rgba(139,92,246,0.12)", containers: "5x 40ft HC" },
  { id: "ORD-20260204", route: "DEHAM \u2192 LKCMB", status: "Cancelled", statusColor: "var(--error-foreground)", statusBg: "var(--error-bg)", containers: "2x 20ft OT" },
];

const ALL_DATA = [...DATA, ...DATA.slice(0, 2).map((r, i) => ({ ...r, id: `ORD-202602${10 + i}` })), ...DATA.slice(2, 5).map((r, i) => ({ ...r, id: `ORD-202602${15 + i}` })), ...DATA.slice(0, 2).map((r, i) => ({ ...r, id: `ORD-202602${20 + i}` }))];

type SortKey = "id" | "route" | "status" | "containers";
type SortDir = "asc" | "desc";

export function SectionTable() {
  const [sortKey, setSortKey] = useState<SortKey>("id");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const perPage = 5;

  const sorted = [...ALL_DATA].sort((a, b) => {
    const v = a[sortKey].localeCompare(b[sortKey]);
    return sortDir === "asc" ? v : -v;
  });

  const totalPages = Math.ceil(sorted.length / perPage);
  const paged = sorted.slice(page * perPage, (page + 1) * perPage);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
  };

  const headers: { key: SortKey; label: string }[] = [
    { key: "id", label: "Order ID" },
    { key: "route", label: "Route" },
    { key: "status", label: "Status" },
    { key: "containers", label: "Containers" },
  ];

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-heading)" }}>Data Table</h2>
      <div className="overflow-hidden rounded-2xl" style={{ border: "1px solid var(--card-border)" }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "var(--glass-bg)", backdropFilter: "blur(8px)" }}>
                {headers.map((h) => (
                  <th key={h.key} className="px-4 py-3 text-left">
                    <button
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider transition-colors"
                      style={{ color: sortKey === h.key ? "var(--accent)" : "var(--muted-foreground)" }}
                      onClick={() => toggleSort(h.key)}
                    >
                      {h.label}
                      <ArrowUpDown className="h-3 w-3" style={{ transform: sortKey === h.key && sortDir === "desc" ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
                    </button>
                  </th>
                ))}
                <th className="px-4 py-3 text-right">
                  <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {paged.map((row, i) => (
                <tr
                  key={row.id}
                  className="group cursor-pointer transition-all duration-200"
                  style={{
                    background: selectedId === row.id ? "var(--surface-selected)" : i % 2 ? "var(--surface-card)" : "transparent",
                    borderLeft: selectedId === row.id ? "3px solid var(--accent)" : "3px solid transparent",
                  }}
                  onMouseEnter={(e) => { if (selectedId !== row.id) e.currentTarget.style.background = "var(--surface-table-hover)"; e.currentTarget.style.transform = "translateX(2px)"; }}
                  onMouseLeave={(e) => { if (selectedId !== row.id) e.currentTarget.style.background = i % 2 ? "var(--surface-card)" : "transparent"; e.currentTarget.style.transform = "translateX(0)"; }}
                  onClick={() => setSelectedId(selectedId === row.id ? null : row.id)}
                >
                  <td className="px-4 py-3 font-mono text-xs font-medium" style={{ color: "var(--accent)" }}>{row.id}</td>
                  <td className="px-4 py-3" style={{ color: "var(--foreground)" }}>{row.route}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium" style={{ background: row.statusBg, color: row.statusColor }}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs" style={{ color: "var(--foreground)" }}>{row.containers}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="relative inline-block">
                      <button
                        className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors"
                        style={{ color: "var(--muted-foreground)" }}
                        onClick={(e) => { e.stopPropagation(); setOpenMenu(openMenu === row.id ? null : row.id); }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-table-hover)")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                      {openMenu === row.id && (
                        <div className="absolute right-0 top-full z-30 mt-1 w-40 overflow-hidden rounded-xl py-1 backdrop-blur-xl" style={{ background: "var(--popover)", border: "1px solid var(--glass-border)", boxShadow: "0 8px 30px rgba(0,0,0,0.18)" }}>
                          {[
                            { icon: <Eye className="h-3.5 w-3.5" />, label: "View Details" },
                            { icon: <Download className="h-3.5 w-3.5" />, label: "Download BL" },
                            { icon: <Trash2 className="h-3.5 w-3.5" />, label: "Cancel Order" },
                          ].map((action) => (
                            <button
                              key={action.label}
                              className="flex w-full items-center gap-2 px-3 py-2 text-xs transition-colors"
                              style={{ color: action.label === "Cancel Order" ? "var(--error)" : "var(--popover-foreground)" }}
                              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-table-hover)")}
                              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                              onClick={(e) => { e.stopPropagation(); setOpenMenu(null); }}
                            >
                              {action.icon} {action.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3" style={{ background: "var(--glass-bg)", borderTop: "1px solid var(--card-border)" }}>
          <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>
            Showing {page * perPage + 1}-{Math.min((page + 1) * perPage, ALL_DATA.length)} of {ALL_DATA.length}
          </span>
          <div className="flex items-center gap-1">
            <button
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
              className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors disabled:opacity-40"
              style={{ color: "var(--foreground)" }}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-medium transition-all"
                style={{
                  background: page === i ? "var(--accent)" : "transparent",
                  color: page === i ? "var(--accent-foreground)" : "var(--foreground)",
                }}
              >
                {i + 1}
              </button>
            ))}
            <button
              disabled={page === totalPages - 1}
              onClick={() => setPage(page + 1)}
              className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors disabled:opacity-40"
              style={{ color: "var(--foreground)" }}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
