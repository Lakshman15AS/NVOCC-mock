"use client";

import { useState, useMemo } from "react";
import {
  Receipt,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Eye,
  Download,
  X,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  Clock,
  CreditCard,
} from "lucide-react";

/* ── Types ── */
interface LineItem {
  description: string;
  qty: number;
  unit_price: number;
  total: number;
}

interface Invoice {
  id: string;
  orderId: string;
  amount: number;
  dueDate: string;
  status: "Paid" | "Unpaid" | "Partially Paid";
  paidAmount?: number;
  paidDate?: string;
  paymentMethod?: string;
  lineItems: LineItem[];
}

/* ── Seed Data ── */
const INVOICES: Invoice[] = [
  {
    id: "INV-20260045",
    orderId: "ORD-20260189",
    amount: 2850,
    dueDate: "2026-03-01",
    status: "Unpaid",
    lineItems: [
      { description: "Ocean Freight (20ft GP) - INNSA to AEJEA", qty: 1, unit_price: 2200, total: 2200 },
      { description: "Terminal Handling - Origin", qty: 1, unit_price: 350, total: 350 },
      { description: "Documentation Fee", qty: 1, unit_price: 150, total: 150 },
      { description: "BL Issuance", qty: 1, unit_price: 150, total: 150 },
    ],
  },
  {
    id: "INV-20260042",
    orderId: "ORD-20260185",
    amount: 1450,
    dueDate: "2026-02-20",
    status: "Partially Paid",
    paidAmount: 700,
    paidDate: "2026-02-15",
    paymentMethod: "Bank Transfer",
    lineItems: [
      { description: "Ocean Freight (20ft GP) - INMAA to SGSIN", qty: 1, unit_price: 1100, total: 1100 },
      { description: "Terminal Handling - Origin", qty: 1, unit_price: 200, total: 200 },
      { description: "Documentation Fee", qty: 1, unit_price: 150, total: 150 },
    ],
  },
  {
    id: "INV-20260038",
    orderId: "ORD-20260172",
    amount: 4750,
    dueDate: "2026-02-08",
    status: "Paid",
    paidAmount: 4750,
    paidDate: "2026-02-08",
    paymentMethod: "Wire Transfer",
    lineItems: [
      { description: "Ocean Freight (40ft HC) - INBOM to DEHAM", qty: 1, unit_price: 3800, total: 3800 },
      { description: "Terminal Handling - Origin", qty: 1, unit_price: 450, total: 450 },
      { description: "Documentation Fee", qty: 1, unit_price: 200, total: 200 },
      { description: "BL Issuance", qty: 1, unit_price: 150, total: 150 },
      { description: "Seal Charge", qty: 1, unit_price: 150, total: 150 },
    ],
  },
  {
    id: "INV-20260035",
    orderId: "ORD-20260168",
    amount: 1820,
    dueDate: "2026-02-05",
    status: "Paid",
    paidAmount: 1820,
    paidDate: "2026-02-04",
    paymentMethod: "Credit Card",
    lineItems: [
      { description: "Ocean Freight (20ft GP) - INMAA to LKCMB", qty: 1, unit_price: 1400, total: 1400 },
      { description: "Terminal Handling - Origin", qty: 1, unit_price: 220, total: 220 },
      { description: "Documentation Fee", qty: 1, unit_price: 200, total: 200 },
    ],
  },
  {
    id: "INV-20260030",
    orderId: "ORD-20260155",
    amount: 3200,
    dueDate: "2026-01-28",
    status: "Paid",
    paidAmount: 3200,
    paidDate: "2026-01-27",
    paymentMethod: "Bank Transfer",
    lineItems: [
      { description: "Ocean Freight (40ft GP) - INBOM to GBFXT", qty: 1, unit_price: 2600, total: 2600 },
      { description: "Terminal Handling - Origin", qty: 1, unit_price: 400, total: 400 },
      { description: "Documentation Fee", qty: 1, unit_price: 200, total: 200 },
    ],
  },
  {
    id: "INV-20260027",
    orderId: "ORD-20260148",
    amount: 5100,
    dueDate: "2026-02-10",
    status: "Unpaid",
    lineItems: [
      { description: "Ocean Freight (40ft HC) - INNSA to USNYC", qty: 1, unit_price: 4200, total: 4200 },
      { description: "Terminal Handling - Origin", qty: 1, unit_price: 500, total: 500 },
      { description: "Documentation Fee", qty: 1, unit_price: 200, total: 200 },
      { description: "BL Issuance", qty: 1, unit_price: 200, total: 200 },
    ],
  },
  {
    id: "INV-20260022",
    orderId: "ORD-20260140",
    amount: 2380,
    dueDate: "2026-01-20",
    status: "Paid",
    paidAmount: 2380,
    paidDate: "2026-01-18",
    paymentMethod: "Wire Transfer",
    lineItems: [
      { description: "Ocean Freight (20ft GP) - INBOM to AEJEA", qty: 1, unit_price: 1800, total: 1800 },
      { description: "Terminal Handling - Origin", qty: 1, unit_price: 280, total: 280 },
      { description: "Documentation Fee", qty: 1, unit_price: 150, total: 150 },
      { description: "BL Issuance", qty: 1, unit_price: 150, total: 150 },
    ],
  },
  {
    id: "INV-20260018",
    orderId: "ORD-20260132",
    amount: 3650,
    dueDate: "2026-02-12",
    status: "Unpaid",
    lineItems: [
      { description: "Ocean Freight (40ft GP) - INMAA to CNSHA", qty: 1, unit_price: 2900, total: 2900 },
      { description: "Terminal Handling - Origin", qty: 1, unit_price: 400, total: 400 },
      { description: "Documentation Fee", qty: 1, unit_price: 200, total: 200 },
      { description: "Seal Charge", qty: 1, unit_price: 150, total: 150 },
    ],
  },
];

const TODAY = new Date("2026-02-14");

function isOverdue(inv: Invoice): boolean {
  return inv.status === "Unpaid" && new Date(inv.dueDate) < TODAY;
}

function formatCurrency(n: number): string {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function formatDate(d: string): string {
  return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

/* ── Toast ── */
function useToast() {
  const [toasts, setToasts] = useState<{ id: number; message: string; type: string }[]>([]);
  const addToast = (message: string, type = "info") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, message, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3000);
  };
  return { toasts, addToast };
}

function ToastContainer({ toasts }: { toasts: { id: number; message: string; type: string }[] }) {
  if (!toasts.length) return null;
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="animate-toast-enter rounded-xl px-4 py-3 text-sm font-medium"
          style={{
            background: t.type === "success" ? "var(--success)" : t.type === "error" ? "var(--error)" : "var(--accent)",
            color: "#FFFFFF",
            boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
          }}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}

/* ── Status Badge ── */
function StatusBadge({ inv }: { inv: Invoice }) {
  const overdue = isOverdue(inv);
  const colors: Record<string, { bg: string; text: string }> = {
    Paid: { bg: "var(--success-bg)", text: "var(--success)" },
    "Partially Paid": { bg: "var(--warning-bg)", text: "var(--warning)" },
    Unpaid: { bg: "var(--error-bg)", text: "var(--error)" },
  };
  const c = colors[inv.status];
  return (
    <div className="flex items-center gap-1.5">
      <span
        className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold"
        style={{ background: c.bg, color: c.text }}
      >
        {inv.status === "Paid" && <CheckCircle2 className="h-3 w-3" />}
        {inv.status === "Partially Paid" && <CreditCard className="h-3 w-3" />}
        {inv.status === "Unpaid" && <Clock className="h-3 w-3" />}
        {inv.status}
      </span>
      {overdue && (
        <span
          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold animate-pending-pulse"
          style={{ background: "var(--error)", color: "#FFFFFF" }}
        >
          <AlertTriangle className="h-2.5 w-2.5" />
          OVERDUE
        </span>
      )}
    </div>
  );
}

/* ── Invoice Detail Modal ── */
function InvoiceDetailModal({ inv, onClose, addToast }: { inv: Invoice; onClose: () => void; addToast: (m: string, t?: string) => void }) {
  const overdue = isOverdue(inv);
  const remaining = inv.status === "Partially Paid" ? inv.amount - (inv.paidAmount || 0) : 0;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0" style={{ background: "var(--surface-overlay)", backdropFilter: "blur(6px)" }} />
      <div
        className="relative w-full max-w-2xl animate-modal-enter rounded-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--background)",
          border: "1px solid var(--card-border)",
          boxShadow: "0 25px 60px rgba(0,0,0,0.3)",
        }}
      >
        {/* Accent top border */}
        <div className="h-1" style={{ background: inv.status === "Paid" ? "var(--success)" : inv.status === "Partially Paid" ? "var(--warning)" : "var(--error)" }} />

        {/* Header */}
        <div className="flex items-start justify-between p-6 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: "var(--muted-foreground)" }}>
              Invoice
            </p>
            <h2 className="mt-1 text-xl font-bold" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>
              {inv.id}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors"
            style={{ color: "var(--muted-foreground)" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "var(--secondary)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Invoice paper card */}
        <div className="mx-6 mb-6 rounded-xl p-6 relative overflow-hidden" style={{ background: "var(--card)", border: "1px solid var(--card-border)", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
          {/* Watermark stamp */}
          {inv.status === "Paid" && (
            <div className="absolute top-4 right-4 flex items-center justify-center animate-invoice-stamp" style={{ opacity: 0 }}>
              <span className="text-5xl font-black uppercase tracking-wider" style={{ color: "var(--success)", transform: "rotate(-15deg)" }}>
                PAID
              </span>
            </div>
          )}
          {overdue && (
            <div className="absolute top-4 right-4 flex items-center justify-center animate-invoice-stamp" style={{ opacity: 0 }}>
              <span className="text-4xl font-black uppercase tracking-wider" style={{ color: "var(--error)", transform: "rotate(-15deg)" }}>
                OVERDUE
              </span>
            </div>
          )}

          {/* Meta info */}
          <div className="flex flex-wrap gap-6 mb-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Order</p>
              <button
                onClick={() => addToast("Navigating to " + inv.orderId, "info")}
                className="mt-0.5 text-sm font-semibold flex items-center gap-1 transition-colors"
                style={{ color: "var(--accent)" }}
              >
                {inv.orderId} <ExternalLink className="h-3 w-3" />
              </button>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Customer</p>
              <p className="mt-0.5 text-sm font-medium" style={{ color: "var(--foreground)" }}>John Doe</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Due Date</p>
              <p className="mt-0.5 text-sm font-medium" style={{ color: overdue ? "var(--error)" : "var(--foreground)" }}>
                {formatDate(inv.dueDate)}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Status</p>
              <div className="mt-0.5"><StatusBadge inv={inv} /></div>
            </div>
          </div>

          {/* Line items table */}
          <div className="rounded-lg overflow-hidden" style={{ border: "1px solid var(--border)" }}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--glass-bg)" }}>
                  <th className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Description</th>
                  <th className="px-3 py-2.5 text-center text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Qty</th>
                  <th className="px-3 py-2.5 text-right text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Unit Price</th>
                  <th className="px-4 py-2.5 text-right text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {inv.lineItems.map((item, i) => (
                  <tr key={i} style={{ borderTop: "1px solid var(--border)", background: i % 2 === 1 ? "var(--surface-card)" : "transparent" }}>
                    <td className="px-4 py-2.5" style={{ color: "var(--foreground)" }}>{item.description}</td>
                    <td className="px-3 py-2.5 text-center font-mono text-xs" style={{ color: "var(--muted-foreground)" }}>{item.qty}</td>
                    <td className="px-3 py-2.5 text-right font-mono text-xs" style={{ color: "var(--muted-foreground)" }}>{formatCurrency(item.unit_price)}</td>
                    <td className="px-4 py-2.5 text-right font-mono text-sm font-semibold" style={{ color: "var(--foreground)" }}>{formatCurrency(item.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="mt-4 flex justify-end">
            <div className="w-60 space-y-2">
              <div className="flex justify-between text-sm" style={{ color: "var(--muted-foreground)" }}>
                <span>Subtotal</span>
                <span className="font-mono font-semibold" style={{ color: "var(--foreground)" }}>{formatCurrency(inv.amount)}</span>
              </div>
              <div className="flex justify-between text-sm" style={{ color: "var(--muted-foreground)" }}>
                <span>Taxes</span>
                <span className="font-mono" style={{ color: "var(--muted-foreground)" }}>$0.00</span>
              </div>
              <div className="flex justify-between text-base font-bold pt-2" style={{ borderTop: "2px solid var(--border)", color: "var(--foreground)" }}>
                <span>Grand Total</span>
                <span className="font-mono">{formatCurrency(inv.amount)}</span>
              </div>
            </div>
          </div>

          {/* Payment info for partially paid */}
          {inv.status === "Partially Paid" && (
            <div className="mt-5 rounded-lg p-4" style={{ background: "var(--warning-bg)", border: "1px solid var(--warning)" }}>
              <p className="text-sm font-medium" style={{ color: "var(--warning-foreground)" }}>
                Paid: {formatCurrency(inv.paidAmount || 0)} on {formatDate(inv.paidDate || "")} via {inv.paymentMethod}
              </p>
              <p className="text-sm font-bold mt-1" style={{ color: "var(--warning)" }}>
                Remaining: {formatCurrency(remaining)}
              </p>
            </div>
          )}

          {/* Payment info for paid */}
          {inv.status === "Paid" && (
            <div className="mt-5 rounded-lg p-4" style={{ background: "var(--success-bg)", border: "1px solid var(--success)" }}>
              <p className="text-sm font-medium" style={{ color: "var(--success-foreground)" }}>
                Paid in full: {formatCurrency(inv.paidAmount || 0)} on {formatDate(inv.paidDate || "")} via {inv.paymentMethod}
              </p>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between px-6 pb-6">
          <button
            onClick={() => addToast("Navigating to " + inv.orderId, "info")}
            className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors"
            style={{ color: "var(--accent)" }}
          >
            {"View Order"} <ExternalLink className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={onClose}
            className="rounded-xl px-5 py-2 text-sm font-semibold transition-all"
            style={{ background: "var(--secondary)", color: "var(--foreground)", border: "1px solid var(--border)" }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Main Invoices Component ── */
type SortKey = "amount" | "dueDate";
type SortDir = "asc" | "desc";
type TabFilter = "all" | "unpaid" | "paid";

export function PortalInvoices() {
  const [tab, setTab] = useState<TabFilter>("all");
  const [sortKey, setSortKey] = useState<SortKey>("dueDate");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const { toasts, addToast } = useToast();

  const filtered = useMemo(() => {
    let list = [...INVOICES];
    if (tab === "unpaid") list = list.filter((i) => i.status === "Unpaid" || i.status === "Partially Paid");
    if (tab === "paid") list = list.filter((i) => i.status === "Paid");

    list.sort((a, b) => {
      if (sortKey === "amount") return sortDir === "asc" ? a.amount - b.amount : b.amount - a.amount;
      return sortDir === "asc"
        ? new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
        : new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime();
    });
    return list;
  }, [tab, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("desc"); }
  };

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ArrowUpDown className="h-3 w-3 opacity-40" />;
    return sortDir === "asc" ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />;
  };

  const tabs: { id: TabFilter; label: string; count: number }[] = [
    { id: "all", label: "All", count: INVOICES.length },
    { id: "unpaid", label: "Unpaid", count: INVOICES.filter((i) => i.status !== "Paid").length },
    { id: "paid", label: "Paid", count: INVOICES.filter((i) => i.status === "Paid").length },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl"
            style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-dark))", boxShadow: "0 0 16px var(--glow-accent)" }}
          >
            <Receipt className="h-5 w-5" style={{ color: "var(--accent-foreground)" }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>Invoices</h1>
            <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>Manage and view your billing history</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 p-1 rounded-xl" style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", width: "fit-content" }}>
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className="relative rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200"
            style={{
              background: tab === t.id ? "var(--accent)" : "transparent",
              color: tab === t.id ? "var(--accent-foreground)" : "var(--muted-foreground)",
              boxShadow: tab === t.id ? "0 2px 12px var(--glow-accent)" : "none",
            }}
          >
            {t.label}
            <span
              className="ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold"
              style={{
                background: tab === t.id ? "rgba(255,255,255,0.25)" : "var(--secondary)",
                color: tab === t.id ? "var(--accent-foreground)" : "var(--muted-foreground)",
              }}
            >
              {t.count}
            </span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={{ background: "var(--card)", border: "1px solid var(--card-border)", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: "var(--glass-bg)", backdropFilter: "blur(8px)" }}>
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Invoice ID</th>
              <th className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Order ID</th>
              <th className="px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider cursor-pointer select-none" style={{ color: "var(--muted-foreground)" }} onClick={() => toggleSort("amount")}>
                <span className="inline-flex items-center gap-1">Amount <SortIcon col="amount" /></span>
              </th>
              <th className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider cursor-pointer select-none" style={{ color: "var(--muted-foreground)" }} onClick={() => toggleSort("dueDate")}>
                <span className="inline-flex items-center gap-1">Due Date <SortIcon col="dueDate" /></span>
              </th>
              <th className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Status</th>
              <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((inv, i) => {
              const overdue = isOverdue(inv);
              return (
                <tr
                  key={inv.id}
                  className={`group transition-all duration-200 ${overdue ? "animate-overdue-glow" : ""}`}
                  style={{
                    borderTop: "1px solid var(--border)",
                    background: i % 2 === 1 ? "var(--surface-card)" : "transparent",
                    borderLeft: overdue ? "3px solid var(--error)" : inv.status === "Partially Paid" ? "3px solid var(--warning)" : inv.status === "Paid" ? "3px solid var(--success)" : "3px solid transparent",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--surface-table-hover)";
                    e.currentTarget.style.transform = "translateY(-1px)";
                    e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = i % 2 === 1 ? "var(--surface-card)" : "transparent";
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <td className="px-5 py-3.5 font-mono text-sm font-semibold" style={{ color: "var(--foreground)" }}>{inv.id}</td>
                  <td className="px-4 py-3.5 font-mono text-sm" style={{ color: "var(--accent)" }}>{inv.orderId}</td>
                  <td className="px-4 py-3.5 text-right font-mono text-sm font-bold" style={{ color: "var(--foreground)" }}>{formatCurrency(inv.amount)}</td>
                  <td className="px-4 py-3.5 text-sm" style={{ color: overdue ? "var(--error)" : "var(--foreground)" }}>
                    <span className="font-medium">{formatDate(inv.dueDate)}</span>
                  </td>
                  <td className="px-4 py-3.5"><StatusBadge inv={inv} /></td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => setSelectedInvoice(inv)}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all"
                        style={{ background: "var(--surface-selected)", color: "var(--accent)" }}
                        onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 0 12px var(--glow-accent)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; }}
                      >
                        <Eye className="h-3 w-3" /> View
                      </button>
                      <button
                        onClick={() => addToast(`Downloading ${inv.id}.pdf`, "success")}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all"
                        style={{ background: "var(--secondary)", color: "var(--muted-foreground)" }}
                      >
                        <Download className="h-3 w-3" /> PDF
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Detail modal */}
      {selectedInvoice && (
        <InvoiceDetailModal
          inv={selectedInvoice}
          onClose={() => setSelectedInvoice(null)}
          addToast={addToast}
        />
      )}

      <ToastContainer toasts={toasts} />
    </div>
  );
}
