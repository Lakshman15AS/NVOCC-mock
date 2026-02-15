"use client";

import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import {
  Search, X, ChevronLeft, ChevronRight, ChevronUp, ChevronDown,
  Users, UserPlus, UserCheck, UserX, Phone, Mail, MapPin, Box,
  Clock, CheckCircle, AlertCircle, RefreshCw, Eye, ArrowUpRight,
} from "lucide-react";

// ═══════════════════════════════════════════
// TYPES
// ═══════════════════════════════════════════
type LeadStatus = "New" | "Contacted" | "Converted" | "Lost";

interface TimelineEntry {
  status: string;
  date: string;
}

interface GuestLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  route: string;
  containerType: string;
  containerCount: number;
  commodity: string;
  weight: string;
  submitted: string;
  status: LeadStatus;
  timeline: TimelineEntry[];
}

// ═══════════════════════════════════════════
// SEED DATA (10 Leads)
// ═══════════════════════════════════════════
const SEED_LEADS: GuestLead[] = [
  {
    id: "LEAD-001", name: "Amit Verma",
    email: "amit.verma@gmail.com", phone: "+91-99001-44521",
    route: "Nhava Sheva \u2192 Jebel Ali", containerType: "40GP", containerCount: 2,
    commodity: "Auto Parts", weight: "18 MT",
    submitted: "2026-02-13T10:30:00", status: "New",
    timeline: [{ status: "Created as New", date: "2026-02-13T10:30:00" }],
  },
  {
    id: "LEAD-002", name: "Fatima Al-Rashid",
    email: "fatima@alrashidtrade.ae", phone: "+971-50-882-3344",
    route: "Mundra \u2192 Djibouti", containerType: "20GP", containerCount: 1,
    commodity: "Textiles", weight: "12 MT",
    submitted: "2026-02-12T14:15:00", status: "Contacted",
    timeline: [
      { status: "Created as New", date: "2026-02-12T14:15:00" },
      { status: "Marked as Contacted", date: "2026-02-13T09:00:00" },
    ],
  },
  {
    id: "LEAD-003", name: "Chen Wei",
    email: "chen.wei@shenzhenimp.cn", phone: "+86-138-0013-5566",
    route: "Chennai \u2192 Shanghai", containerType: "40HC", containerCount: 3,
    commodity: "Electronics Components", weight: "22 MT",
    submitted: "2026-02-10T09:00:00", status: "Converted",
    timeline: [
      { status: "Created as New", date: "2026-02-10T09:00:00" },
      { status: "Marked as Contacted", date: "2026-02-11T11:00:00" },
      { status: "Converted to Customer", date: "2026-02-12T15:30:00" },
    ],
  },
  {
    id: "LEAD-004", name: "Sarah Johnson",
    email: "sarah.j@usimporters.com", phone: "+1-415-555-8899",
    route: "Nhava Sheva \u2192 New York", containerType: "40GP", containerCount: 5,
    commodity: "Garments", weight: "14 MT",
    submitted: "2026-02-09T16:45:00", status: "New",
    timeline: [{ status: "Created as New", date: "2026-02-09T16:45:00" }],
  },
  {
    id: "LEAD-005", name: "Ravi Shankar",
    email: "ravi@shankarexports.in", phone: "+91-98334-67890",
    route: "Mundra \u2192 Felixstowe", containerType: "20GP", containerCount: 2,
    commodity: "Handicrafts", weight: "8 MT",
    submitted: "2026-02-07T11:20:00", status: "Lost",
    timeline: [
      { status: "Created as New", date: "2026-02-07T11:20:00" },
      { status: "Marked as Contacted", date: "2026-02-08T10:00:00" },
      { status: "Marked as Lost", date: "2026-02-10T16:00:00" },
    ],
  },
  {
    id: "LEAD-006", name: "Maria Santos",
    email: "maria@braziltrade.br", phone: "+55-11-98765-4321",
    route: "Chennai \u2192 Santos", containerType: "20RF", containerCount: 1,
    commodity: "Frozen Seafood", weight: "16 MT",
    submitted: "2026-02-06T08:00:00", status: "Contacted",
    timeline: [
      { status: "Created as New", date: "2026-02-06T08:00:00" },
      { status: "Marked as Contacted", date: "2026-02-07T14:30:00" },
    ],
  },
  {
    id: "LEAD-007", name: "Tariq Hassan",
    email: "tariq@hassanimports.pk", phone: "+92-321-555-7890",
    route: "Nhava Sheva \u2192 Karachi", containerType: "20GP", containerCount: 4,
    commodity: "Chemicals", weight: "20 MT",
    submitted: "2026-02-05T13:30:00", status: "New",
    timeline: [{ status: "Created as New", date: "2026-02-05T13:30:00" }],
  },
  {
    id: "LEAD-008", name: "Lisa Chen",
    email: "lisa.chen@hklogistics.hk", phone: "+852-9123-4567",
    route: "Mundra \u2192 Hong Kong", containerType: "40GP", containerCount: 2,
    commodity: "Machinery", weight: "25 MT",
    submitted: "2026-02-04T10:00:00", status: "Contacted",
    timeline: [
      { status: "Created as New", date: "2026-02-04T10:00:00" },
      { status: "Marked as Contacted", date: "2026-02-05T16:00:00" },
    ],
  },
  {
    id: "LEAD-009", name: "Kofi Mensah",
    email: "kofi@accratrading.gh", phone: "+233-24-555-6789",
    route: "Chennai \u2192 Tema", containerType: "20GP", containerCount: 3,
    commodity: "Rice", weight: "24 MT",
    submitted: "2026-02-02T15:45:00", status: "New",
    timeline: [{ status: "Created as New", date: "2026-02-02T15:45:00" }],
  },
  {
    id: "LEAD-010", name: "Elena Petrova",
    email: "elena@rusimport.ru", phone: "+7-495-555-1234",
    route: "Nhava Sheva \u2192 St. Petersburg", containerType: "40HC", containerCount: 1,
    commodity: "Pharmaceuticals", weight: "10 MT",
    submitted: "2026-01-30T09:15:00", status: "Lost",
    timeline: [
      { status: "Created as New", date: "2026-01-30T09:15:00" },
      { status: "Marked as Contacted", date: "2026-02-01T11:00:00" },
      { status: "Marked as Lost", date: "2026-02-03T09:00:00" },
    ],
  },
];

// ═══════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════
const STATUS_CONFIG: Record<LeadStatus, { color: string; bg: string; glow: string; icon: React.ElementType }> = {
  New:       { color: "#92400E", bg: "#FEF3C7", glow: "rgba(251,191,36,0.35)", icon: AlertCircle },
  Contacted: { color: "#1E40AF", bg: "#DBEAFE", glow: "rgba(59,130,246,0.25)", icon: Phone },
  Converted: { color: "#065F46", bg: "#D1FAE5", glow: "rgba(16,185,129,0.30)", icon: CheckCircle },
  Lost:      { color: "#991B1B", bg: "#FEE2E2", glow: "rgba(239,68,68,0.25)", icon: UserX },
};

const CONTAINER_TYPES = ["20GP", "40GP", "40HC", "20RF", "40RH"];

function relativeTime(dateStr: string): string {
  const d = new Date(dateStr);
  const now = new Date("2026-02-14T12:00:00");
  const diffMs = now.getTime() - d.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays < 1) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) > 1 ? "s" : ""} ago`;
  return `${Math.floor(diffDays / 30)} month${Math.floor(diffDays / 30) > 1 ? "s" : ""} ago`;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleString("en-US", {
    month: "short", day: "numeric", year: "numeric",
    hour: "numeric", minute: "2-digit", hour12: true,
  });
}

function getInitials(name: string) {
  return name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
}

// ═══════════════════════════════════════════
// CONFIRMATION DIALOG
// ═══════════════════════════════════════════
function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  confirmColor,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  confirmColor: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      style={{ background: "var(--surface-overlay)" }}
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-2xl p-6 border"
        style={{
          background: "var(--card)",
          borderColor: "var(--card-border)",
          backdropFilter: "blur(24px)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-bold font-sans mb-2" style={{ color: "var(--foreground)" }}>
          {title}
        </h3>
        <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--muted-foreground)" }}>
          {message}
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg text-sm font-medium border transition-colors"
            style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors"
            style={{ background: confirmColor }}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
// LEAD DETAIL MODAL
// ═══════════════════════════════════════════
function LeadDetailModal({
  lead,
  onClose,
  onStatusChange,
  showToast,
}: {
  lead: GuestLead;
  onClose: () => void;
  onStatusChange: (id: string, newStatus: LeadStatus) => void;
  showToast: (msg: string, type?: string) => void;
}) {
  const cfg = STATUS_CONFIG[lead.status];
  const StatusIcon = cfg.icon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-end"
      style={{ background: "var(--surface-overlay)" }}
      onClick={onClose}
    >
      <div
        className="h-full w-full max-w-lg overflow-y-auto border-l animate-in slide-in-from-right-5 duration-300"
        style={{
          background: "var(--background)",
          borderColor: "var(--border)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b" style={{ borderColor: "var(--border)", background: "var(--background)" }}>
          <div className="flex items-center gap-3">
            <div
              className="h-10 w-10 rounded-full flex items-center justify-center text-sm font-bold font-mono"
              style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-dark))", color: "#FFF" }}
            >
              {getInitials(lead.name)}
            </div>
            <div>
              <h2 className="text-lg font-bold font-sans" style={{ color: "var(--foreground)" }}>{lead.name}</h2>
              <p className="text-xs font-mono" style={{ color: "var(--muted-foreground)" }}>{lead.id}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg transition-colors" style={{ color: "var(--muted-foreground)" }}>
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Contact */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--muted-foreground)" }}>Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4" style={{ color: "var(--accent)" }} />
                <a href={`mailto:${lead.email}`} className="text-sm font-medium" style={{ color: "var(--accent)" }}>{lead.email}</a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4" style={{ color: "var(--accent)" }} />
                <a href={`tel:${lead.phone}`} className="text-sm" style={{ color: "var(--foreground)" }}>{lead.phone}</a>
              </div>
            </div>
          </section>

          {/* RFQ Details */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--muted-foreground)" }}>RFQ Details</h3>
            <div
              className="grid grid-cols-2 gap-3 rounded-xl p-4 border"
              style={{ background: "var(--card)", borderColor: "var(--card-border)" }}
            >
              <div>
                <p className="text-xs mb-1" style={{ color: "var(--muted-foreground)" }}>Route</p>
                <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>{lead.route}</p>
              </div>
              <div>
                <p className="text-xs mb-1" style={{ color: "var(--muted-foreground)" }}>Container</p>
                <p className="text-sm font-mono font-medium" style={{ color: "var(--foreground)" }}>{lead.containerCount} x {lead.containerType}</p>
              </div>
              <div>
                <p className="text-xs mb-1" style={{ color: "var(--muted-foreground)" }}>Commodity</p>
                <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>{lead.commodity}</p>
              </div>
              <div>
                <p className="text-xs mb-1" style={{ color: "var(--muted-foreground)" }}>Weight</p>
                <p className="text-sm font-mono font-medium" style={{ color: "var(--foreground)" }}>{lead.weight}</p>
              </div>
            </div>
          </section>

          {/* Submitted */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--muted-foreground)" }}>Submitted</h3>
            <p className="text-sm" style={{ color: "var(--foreground)" }}>{formatDate(lead.submitted)}</p>
          </section>

          {/* Status + Actions */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--muted-foreground)" }}>Status</h3>
            <div className="flex items-center gap-3 mb-4">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
                style={{ background: cfg.bg, color: cfg.color }}
              >
                <StatusIcon className="h-3.5 w-3.5" />
                {lead.status}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {lead.status === "New" && (
                <>
                  <button
                    onClick={() => { onStatusChange(lead.id, "Contacted"); onClose(); }}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all"
                    style={{ borderColor: "#3B82F6", color: "#3B82F6" }}
                  >
                    Mark Contacted
                  </button>
                  <button
                    onClick={() => { onStatusChange(lead.id, "Converted"); onClose(); }}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-white transition-all"
                    style={{ background: "#10B981" }}
                  >
                    Convert
                  </button>
                  <button
                    onClick={() => { onStatusChange(lead.id, "Lost"); onClose(); }}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all"
                    style={{ borderColor: "#EF4444", color: "#EF4444" }}
                  >
                    Mark Lost
                  </button>
                </>
              )}
              {lead.status === "Contacted" && (
                <>
                  <button
                    onClick={() => { onStatusChange(lead.id, "Converted"); onClose(); }}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-white transition-all"
                    style={{ background: "#10B981" }}
                  >
                    Convert
                  </button>
                  <button
                    onClick={() => { onStatusChange(lead.id, "Lost"); onClose(); }}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all"
                    style={{ borderColor: "#EF4444", color: "#EF4444" }}
                  >
                    Mark Lost
                  </button>
                </>
              )}
              {lead.status === "Converted" && (
                <button
                  onClick={() => { showToast(`Opening customer profile for ${lead.name}...`, "info"); onClose(); }}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all"
                  style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
                >
                  View Customer
                </button>
              )}
              {lead.status === "Lost" && (
                <button
                  onClick={() => { onStatusChange(lead.id, "New"); onClose(); }}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all"
                  style={{ borderColor: "var(--muted-foreground)", color: "var(--muted-foreground)" }}
                >
                  <RefreshCw className="h-3 w-3 inline mr-1" />
                  Reopen
                </button>
              )}
            </div>
          </section>

          {/* Timeline */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--muted-foreground)" }}>Timeline</h3>
            <div className="space-y-0">
              {lead.timeline.map((entry, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div
                      className="h-2.5 w-2.5 rounded-full mt-1.5"
                      style={{ background: i === lead.timeline.length - 1 ? "var(--accent)" : "var(--muted-foreground)", opacity: i === lead.timeline.length - 1 ? 1 : 0.4 }}
                    />
                    {i < lead.timeline.length - 1 && (
                      <div className="w-px flex-1 my-1" style={{ background: "var(--border)" }} />
                    )}
                  </div>
                  <div className="pb-4">
                    <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>{entry.status}</p>
                    <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>{formatDate(entry.date)}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
// STATUS BADGE COMPONENT
// ═══════════════════════════════════════════
function StatusBadge({ status }: { status: LeadStatus }) {
  const cfg = STATUS_CONFIG[status];
  const Icon = cfg.icon;
  return (
    <span
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold transition-all"
      style={{
        background: cfg.bg,
        color: cfg.color,
        boxShadow: `0 0 8px ${cfg.glow}`,
        opacity: status === "Lost" ? 0.7 : 1,
      }}
    >
      {status === "New" && (
        <span className="relative flex h-2 w-2 mr-0.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: cfg.color }} />
          <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: cfg.color }} />
        </span>
      )}
      {status === "Converted" && <Icon className="h-3 w-3" />}
      {status}
    </span>
  );
}

// ═══════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════
interface AdminGuestLeadsProps {
  showToast: (msg: string, type?: string) => void;
}

export function AdminGuestLeads({ showToast }: AdminGuestLeadsProps) {
  const [leads, setLeads] = useState<GuestLead[]>(SEED_LEADS);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | LeadStatus>("All");
  const [containerFilter, setContainerFilter] = useState("All");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sortCol, setSortCol] = useState<"name" | "submitted" | "status">("submitted");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const [selectedLead, setSelectedLead] = useState<GuestLead | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    title: string;
    message: string;
    confirmLabel: string;
    confirmColor: string;
    onConfirm: () => void;
  } | null>(null);
  const [rowsVisible, setRowsVisible] = useState(false);
  const perPage = 8;

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(t);
  }, [search]);

  // Staggered row reveal
  useEffect(() => {
    const t = setTimeout(() => setRowsVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  // KPIs from live state
  const kpis = useMemo(() => ({
    total: leads.length,
    new: leads.filter((l) => l.status === "New").length,
    contacted: leads.filter((l) => l.status === "Contacted").length,
    converted: leads.filter((l) => l.status === "Converted").length,
  }), [leads]);

  // Filter + sort
  const filtered = useMemo(() => {
    let result = [...leads];
    // Search
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          l.email.toLowerCase().includes(q) ||
          l.phone.toLowerCase().includes(q) ||
          l.route.toLowerCase().includes(q)
      );
    }
    // Status
    if (statusFilter !== "All") {
      result = result.filter((l) => l.status === statusFilter);
    }
    // Container
    if (containerFilter !== "All") {
      result = result.filter((l) => l.containerType === containerFilter);
    }
    // Date range
    if (dateFrom) {
      result = result.filter((l) => new Date(l.submitted) >= new Date(dateFrom));
    }
    if (dateTo) {
      const end = new Date(dateTo);
      end.setHours(23, 59, 59);
      result = result.filter((l) => new Date(l.submitted) <= end);
    }
    // Sort
    result.sort((a, b) => {
      let cmp = 0;
      if (sortCol === "name") cmp = a.name.localeCompare(b.name);
      else if (sortCol === "submitted") cmp = new Date(a.submitted).getTime() - new Date(b.submitted).getTime();
      else if (sortCol === "status") {
        const order: Record<LeadStatus, number> = { New: 0, Contacted: 1, Converted: 2, Lost: 3 };
        cmp = order[a.status] - order[b.status];
      }
      return sortDir === "asc" ? cmp : -cmp;
    });
    return result;
  }, [leads, debouncedSearch, statusFilter, containerFilter, dateFrom, dateTo, sortCol, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  // Reset page on filter change
  useEffect(() => { setPage(1); }, [debouncedSearch, statusFilter, containerFilter, dateFrom, dateTo]);

  const clearFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setStatusFilter("All");
    setContainerFilter("All");
    setDateFrom("");
    setDateTo("");
  };

  const hasActiveFilters = search || statusFilter !== "All" || containerFilter !== "All" || dateFrom || dateTo;

  // Status change handler
  const handleStatusChange = useCallback((id: string, newStatus: LeadStatus) => {
    const lead = leads.find((l) => l.id === id);
    if (!lead) return;

    const doChange = () => {
      const now = new Date().toISOString();
      setLeads((prev) =>
        prev.map((l) =>
          l.id === id
            ? {
                ...l,
                status: newStatus,
                timeline: [
                  ...l.timeline,
                  {
                    status:
                      newStatus === "Contacted" ? "Marked as Contacted"
                      : newStatus === "Converted" ? "Converted to Customer"
                      : newStatus === "Lost" ? "Marked as Lost"
                      : "Reopened as New",
                    date: now,
                  },
                ],
              }
            : l
        )
      );
      if (newStatus === "Contacted") showToast("Lead marked as contacted", "info");
      else if (newStatus === "Converted") showToast(`${lead.name} converted to customer!`, "success");
      else if (newStatus === "Lost") showToast("Lead marked as lost", "warning");
      else if (newStatus === "New") showToast("Lead reopened", "info");
      setConfirmDialog(null);
    };

    // Confirmation dialogs for Convert and Lost
    if (newStatus === "Converted") {
      setConfirmDialog({
        open: true,
        title: "Convert Lead",
        message: `Convert ${lead.name} to a registered customer? This will create a customer account with their email.`,
        confirmLabel: "Confirm",
        confirmColor: "#10B981",
        onConfirm: doChange,
      });
    } else if (newStatus === "Lost") {
      setConfirmDialog({
        open: true,
        title: "Mark as Lost",
        message: `Mark ${lead.name} as a lost lead? They submitted an RFQ for ${lead.route}.`,
        confirmLabel: "Confirm",
        confirmColor: "#EF4444",
        onConfirm: doChange,
      });
    } else {
      doChange();
    }
  }, [leads, showToast]);

  const toggleSort = (col: "name" | "submitted" | "status") => {
    if (sortCol === col) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortCol(col); setSortDir("asc"); }
  };

  const SortIcon = ({ col }: { col: "name" | "submitted" | "status" }) => {
    if (sortCol !== col) return <ChevronDown className="h-3 w-3 opacity-30" />;
    return sortDir === "asc" ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />;
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold font-sans" style={{ color: "var(--foreground)" }}>
          Guest Leads
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--muted-foreground)" }}>
          Track and convert guest RFQ submissions
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Leads", value: kpis.total, icon: Users, color: "var(--foreground)", bg: "var(--card)", border: "var(--card-border)" },
          { label: "New", value: kpis.new, icon: AlertCircle, color: "#92400E", bg: "#FEF3C7", border: "rgba(251,191,36,0.3)" },
          { label: "Contacted", value: kpis.contacted, icon: Phone, color: "#1E40AF", bg: "#DBEAFE", border: "rgba(59,130,246,0.3)" },
          { label: "Converted", value: kpis.converted, icon: CheckCircle, color: "#065F46", bg: "#D1FAE5", border: "rgba(16,185,129,0.3)" },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-xl p-4 border transition-all"
              style={{ background: kpi.bg, borderColor: kpi.border }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: kpi.color, opacity: 0.7 }}>
                  {kpi.label}
                </span>
                <Icon className="h-4 w-4" style={{ color: kpi.color, opacity: 0.5 }} />
              </div>
              <p className="text-2xl font-bold font-mono" style={{ color: kpi.color }}>{kpi.value}</p>
            </div>
          );
        })}
      </div>

      {/* Search + Filters */}
      <div className="space-y-3 mb-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: "var(--muted-foreground)" }} />
          <input
            type="text"
            placeholder="Search by name, email, phone, route"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-10 py-2.5 rounded-xl border text-sm transition-colors"
            style={{
              background: "var(--input)",
              borderColor: "var(--input-border)",
              color: "var(--foreground)",
            }}
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full transition-colors"
              style={{ color: "var(--muted-foreground)" }}
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Filter Row */}
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as "All" | LeadStatus)}
            className="px-3 py-2 rounded-lg border text-sm"
            style={{ background: "var(--input)", borderColor: "var(--input-border)", color: "var(--foreground)" }}
          >
            <option value="All">All Status</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Converted">Converted</option>
            <option value="Lost">Lost</option>
          </select>

          <select
            value={containerFilter}
            onChange={(e) => setContainerFilter(e.target.value)}
            className="px-3 py-2 rounded-lg border text-sm"
            style={{ background: "var(--input)", borderColor: "var(--input-border)", color: "var(--foreground)" }}
          >
            <option value="All">All Containers</option>
            {CONTAINER_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>

          <div className="flex items-center gap-2">
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-3 py-2 rounded-lg border text-sm"
              style={{ background: "var(--input)", borderColor: "var(--input-border)", color: "var(--foreground)" }}
            />
            <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>to</span>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="px-3 py-2 rounded-lg border text-sm"
              style={{ background: "var(--input)", borderColor: "var(--input-border)", color: "var(--foreground)" }}
            />
          </div>

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-xs font-medium transition-colors"
              style={{ color: "var(--accent)" }}
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="rounded-xl text-center py-16" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <Users className="h-12 w-12 mx-auto mb-3" style={{ color: "var(--muted-foreground)", opacity: 0.4 }} />
          <p className="text-sm font-medium mb-2" style={{ color: "var(--foreground)" }}>
            {hasActiveFilters ? "No leads match your filters" : "No guest leads yet"}
          </p>
          <p className="text-xs mb-4" style={{ color: "var(--muted-foreground)" }}>
            {hasActiveFilters
              ? "Try adjusting your search or filter criteria."
              : "Leads will appear here when guests submit rate quote requests."}
          </p>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="px-4 py-2 rounded-lg text-xs font-semibold transition-colors"
              style={{ color: "var(--accent)" }}
            >
              Clear Filters
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div
            className="hidden md:block overflow-x-auto rounded-xl overflow-hidden"
            style={{ background: "var(--card)", border: "1px solid var(--card-border)", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
          >
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--surface-table-hover)" }}>
                  {[
                    { key: "name" as const, label: "Name", sortable: true },
                    { key: null, label: "Email", sortable: false },
                    { key: null, label: "Phone", sortable: false },
                    { key: null, label: "Route", sortable: false },
                    { key: null, label: "Container", sortable: false },
                    { key: null, label: "Qty", sortable: false },
                    { key: null, label: "Commodity", sortable: false },
                    { key: "submitted" as const, label: "Submitted", sortable: true },
                    { key: "status" as const, label: "Status", sortable: true },
                    { key: null, label: "Actions", sortable: false },
                  ].map((col) => (
                    <th
                      key={col.label}
                      className={`px-4 py-3 text-[10px] uppercase font-semibold tracking-wider ${col.sortable ? "cursor-pointer select-none" : ""} ${col.label === "Qty" ? "text-center" : "text-left"}`}
                      style={{ color: sortCol === col.key ? "var(--accent)" : "var(--muted-foreground)" }}
                      onClick={col.sortable && col.key ? () => toggleSort(col.key!) : undefined}
                    >
                      <span className="inline-flex items-center gap-1">
                        {col.label}
                        {col.sortable && col.key && <SortIcon col={col.key} />}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginated.map((lead) => (
                  <tr
                    key={lead.id}
                    className="transition-colors"
                    style={{ borderTop: "1px solid var(--border)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-table-hover)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <td className="px-4 py-3">
                      <div>
                        <button
                          onClick={() => setSelectedLead(lead)}
                          className="text-sm font-semibold text-left block transition-colors hover:opacity-80"
                          style={{ color: "var(--foreground)" }}
                        >
                          {lead.name}
                        </button>
                        <span className="text-[11px] font-mono" style={{ color: "var(--muted-foreground)" }}>{lead.id}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-medium" style={{ color: "var(--accent)" }} title={lead.email}>{lead.email}</span>
                    </td>
                    <td className="px-4 py-3 text-xs font-mono" style={{ color: "var(--foreground)" }}>
                      {lead.phone}
                    </td>
                    <td className="px-4 py-3 text-xs whitespace-nowrap" style={{ color: "var(--foreground)" }} title={lead.route}>
                      {lead.route}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold" style={{ background: "var(--surface-selected)", color: "var(--accent)" }}>
                        {lead.containerType}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center text-xs font-mono font-semibold" style={{ color: "var(--foreground)" }}>
                      {lead.containerCount}
                    </td>
                    <td className="px-4 py-3 text-xs max-w-[140px] truncate" style={{ color: "var(--muted-foreground)" }} title={lead.commodity}>
                      {lead.commodity}
                    </td>
                    <td className="px-4 py-3 text-xs font-mono" style={{ color: "var(--muted-foreground)" }} title={formatDate(lead.submitted)}>
                      {relativeTime(lead.submitted)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={lead.status} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {lead.status === "New" && (
                          <>
                            <button
                              onClick={() => handleStatusChange(lead.id, "Contacted")}
                              className="px-2.5 py-1 rounded-lg text-xs font-semibold transition-all"
                              style={{ background: "var(--info-bg)", color: "var(--info)" }}
                            >
                              Contacted
                            </button>
                            <button
                              onClick={() => handleStatusChange(lead.id, "Converted")}
                              className="px-2.5 py-1 rounded-lg text-xs font-semibold text-white transition-all"
                              style={{ background: "var(--success)", color: "#FFF" }}
                            >
                              Convert
                            </button>
                            <button
                              onClick={() => handleStatusChange(lead.id, "Lost")}
                              className="px-2.5 py-1 rounded-lg text-xs font-semibold transition-all"
                              style={{ background: "var(--error-bg)", color: "var(--error)" }}
                            >
                              Lost
                            </button>
                          </>
                        )}
                        {lead.status === "Contacted" && (
                          <>
                            <button
                              onClick={() => handleStatusChange(lead.id, "Converted")}
                              className="px-2.5 py-1 rounded-lg text-xs font-semibold text-white transition-all"
                              style={{ background: "var(--success)", color: "#FFF" }}
                            >
                              Convert
                            </button>
                            <button
                              onClick={() => handleStatusChange(lead.id, "Lost")}
                              className="px-2.5 py-1 rounded-lg text-xs font-semibold transition-all"
                              style={{ background: "var(--error-bg)", color: "var(--error)" }}
                            >
                              Lost
                            </button>
                          </>
                        )}
                        {lead.status === "Converted" && (
                          <button
                            onClick={() => showToast(`Opening customer profile for ${lead.name}...`, "info")}
                            className="px-2.5 py-1 rounded-lg text-xs font-semibold transition-all"
                            style={{ background: "var(--surface-selected)", color: "var(--accent)" }}
                          >
                            View Customer
                          </button>
                        )}
                        {lead.status === "Lost" && (
                          <button
                            onClick={() => handleStatusChange(lead.id, "New")}
                            className="px-2.5 py-1 rounded-lg text-xs font-semibold transition-all"
                            style={{ background: "transparent", color: "var(--muted-foreground)", border: "1px solid var(--border)" }}
                          >
                            Reopen
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-3">
            {paginated.map((lead, idx) => (
              <div
                key={lead.id}
                className="rounded-xl p-4 border transition-all"
                style={{
                  background: "var(--card)",
                  borderColor: "var(--card-border)",
                  opacity: rowsVisible ? 1 : 0,
                  transform: rowsVisible ? "translateY(0)" : "translateY(8px)",
                  transition: `opacity 0.3s ease ${idx * 40}ms, transform 0.3s ease ${idx * 40}ms`,
                }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <button
                      onClick={() => setSelectedLead(lead)}
                      className="text-sm font-bold text-left"
                      style={{ color: "var(--foreground)" }}
                    >
                      {lead.name}
                    </button>
                    <p className="text-xs font-mono" style={{ color: "var(--muted-foreground)" }}>{lead.id}</p>
                  </div>
                  <StatusBadge status={lead.status} />
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                  <div>
                    <span style={{ color: "var(--muted-foreground)" }}>Route: </span>
                    <span style={{ color: "var(--foreground)" }}>{lead.route}</span>
                  </div>
                  <div>
                    <span style={{ color: "var(--muted-foreground)" }}>Container: </span>
                    <span className="font-mono" style={{ color: "var(--foreground)" }}>{lead.containerCount}x {lead.containerType}</span>
                  </div>
                  <div>
                    <span style={{ color: "var(--muted-foreground)" }}>Commodity: </span>
                    <span style={{ color: "var(--foreground)" }}>{lead.commodity}</span>
                  </div>
                  <div>
                    <span style={{ color: "var(--muted-foreground)" }}>Submitted: </span>
                    <span style={{ color: "var(--foreground)" }}>{relativeTime(lead.submitted)}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {lead.status === "New" && (
                    <>
                      <button onClick={() => handleStatusChange(lead.id, "Contacted")} className="px-2 py-1 rounded text-xs font-medium border" style={{ borderColor: "#3B82F6", color: "#3B82F6" }}>Mark Contacted</button>
                      <button onClick={() => handleStatusChange(lead.id, "Converted")} className="px-2 py-1 rounded text-xs font-medium text-white" style={{ background: "#10B981" }}>Convert</button>
                      <button onClick={() => handleStatusChange(lead.id, "Lost")} className="px-2 py-1 rounded text-xs font-medium border" style={{ borderColor: "#EF4444", color: "#EF4444" }}>Mark Lost</button>
                    </>
                  )}
                  {lead.status === "Contacted" && (
                    <>
                      <button onClick={() => handleStatusChange(lead.id, "Converted")} className="px-2 py-1 rounded text-xs font-medium text-white" style={{ background: "#10B981" }}>Convert</button>
                      <button onClick={() => handleStatusChange(lead.id, "Lost")} className="px-2 py-1 rounded text-xs font-medium border" style={{ borderColor: "#EF4444", color: "#EF4444" }}>Mark Lost</button>
                    </>
                  )}
                  {lead.status === "Converted" && (
                    <button onClick={() => showToast(`Opening customer profile for ${lead.name}...`, "info")} className="px-2 py-1 rounded text-xs font-medium border" style={{ borderColor: "var(--accent)", color: "var(--accent)" }}>View Customer</button>
                  )}
                  {lead.status === "Lost" && (
                    <button onClick={() => handleStatusChange(lead.id, "New")} className="px-2 py-1 rounded text-xs font-medium border" style={{ borderColor: "var(--muted-foreground)", color: "var(--muted-foreground)" }}>Reopen</button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t" style={{ borderColor: "var(--border)" }}>
            <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
              Showing {(page - 1) * perPage + 1}-{Math.min(page * perPage, filtered.length)} of {filtered.length} leads
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-2 rounded-lg border transition-colors disabled:opacity-30"
                style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-xs font-mono px-2" style={{ color: "var(--foreground)" }}>
                {page} / {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="p-2 rounded-lg border transition-colors disabled:opacity-30"
                style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </>
      )}

      {/* Lead Detail Slide-over */}
      {selectedLead && (
        <LeadDetailModal
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
          onStatusChange={handleStatusChange}
          showToast={showToast}
        />
      )}

      {/* Confirm Dialog */}
      {confirmDialog && (
        <ConfirmDialog
          open={confirmDialog.open}
          title={confirmDialog.title}
          message={confirmDialog.message}
          confirmLabel={confirmDialog.confirmLabel}
          confirmColor={confirmDialog.confirmColor}
          onConfirm={confirmDialog.onConfirm}
          onCancel={() => setConfirmDialog(null)}
        />
      )}
    </div>
  );
}
