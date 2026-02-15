"use client";

import { useState, useMemo, Fragment } from "react";
import {
  ChevronDown, ChevronRight, Download, Shield, X,
  Package, Ship, FileText, Receipt, UserPlus, Settings, DollarSign, Globe, Wheat,
} from "lucide-react";

interface AuditLog {
  id: string;
  timestamp: string;
  admin: string;
  action: string;
  entityType: string;
  entityId: string;
  details: {
    summary: string;
    before: Record<string, any> | null;
    after: Record<string, any>;
  };
}

const SEED_AUDIT_LOGS: AuditLog[] = [
  { id: "LOG-001", timestamp: "2026-02-14T09:45:00", admin: "Priya Sharma", action: "Created", entityType: "Order", entityId: "ORD-20260225", details: { summary: "New order for John Doe", before: null, after: { customer: "John Doe", route: "Chennai → Singapore", containers: "2×20GP", rate: "$1,100", status: "Booked" } } },
  { id: "LOG-002", timestamp: "2026-02-14T09:30:00", admin: "Vikram Singh", action: "Status Change", entityType: "Tracking", entityId: "ORD-20260189", details: { summary: "Tracking status updated", before: { status: "In Transit", eta: "2026-03-02" }, after: { status: "Arrived", location: "Jebel Ali Port", eta: "2026-03-02" } } },
  { id: "LOG-003", timestamp: "2026-02-14T09:15:00", admin: "Priya Sharma", action: "Verified", entityType: "Document", entityId: "DOC-006", details: { summary: "Document verified", before: { status: "Pending" }, after: { status: "Verified", verifiedBy: "Priya Sharma", fileName: "BL_Iyer_224.pdf" } } },
  { id: "LOG-004", timestamp: "2026-02-13T17:00:00", admin: "Neha Gupta", action: "Created", entityType: "Invoice", entityId: "INV-20260055", details: { summary: "Invoice created for Vikram Singh", before: null, after: { customer: "Vikram Singh", orderId: "ORD-20260218", amount: "$8,750.00", status: "Unpaid" } } },
  { id: "LOG-005", timestamp: "2026-02-13T14:00:00", admin: "Priya Sharma", action: "Converted", entityType: "Lead", entityId: "LEAD-003", details: { summary: "Guest lead converted to customer", before: { status: "Contacted", name: "Chen Wei" }, after: { status: "Converted", customerAccount: "Created" } } },
  { id: "LOG-006", timestamp: "2026-02-13T11:00:00", admin: "Arjun Reddy", action: "Updated", entityType: "Lead", entityId: "LEAD-008", details: { summary: "Lead status update", before: { status: "New" }, after: { status: "Contacted", note: "Emailed Lisa Chen with rate info" } } },
  { id: "LOG-007", timestamp: "2026-02-12T16:00:00", admin: "Vikram Singh", action: "Status Change", entityType: "Tracking", entityId: "ORD-20260185", details: { summary: "Tracking status updated", before: { status: "In Transit" }, after: { status: "Arrived", location: "Felixstowe Port" } } },
  { id: "LOG-008", timestamp: "2026-02-12T14:30:00", admin: "Arjun Reddy", action: "Updated", entityType: "Lead", entityId: "LEAD-002", details: { summary: "Lead contacted", before: { status: "New" }, after: { status: "Contacted", note: "Called Fatima Al-Rashid" } } },
  { id: "LOG-009", timestamp: "2026-02-12T10:30:00", admin: "Neha Gupta", action: "Recorded Payment", entityType: "Invoice", entityId: "INV-20260052", details: { summary: "Payment recorded", before: { paidAmount: "$0", status: "Unpaid" }, after: { paidAmount: "$3,000", status: "Partially Paid", method: "Bank Transfer", ref: "NEFT-20260212-4455" } } },
  { id: "LOG-010", timestamp: "2026-02-11T15:00:00", admin: "Priya Sharma", action: "Updated", entityType: "Rate", entityId: "RATE-005", details: { summary: "Rate updated", before: { route: "Chennai → Shanghai", baseRate: "$1,350" }, after: { route: "Chennai → Shanghai", baseRate: "$1,400" } } },
  { id: "LOG-011", timestamp: "2026-02-11T09:00:00", admin: "Neha Gupta", action: "Uploaded", entityType: "Document", entityId: "DOC-017", details: { summary: "Document uploaded", before: null, after: { fileName: "PaymentReceipt_Kumar.pdf", orderId: "ORD-20260165", type: "Payment Receipt" } } },
  { id: "LOG-012", timestamp: "2026-02-10T14:00:00", admin: "Priya Sharma", action: "Created", entityType: "Invoice", entityId: "INV-20260049", details: { summary: "Invoice created for John Doe", before: null, after: { customer: "John Doe", orderId: "ORD-20260225", amount: "$2,850.00" } } },
  { id: "LOG-013", timestamp: "2026-02-10T09:00:00", admin: "Priya Sharma", action: "Deactivated", entityType: "User", entityId: "USR-006", details: { summary: "User account deactivated", before: { status: "Active", name: "Kavita Desai" }, after: { status: "Inactive", reason: "On extended leave" } } },
  { id: "LOG-014", timestamp: "2026-02-09T14:00:00", admin: "Priya Sharma", action: "Created", entityType: "Port", entityId: "PORT-015", details: { summary: "New port added", before: null, after: { code: "BRSSZ", name: "Santos", city: "Santos", country: "Brazil" } } },
  { id: "LOG-015", timestamp: "2026-02-08T11:15:00", admin: "Vikram Singh", action: "Verified", entityType: "Document", entityId: "DOC-008", details: { summary: "Document verified", before: { status: "Pending" }, after: { status: "Verified", fileName: "Invoice_Iyer_175.pdf" } } },
  { id: "LOG-016", timestamp: "2026-02-06T10:00:00", admin: "Rahul Joshi", action: "Status Change", entityType: "Tracking", entityId: "ORD-20260215", details: { summary: "Tracking updated", before: { status: "Booked" }, after: { status: "In Transit", vessel: "MSC Magnifica", eta: "2026-02-20" } } },
  { id: "LOG-017", timestamp: "2026-02-05T14:00:00", admin: "Neha Gupta", action: "Created", entityType: "Invoice", entityId: "INV-20260052", details: { summary: "Invoice for John Doe", before: null, after: { customer: "John Doe", orderId: "ORD-20260189", amount: "$5,850.00" } } },
  { id: "LOG-018", timestamp: "2026-02-04T15:30:00", admin: "Vikram Singh", action: "Uploaded", entityType: "Document", entityId: "DOC-015", details: { summary: "BL uploaded", before: null, after: { fileName: "BL_Kumar_215.pdf", orderId: "ORD-20260215", type: "Bill of Lading" } } },
  { id: "LOG-019", timestamp: "2026-02-03T09:00:00", admin: "Priya Sharma", action: "Created", entityType: "Order", entityId: "ORD-20260215", details: { summary: "New order for Deepak Kumar", before: null, after: { customer: "Deepak Kumar", route: "Nhava Sheva → Colombo", containers: "3×20GP", rate: "$1,100" } } },
  { id: "LOG-020", timestamp: "2026-02-01T11:00:00", admin: "Priya Sharma", action: "Updated", entityType: "Commodity", entityId: "CMD-012", details: { summary: "Commodity deactivated", before: { name: "Raw Materials & Minerals", status: "Active" }, after: { status: "Inactive" } } },
];

interface AdminAuditLogsProps {
  showToast: (msg: string, type?: string) => void;
}

export function AdminAuditLogs({ showToast }: AdminAuditLogsProps) {
  const [logs] = useState<AuditLog[]>(SEED_AUDIT_LOGS);
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [sortField, setSortField] = useState<"timestamp" | "admin" | "action" | "entityType">("timestamp");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filters
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [filterAdmin, setFilterAdmin] = useState("All");
  const [filterEntityType, setFilterEntityType] = useState("All");
  const [filterAction, setFilterAction] = useState("All");

  const admins = ["All", ...Array.from(new Set(logs.map((l) => l.admin)))];
  const entityTypes = ["All", ...Array.from(new Set(logs.map((l) => l.entityType)))];
  const actions = ["All", ...Array.from(new Set(logs.map((l) => l.action)))];

  const activeFilterCount = [
    dateFrom && "dateFrom",
    dateTo && "dateTo",
    filterAdmin !== "All" && "admin",
    filterEntityType !== "All" && "entityType",
    filterAction !== "All" && "action",
  ].filter(Boolean).length;

  const filtered = useMemo(() => {
    return logs.filter((log) => {
      if (dateFrom && new Date(log.timestamp) < new Date(dateFrom)) return false;
      if (dateTo && new Date(log.timestamp) > new Date(dateTo + "T23:59:59")) return false;
      if (filterAdmin !== "All" && log.admin !== filterAdmin) return false;
      if (filterEntityType !== "All" && log.entityType !== filterEntityType) return false;
      if (filterAction !== "All" && log.action !== filterAction) return false;
      return true;
    });
  }, [logs, dateFrom, dateTo, filterAdmin, filterEntityType, filterAction]);

  const sorted = useMemo(() => {
    const arr = [...filtered];
    arr.sort((a, b) => {
      let aVal: any, bVal: any;
      if (sortField === "timestamp") {
        aVal = new Date(a.timestamp).getTime();
        bVal = new Date(b.timestamp).getTime();
      } else {
        aVal = a[sortField];
        bVal = b[sortField];
      }
      if (aVal < bVal) return sortDirection === "asc" ? -1 : 1;
      if (aVal > bVal) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });
    return arr;
  }, [filtered, sortField, sortDirection]);

  const totalPages = Math.ceil(sorted.length / itemsPerPage);
  const paginatedLogs = sorted.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection(field === "timestamp" ? "desc" : "asc");
    }
  };

  const toggleExpand = (id: string) => {
    const newSet = new Set(expandedRows);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setExpandedRows(newSet);
  };

  const clearFilters = () => {
    setDateFrom("");
    setDateTo("");
    setFilterAdmin("All");
    setFilterEntityType("All");
    setFilterAction("All");
    setCurrentPage(1);
  };

  const handleExport = () => {
    showToast(`Exporting ${filtered.length} audit log entries to CSV...`, "success");
  };

  const handleEntityClick = (entityId: string) => {
    showToast(`Opening ${entityId}...`, "info");
  };

  const getActionBadgeColor = (action: string) => {
    switch (action) {
      case "Created": return { bg: "#BBF7D0", color: "#065F46" };
      case "Updated": return { bg: "#BFDBFE", color: "#1E40AF" };
      case "Verified": return { bg: "#CCFBF1", color: "#0F766E" };
      case "Uploaded": return { bg: "#E9D5FF", color: "#6B21A8" };
      case "Status Change": return { bg: "#FEF08A", color: "#854D0E" };
      case "Recorded Payment": return { bg: "#A7F3D0", color: "#065F46" };
      case "Converted": return { bg: "#A5F3FC", color: "#155E75" };
      case "Deactivated": return { bg: "#FECACA", color: "#7F1D1D" };
      default: return { bg: "#F3F4F6", color: "#374151" };
    }
  };

  const getEntityIcon = (entityType: string) => {
    switch (entityType) {
      case "Order": return <Package className="w-4 h-4" />;
      case "Tracking": return <Ship className="w-4 h-4" />;
      case "Document": return <FileText className="w-4 h-4" />;
      case "Invoice": return <Receipt className="w-4 h-4" />;
      case "Lead": return <UserPlus className="w-4 h-4" />;
      case "User": return <Settings className="w-4 h-4" />;
      case "Rate": return <DollarSign className="w-4 h-4" />;
      case "Port": return <Globe className="w-4 h-4" />;
      case "Commodity": return <Wheat className="w-4 h-4" />;
      default: return null;
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const renderBeforeAfter = (log: AuditLog) => {
    const { before, after } = log.details;
    const allKeys = new Set([
      ...Object.keys(before || {}),
      ...Object.keys(after || {}),
    ]);

    const changedKeys = new Set<string>();
    allKeys.forEach((key) => {
      if (before && after && before[key] !== after[key]) {
        changedKeys.add(key);
      }
    });

    return (
      <div className="grid md:grid-cols-2 gap-4 p-4 rounded-lg" style={{ background: "var(--muted)" }}>
        {/* Before */}
        <div>
          <h4 className="text-sm font-semibold mb-3 font-[family-name:var(--font-outfit)]" style={{ color: "var(--foreground)" }}>
            Before
          </h4>
          {!before ? (
            <p className="text-sm italic" style={{ color: "var(--muted-foreground)" }}>
              N/A (new entity)
            </p>
          ) : (
            <div className="space-y-2">
              {Object.entries(before).map(([key, value]) => (
                <div
                  key={key}
                  className="text-sm p-2 rounded"
                  style={{
                    background: changedKeys.has(key) ? "rgba(251, 191, 36, 0.15)" : "transparent",
                  }}
                >
                  <span className="font-semibold font-[family-name:var(--font-jetbrains)]" style={{ color: "var(--muted-foreground)" }}>
                    {key}:
                  </span>{" "}
                  <span style={{ color: "var(--foreground)" }}>{String(value)}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* After */}
        <div>
          <h4 className="text-sm font-semibold mb-3 font-[family-name:var(--font-outfit)]" style={{ color: "var(--foreground)" }}>
            After
          </h4>
          <div className="space-y-2">
            {Object.entries(after).map(([key, value]) => (
              <div
                key={key}
                className="text-sm p-2 rounded"
                style={{
                  background: changedKeys.has(key) ? "rgba(251, 191, 36, 0.15)" : "transparent",
                }}
              >
                <span className="font-semibold font-[family-name:var(--font-jetbrains)]" style={{ color: "var(--muted-foreground)" }}>
                  {key}:
                </span>{" "}
                <span style={{ color: "var(--foreground)" }}>{String(value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen p-6" style={{ background: "var(--background)" }}>
      {/* Header */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold font-[family-name:var(--font-outfit)]" style={{ color: "var(--foreground)" }}>
              Audit Logs
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1" style={{ background: "#A855F7", color: "#FFF" }}>
              <Shield className="w-3 h-3" />
              Super Admin Only
            </span>
          </div>
          <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
            Immutable record of all admin actions
          </p>
        </div>
        <button
          onClick={handleExport}
          className="px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all"
          style={{
            background: "transparent",
            color: "var(--accent)",
            border: "1px solid var(--accent)",
          }}
        >
          <Download className="w-4 h-4" />
          Export to CSV
        </button>
      </div>

      {/* Filters */}
      <div className="mb-6 p-4 rounded-lg" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--muted-foreground)" }}>
              FROM DATE
            </label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border text-sm font-[family-name:var(--font-jetbrains)]"
              style={{
                background: "var(--input)",
                borderColor: "var(--border)",
                color: "var(--foreground)",
              }}
            />
          </div>
          <div>
            <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--muted-foreground)" }}>
              TO DATE
            </label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border text-sm font-[family-name:var(--font-jetbrains)]"
              style={{
                background: "var(--input)",
                borderColor: "var(--border)",
                color: "var(--foreground)",
              }}
            />
          </div>
          <div>
            <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--muted-foreground)" }}>
              ADMIN USER
            </label>
            <select
              value={filterAdmin}
              onChange={(e) => setFilterAdmin(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border text-sm"
              style={{
                background: "var(--input)",
                borderColor: "var(--border)",
                color: "var(--foreground)",
              }}
            >
              {admins.map((admin) => (
                <option key={admin} value={admin}>
                  {admin}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--muted-foreground)" }}>
              ENTITY TYPE
            </label>
            <select
              value={filterEntityType}
              onChange={(e) => setFilterEntityType(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border text-sm"
              style={{
                background: "var(--input)",
                borderColor: "var(--border)",
                color: "var(--foreground)",
              }}
            >
              {entityTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="w-1/2">
            <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--muted-foreground)" }}>
              ACTION TYPE
            </label>
            <select
              value={filterAction}
              onChange={(e) => setFilterAction(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border text-sm"
              style={{
                background: "var(--input)",
                borderColor: "var(--border)",
                color: "var(--foreground)",
              }}
            >
              {actions.map((action) => (
                <option key={action} value={action}>
                  {action}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-3 mt-5">
            {activeFilterCount > 0 && (
              <span className="text-sm px-3 py-1 rounded-full font-semibold" style={{ background: "var(--accent)", color: "#FFF" }}>
                {activeFilterCount} filter{activeFilterCount !== 1 ? "s" : ""} active
              </span>
            )}
            <button
              onClick={clearFilters}
              className="text-sm font-medium flex items-center gap-1 px-3 py-1 rounded hover:underline"
              style={{ color: "var(--accent)" }}
            >
              <X className="w-4 h-4" />
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      {paginatedLogs.length === 0 ? (
        <div className="text-center py-12 rounded-lg" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
          <p className="text-lg font-semibold mb-2" style={{ color: "var(--foreground)" }}>
            No audit logs match your filters
          </p>
          <button
            onClick={clearFilters}
            className="mt-4 px-4 py-2 rounded-lg text-sm font-medium"
            style={{ background: "var(--accent)", color: "#FFF" }}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border" style={{ borderColor: "var(--border)" }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "var(--muted)", borderColor: "var(--border)" }}>
                <th className="px-4 py-3 text-left w-10"></th>
                <th
                  className="px-4 py-3 text-left font-semibold cursor-pointer hover:bg-opacity-80"
                  style={{ color: "var(--muted-foreground)" }}
                  onClick={() => handleSort("timestamp")}
                >
                  TIMESTAMP {sortField === "timestamp" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th
                  className="px-4 py-3 text-left font-semibold cursor-pointer hover:bg-opacity-80"
                  style={{ color: "var(--muted-foreground)" }}
                  onClick={() => handleSort("admin")}
                >
                  ADMIN {sortField === "admin" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th
                  className="px-4 py-3 text-left font-semibold cursor-pointer hover:bg-opacity-80"
                  style={{ color: "var(--muted-foreground)" }}
                  onClick={() => handleSort("action")}
                >
                  ACTION {sortField === "action" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th
                  className="px-4 py-3 text-left font-semibold cursor-pointer hover:bg-opacity-80"
                  style={{ color: "var(--muted-foreground)" }}
                  onClick={() => handleSort("entityType")}
                >
                  ENTITY TYPE {sortField === "entityType" && (sortDirection === "asc" ? "↑" : "↓")}
                </th>
                <th className="px-4 py-3 text-left font-semibold" style={{ color: "var(--muted-foreground)" }}>
                  ENTITY ID
                </th>
                <th className="px-4 py-3 text-left font-semibold" style={{ color: "var(--muted-foreground)" }}>
                  SUMMARY
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedLogs.map((log) => {
                const isExpanded = expandedRows.has(log.id);
                const badgeColors = getActionBadgeColor(log.action);
                return (
                  <Fragment key={log.id}>
                    <tr
                      className="border-t transition-colors"
                      style={{ borderColor: "var(--border)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-table-hover)")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    >
                      <td className="px-4 py-3">
                        <button
                          onClick={() => toggleExpand(log.id)}
                          className="transition-transform duration-200"
                          style={{ transform: isExpanded ? "rotate(90deg)" : "rotate(0deg)" }}
                        >
                          <ChevronRight className="w-4 h-4" style={{ color: "var(--muted-foreground)" }} />
                        </button>
                      </td>
                      <td className="px-4 py-3 text-xs font-[family-name:var(--font-jetbrains)]" style={{ color: "var(--muted-foreground)" }}>
                        {formatTimestamp(log.timestamp)}
                      </td>
                      <td className="px-4 py-3 font-semibold" style={{ color: "var(--foreground)" }}>
                        {log.admin}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className="px-2 py-1 rounded-full text-xs font-semibold"
                          style={{
                            background: badgeColors.bg,
                            color: badgeColors.color,
                          }}
                        >
                          {log.action}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2" style={{ color: "var(--muted-foreground)" }}>
                          {getEntityIcon(log.entityType)}
                          <span>{log.entityType}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleEntityClick(log.entityId)}
                          className="font-[family-name:var(--font-jetbrains)] text-sm hover:underline"
                          style={{ color: "var(--accent)" }}
                        >
                          {log.entityId}
                        </button>
                      </td>
                      <td className="px-4 py-3" style={{ color: "var(--foreground)" }}>
                        {log.details.summary}
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr style={{ background: "var(--muted)" }}>
                        <td colSpan={7} className="px-4 py-3">
                          <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                            {renderBeforeAfter(log)}
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
            Showing {(currentPage - 1) * itemsPerPage + 1}-{Math.min(currentPage * itemsPerPage, sorted.length)} of {sorted.length} entries
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 rounded-lg text-sm font-medium transition-all disabled:opacity-50"
              style={{
                background: currentPage === 1 ? "var(--muted)" : "var(--accent)",
                color: currentPage === 1 ? "var(--muted-foreground)" : "#FFF",
              }}
            >
              Previous
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 rounded-lg text-sm font-medium transition-all disabled:opacity-50"
              style={{
                background: currentPage === totalPages ? "var(--muted)" : "var(--accent)",
                color: currentPage === totalPages ? "var(--muted-foreground)" : "#FFF",
              }}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
