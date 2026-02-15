"use client";

import { useState, useMemo, useCallback } from "react";
import {
  Search, X, ChevronLeft, ChevronRight, ChevronUp, ChevronDown,
  DollarSign, AlertTriangle, CheckCircle, Clock, Plus, Eye,
  CreditCard, FileText, Trash2,
} from "lucide-react";

// ═══════════════════════════════════════════
// TYPES
// ═══════════════════════════════════════════
type InvoiceStatus = "Unpaid" | "Partially Paid" | "Paid";

interface LineItem {
  description: string;
  qty: number;
  unitPrice: number;
  total: number;
}

interface Invoice {
  id: string;
  customer: string;
  customerId: string;
  orderId: string;
  route: string;
  amount: number;
  status: InvoiceStatus;
  dueDate: string;
  createdAt: string;
  paidAmount: number;
  paidDate: string | null;
  paymentMethod: string | null;
  paymentRef: string | null;
  lineItems: LineItem[];
}

interface AvailableOrder {
  orderId: string;
  customer: string;
  route: string;
  containers: string;
  rate: number;
}

// ═══════════════════════════════════════════
// SEED DATA
// ═══════════════════════════════════════════
const TODAY = "2026-02-14";

const SEED_INVOICES: Invoice[] = [
  {
    id: "INV-20260055", customer: "Vikram Singh", customerId: "CUST-001",
    orderId: "ORD-20260218", route: "Mumbai → Jebel Ali",
    amount: 8750.00, status: "Unpaid", dueDate: "2026-02-28", createdAt: "2026-02-06",
    paidAmount: 0, paidDate: null, paymentMethod: null, paymentRef: null,
    lineItems: [
      { description: "Ocean Freight — Mumbai → Jebel Ali, 5×40GP", qty: 5, unitPrice: 1400.00, total: 7000.00 },
      { description: "Documentation Charges", qty: 1, unitPrice: 750.00, total: 750.00 },
      { description: "Terminal Handling (THC)", qty: 5, unitPrice: 200.00, total: 1000.00 },
    ],
  },
  {
    id: "INV-20260052", customer: "John Doe", customerId: "CUST-004",
    orderId: "ORD-20260189", route: "Nhava Sheva → Jebel Ali",
    amount: 5850.00, status: "Partially Paid", dueDate: "2026-02-20", createdAt: "2026-02-05",
    paidAmount: 3000.00, paidDate: "2026-02-12", paymentMethod: "Bank Transfer", paymentRef: "NEFT-20260212-4455",
    lineItems: [
      { description: "Ocean Freight — Nhava Sheva → Jebel Ali, 3×40GP", qty: 3, unitPrice: 1550.00, total: 4650.00 },
      { description: "Documentation Charges", qty: 1, unitPrice: 500.00, total: 500.00 },
      { description: "BL Release Fees", qty: 3, unitPrice: 100.00, total: 300.00 },
      { description: "Customs Clearance", qty: 1, unitPrice: 400.00, total: 400.00 },
    ],
  },
  {
    id: "INV-20260049", customer: "John Doe", customerId: "CUST-004",
    orderId: "ORD-20260225", route: "Chennai → Singapore",
    amount: 2850.00, status: "Unpaid", dueDate: "2026-03-01", createdAt: "2026-02-10",
    paidAmount: 0, paidDate: null, paymentMethod: null, paymentRef: null,
    lineItems: [
      { description: "Ocean Freight — Chennai → Singapore, 2×20GP", qty: 2, unitPrice: 1100.00, total: 2200.00 },
      { description: "Documentation Charges", qty: 1, unitPrice: 350.00, total: 350.00 },
      { description: "Terminal Handling (THC)", qty: 2, unitPrice: 150.00, total: 300.00 },
    ],
  },
  {
    id: "INV-20260045", customer: "Ananya Iyer", customerId: "CUST-002",
    orderId: "ORD-20260175", route: "Mundra → Rotterdam",
    amount: 4750.00, status: "Paid", dueDate: "2026-02-15", createdAt: "2026-01-28",
    paidAmount: 4750.00, paidDate: "2026-02-08", paymentMethod: "Bank Transfer", paymentRef: "NEFT-20260208-2233",
    lineItems: [
      { description: "Ocean Freight — Mundra → Rotterdam, 2×40HC", qty: 2, unitPrice: 1900.00, total: 3800.00 },
      { description: "Documentation Charges", qty: 1, unitPrice: 450.00, total: 450.00 },
      { description: "Marine Insurance", qty: 1, unitPrice: 500.00, total: 500.00 },
    ],
  },
  {
    id: "INV-20260042", customer: "Sanjay Patel", customerId: "CUST-003",
    orderId: "ORD-20260170", route: "Chennai → Colombo",
    amount: 3200.00, status: "Paid", dueDate: "2026-02-08", createdAt: "2026-01-25",
    paidAmount: 3200.00, paidDate: "2026-02-05", paymentMethod: "UPI", paymentRef: "UPI-20260205-7788",
    lineItems: [
      { description: "Ocean Freight — Chennai → Colombo, 2×20GP", qty: 2, unitPrice: 1200.00, total: 2400.00 },
      { description: "Documentation Charges", qty: 1, unitPrice: 400.00, total: 400.00 },
      { description: "Terminal Handling (THC)", qty: 2, unitPrice: 200.00, total: 400.00 },
    ],
  },
  {
    id: "INV-20260039", customer: "Vikram Singh", customerId: "CUST-001",
    orderId: "ORD-20260168", route: "Nhava Sheva → Felixstowe",
    amount: 6100.00, status: "Paid", dueDate: "2026-02-05", createdAt: "2026-01-20",
    paidAmount: 6100.00, paidDate: "2026-02-03", paymentMethod: "Bank Transfer", paymentRef: "NEFT-20260203-1122",
    lineItems: [
      { description: "Ocean Freight — Nhava Sheva → Felixstowe, 3×40GP", qty: 3, unitPrice: 1700.00, total: 5100.00 },
      { description: "Documentation Charges", qty: 1, unitPrice: 500.00, total: 500.00 },
      { description: "BL Release Fees", qty: 2, unitPrice: 100.00, total: 200.00 },
      { description: "Customs Clearance", qty: 1, unitPrice: 300.00, total: 300.00 },
    ],
  },
  {
    id: "INV-20260036", customer: "Deepak Kumar", customerId: "CUST-005",
    orderId: "ORD-20260165", route: "Mundra → Djibouti",
    amount: 2400.00, status: "Partially Paid", dueDate: "2026-02-18", createdAt: "2026-01-22",
    paidAmount: 1200.00, paidDate: "2026-02-10", paymentMethod: "UPI", paymentRef: "UPI-20260210-3344",
    lineItems: [
      { description: "Ocean Freight — Mundra → Djibouti, 1×20GP", qty: 1, unitPrice: 1800.00, total: 1800.00 },
      { description: "Documentation Charges", qty: 1, unitPrice: 350.00, total: 350.00 },
      { description: "Terminal Handling (THC)", qty: 1, unitPrice: 250.00, total: 250.00 },
    ],
  },
  {
    id: "INV-20260033", customer: "Priya Nair", customerId: "CUST-006",
    orderId: "ORD-20260160", route: "Chennai → Shanghai",
    amount: 3600.00, status: "Paid", dueDate: "2026-02-01", createdAt: "2026-01-15",
    paidAmount: 3600.00, paidDate: "2026-01-30", paymentMethod: "Bank Transfer", paymentRef: "NEFT-20260130-5566",
    lineItems: [
      { description: "Ocean Freight — Chennai → Shanghai, 2×20GP", qty: 2, unitPrice: 1400.00, total: 2800.00 },
      { description: "Documentation Charges", qty: 1, unitPrice: 400.00, total: 400.00 },
      { description: "Marine Insurance", qty: 1, unitPrice: 400.00, total: 400.00 },
    ],
  },
  {
    id: "INV-20260030", customer: "Meera Rao", customerId: "CUST-007",
    orderId: "ORD-20260155", route: "Mundra → Jebel Ali",
    amount: 1800.00, status: "Unpaid", dueDate: "2026-02-12", createdAt: "2026-01-10",
    paidAmount: 0, paidDate: null, paymentMethod: null, paymentRef: null,
    lineItems: [
      { description: "Ocean Freight — Mundra → Jebel Ali, 1×20GP", qty: 1, unitPrice: 1350.00, total: 1350.00 },
      { description: "Documentation Charges", qty: 1, unitPrice: 250.00, total: 250.00 },
      { description: "Terminal Handling (THC)", qty: 1, unitPrice: 200.00, total: 200.00 },
    ],
  },
  {
    id: "INV-20260027", customer: "Ananya Iyer", customerId: "CUST-002",
    orderId: "ORD-20260150", route: "Nhava Sheva → Hamburg",
    amount: 5200.00, status: "Paid", dueDate: "2026-01-28", createdAt: "2025-12-15",
    paidAmount: 5200.00, paidDate: "2026-01-26", paymentMethod: "Bank Transfer", paymentRef: "NEFT-20260126-9900",
    lineItems: [
      { description: "Ocean Freight — Nhava Sheva → Hamburg, 2×40HC", qty: 2, unitPrice: 2100.00, total: 4200.00 },
      { description: "Documentation Charges", qty: 1, unitPrice: 500.00, total: 500.00 },
      { description: "BL Release Fees", qty: 2, unitPrice: 100.00, total: 200.00 },
      { description: "Customs Clearance", qty: 1, unitPrice: 300.00, total: 300.00 },
    ],
  },
  {
    id: "INV-20260024", customer: "Priya Nair", customerId: "CUST-006",
    orderId: "ORD-20260220", route: "Kochi → Hamburg",
    amount: 9800.00, status: "Unpaid", dueDate: "2026-02-10", createdAt: "2026-02-13",
    paidAmount: 0, paidDate: null, paymentMethod: null, paymentRef: null,
    lineItems: [
      { description: "Ocean Freight — Kochi → Hamburg, 4×20RF (Reefer)", qty: 4, unitPrice: 2200.00, total: 8800.00 },
      { description: "Documentation Charges", qty: 1, unitPrice: 500.00, total: 500.00 },
      { description: "Reefer Monitoring Fee", qty: 4, unitPrice: 125.00, total: 500.00 },
    ],
  },
  {
    id: "INV-20260021", customer: "Arjun Deshmukh", customerId: "CUST-008",
    orderId: "ORD-20260090", route: "Nhava Sheva → Singapore",
    amount: 2800.00, status: "Paid", dueDate: "2025-12-15", createdAt: "2025-11-25",
    paidAmount: 2800.00, paidDate: "2025-12-10", paymentMethod: "Bank Transfer", paymentRef: "NEFT-20251210-6677",
    lineItems: [
      { description: "Ocean Freight — Nhava Sheva → Singapore, 2×20GP", qty: 2, unitPrice: 1100.00, total: 2200.00 },
      { description: "Documentation Charges", qty: 1, unitPrice: 350.00, total: 350.00 },
      { description: "Terminal Handling (THC)", qty: 2, unitPrice: 125.00, total: 250.00 },
    ],
  },
];

const AVAILABLE_ORDERS: AvailableOrder[] = [
  { orderId: "ORD-20260195", customer: "Vikram Singh", route: "Nhava Sheva → Felixstowe", containers: "3×40GP", rate: 1700 },
  { orderId: "ORD-20260224", customer: "Ananya Iyer", route: "Nhava Sheva → Jebel Ali", containers: "3×40GP", rate: 1550 },
  { orderId: "ORD-20260215", customer: "Deepak Kumar", route: "Nhava Sheva → Colombo", containers: "3×20GP", rate: 1100 },
  { orderId: "ORD-20260210", customer: "Meera Rao", route: "Vizag → Durban", containers: "2×40HC", rate: 2000 },
  { orderId: "ORD-20260185", customer: "John Doe", route: "Nhava Sheva → Felixstowe", containers: "1×40HC", rate: 1900 },
];

const PAYMENT_METHODS = ["Bank Transfer", "UPI", "Cash", "Check", "Credit Card", "Wire Transfer"];

// ═══════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════
const isOverdue = (inv: Invoice) =>
  inv.status !== "Paid" && inv.dueDate < TODAY;

const daysBetween = (a: string, b: string) =>
  Math.floor((new Date(b).getTime() - new Date(a).getTime()) / 86400000);

const fmt = (n: number) =>
  n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const nextInvoiceId = (invoices: Invoice[]) => {
  const nums = invoices.map((i) => parseInt(i.id.replace("INV-", ""), 10));
  const max = Math.max(...nums);
  return `INV-${String(max + 1).padStart(8, "0")}`;
};

// ═══════════════════════════════════════════
// GLASS CARD
// ═══════════════════════════════════════════
function GlassCard({
  children, className = "", style = {},
}: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`rounded-xl ${className}`}
      style={{
        background: "var(--glass-bg)",
        backdropFilter: "blur(16px) saturate(1.4)",
        border: "1px solid var(--glass-border)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.06)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ═══════════════════════════════════════════
// KPI CARD
// ═══════════════════════════════════════════
function KPICard({
  label, value, icon: Icon, color, pulse = false,
}: {
  label: string; value: string | number; icon: React.ElementType;
  color: string; pulse?: boolean;
}) {
  return (
    <GlassCard className="p-4 flex items-center gap-4">
      <div
        className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: `${color}20`, color }}
      >
        <Icon className="w-5 h-5" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium font-sans truncate" style={{ color: "var(--muted-foreground)" }}>
          {label}
        </p>
        <p
          className={`text-xl font-bold font-mono leading-tight ${pulse ? "animate-pulse" : ""}`}
          style={{ color }}
        >
          {value}
        </p>
      </div>
    </GlassCard>
  );
}

// ═══════════════════════════════════════════
// MODAL OVERLAY
// ═══════════════════════════════════════════
function Modal({
  open, onClose, title, children, wide = false,
}: {
  open: boolean; onClose: () => void; title: string;
  children: React.ReactNode; wide?: boolean;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-8 pb-8 overflow-y-auto"
      style={{ background: "var(--surface-overlay)", backdropFilter: "blur(8px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <GlassCard
        className={`w-full ${wide ? "max-w-4xl" : "max-w-2xl"} mx-4`}
        style={{
          background: "var(--card)",
          border: "1px solid var(--glass-border)",
          boxShadow: "0 24px 80px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)",
        }}
      >
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <h2 className="text-lg font-bold font-heading" style={{ color: "var(--foreground)" }}>
            {title}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
            style={{ color: "var(--muted-foreground)" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "var(--surface-table-hover)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </GlassCard>
    </div>
  );
}

// ═══════════════════════════════════════════
// STATUS BADGE
// ═══════════════════════════════════════════
function StatusBadge({ invoice }: { invoice: Invoice }) {
  const overdue = isOverdue(invoice);
  const statusConfig: Record<InvoiceStatus, { bg: string; color: string; icon: React.ElementType }> = {
    Paid: { bg: "var(--success-bg)", color: "var(--success)", icon: CheckCircle },
    "Partially Paid": { bg: "var(--warning-bg)", color: "var(--warning)", icon: Clock },
    Unpaid: { bg: "var(--error-bg)", color: "var(--error)", icon: AlertTriangle },
  };
  const cfg = statusConfig[invoice.status];
  const Icon = cfg.icon;

  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      <span
        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold font-sans"
        style={{ background: cfg.bg, color: cfg.color }}
      >
        <Icon className="w-3 h-3" />
        {invoice.status === "Partially Paid"
          ? `$${fmt(invoice.paidAmount)}/$${fmt(invoice.amount)}`
          : invoice.status}
      </span>
      {overdue && (
        <span
          className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-bold animate-pulse"
          style={{ background: "var(--error-bg)", color: "var(--error)" }}
        >
          OVERDUE
        </span>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════
// INVOICE DETAIL MODAL
// ═══════════════════════════════════════════
function InvoiceDetailModal({
  invoice, open, onClose, onRecordPayment, showToast,
}: {
  invoice: Invoice | null; open: boolean; onClose: () => void;
  onRecordPayment: (inv: Invoice) => void;
  showToast: (msg: string, type?: string) => void;
}) {
  if (!invoice) return null;
  const overdue = isOverdue(invoice);
  const outstanding = invoice.amount - invoice.paidAmount;
  const subtotal = invoice.lineItems.reduce((s, li) => s + li.total, 0);

  return (
    <Modal open={open} onClose={onClose} title="Invoice Detail" wide>
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold font-heading" style={{ color: "var(--foreground)" }}>
            INVOICE
          </h3>
          <p className="font-mono text-sm mt-1" style={{ color: "var(--accent)" }}>{invoice.id}</p>
          <p className="text-xs mt-1" style={{ color: "var(--muted-foreground)" }}>
            Created {invoice.createdAt}
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm font-bold font-heading" style={{ color: "var(--foreground)" }}>
            Voltuswave
          </p>
          <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
            Orange Tech Shipping
          </p>
        </div>
      </div>

      {/* Details */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div>
          <p className="text-[10px] uppercase font-semibold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>
            Bill To
          </p>
          <p className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>{invoice.customer}</p>
        </div>
        <div>
          <p className="text-[10px] uppercase font-semibold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>
            Order
          </p>
          <button
            className="text-sm font-mono font-semibold"
            style={{ color: "var(--accent)" }}
            onClick={() => showToast(`Opening order ${invoice.orderId}...`, "info")}
          >
            {invoice.orderId}
          </button>
        </div>
        <div>
          <p className="text-[10px] uppercase font-semibold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>
            Route
          </p>
          <p className="text-sm" style={{ color: "var(--foreground)" }}>{invoice.route}</p>
        </div>
      </div>

      {/* Line Items */}
      <div className="rounded-lg overflow-hidden mb-4" style={{ border: "1px solid var(--border)" }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: "var(--surface-table-hover)" }}>
              <th className="px-4 py-2 text-left text-[10px] uppercase font-semibold tracking-wider" style={{ color: "var(--muted-foreground)" }}>#</th>
              <th className="px-4 py-2 text-left text-[10px] uppercase font-semibold tracking-wider" style={{ color: "var(--muted-foreground)" }}>Description</th>
              <th className="px-4 py-2 text-right text-[10px] uppercase font-semibold tracking-wider" style={{ color: "var(--muted-foreground)" }}>Qty</th>
              <th className="px-4 py-2 text-right text-[10px] uppercase font-semibold tracking-wider" style={{ color: "var(--muted-foreground)" }}>Unit Price</th>
              <th className="px-4 py-2 text-right text-[10px] uppercase font-semibold tracking-wider" style={{ color: "var(--muted-foreground)" }}>Total</th>
            </tr>
          </thead>
          <tbody>
            {invoice.lineItems.map((li, idx) => (
              <tr key={idx} style={{ borderTop: "1px solid var(--border)" }}>
                <td className="px-4 py-2 font-mono text-xs" style={{ color: "var(--muted-foreground)" }}>{idx + 1}</td>
                <td className="px-4 py-2" style={{ color: "var(--foreground)" }}>{li.description}</td>
                <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--foreground)" }}>{li.qty}</td>
                <td className="px-4 py-2 text-right font-mono" style={{ color: "var(--foreground)" }}>${fmt(li.unitPrice)}</td>
                <td className="px-4 py-2 text-right font-mono font-semibold" style={{ color: "var(--foreground)" }}>${fmt(li.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="flex justify-end mb-6">
        <div className="w-64 space-y-1 text-sm">
          <div className="flex justify-between" style={{ color: "var(--muted-foreground)" }}>
            <span>Subtotal</span>
            <span className="font-mono">${fmt(subtotal)}</span>
          </div>
          <div className="flex justify-between" style={{ color: "var(--muted-foreground)" }}>
            <span>Taxes</span>
            <span className="font-mono">$0.00</span>
          </div>
          <div
            className="flex justify-between pt-2 text-base font-bold"
            style={{ borderTop: "1px solid var(--border)", color: "var(--foreground)" }}
          >
            <span>Grand Total</span>
            <span className="font-mono">${fmt(invoice.amount)}</span>
          </div>
        </div>
      </div>

      {/* Payment Status */}
      <GlassCard className="p-4 mb-6">
        {invoice.status === "Paid" && (
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--success)" }} />
            <div>
              <p className="text-sm font-semibold" style={{ color: "var(--success)" }}>Paid in full</p>
              <p className="text-xs mt-1" style={{ color: "var(--muted-foreground)" }}>
                ${fmt(invoice.paidAmount)} on {invoice.paidDate} via {invoice.paymentMethod} (Ref: {invoice.paymentRef})
              </p>
            </div>
          </div>
        )}
        {invoice.status === "Partially Paid" && (
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--warning)" }} />
            <div>
              <p className="text-sm font-semibold" style={{ color: "var(--warning)" }}>Partially paid</p>
              <p className="text-xs mt-1" style={{ color: "var(--muted-foreground)" }}>
                ${fmt(invoice.paidAmount)} of ${fmt(invoice.amount)} received on {invoice.paidDate} via {invoice.paymentMethod} (Ref: {invoice.paymentRef}).
                Outstanding: <span className="font-mono font-semibold" style={{ color: "var(--error)" }}>${fmt(outstanding)}</span>
              </p>
            </div>
          </div>
        )}
        {invoice.status === "Unpaid" && (
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--error)" }} />
            <div>
              <p className="text-sm font-semibold" style={{ color: "var(--error)" }}>Unpaid</p>
              <p className="text-xs mt-1" style={{ color: "var(--muted-foreground)" }}>
                <span className="font-mono font-semibold">${fmt(invoice.amount)}</span> outstanding. Due: {invoice.dueDate}
              </p>
              {overdue && (
                <p className="text-xs font-bold mt-1 animate-pulse" style={{ color: "var(--error)" }}>
                  OVERDUE by {daysBetween(invoice.dueDate, TODAY)} days
                </p>
              )}
            </div>
          </div>
        )}
      </GlassCard>

      {/* Footer */}
      <div className="flex justify-end gap-3">
        {invoice.status !== "Paid" && (
          <button
            onClick={() => { onClose(); onRecordPayment(invoice); }}
            className="px-4 py-2 rounded-lg text-sm font-semibold transition-all"
            style={{
              background: "var(--success)", color: "#FFF",
              boxShadow: "0 2px 12px rgba(5,150,105,0.3)",
            }}
          >
            <CreditCard className="w-4 h-4 inline mr-1.5 -mt-0.5" />Record Payment
          </button>
        )}
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
          style={{ background: "var(--secondary)", color: "var(--foreground)" }}
        >
          Close
        </button>
      </div>
    </Modal>
  );
}

// ═══════════════════════════════════════════
// CREATE INVOICE MODAL
// ═══════════════════════════════════════════
function CreateInvoiceModal({
  open, onClose, onSubmit,
}: {
  open: boolean; onClose: () => void;
  onSubmit: (inv: Omit<Invoice, "id">) => void;
}) {
  const [selectedOrder, setSelectedOrder] = useState<AvailableOrder | null>(null);
  const [lineItems, setLineItems] = useState<LineItem[]>([
    { description: "", qty: 1, unitPrice: 0, total: 0 },
  ]);
  const [dueDate, setDueDate] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [flashTotal, setFlashTotal] = useState(false);

  const handleSelectOrder = (orderId: string) => {
    const order = AVAILABLE_ORDERS.find((o) => o.orderId === orderId);
    if (!order) return;
    setSelectedOrder(order);
    const cParts = order.containers.split("×");
    const qty = parseInt(cParts[0], 10) || 1;
    setLineItems([
      { description: `Ocean Freight — ${order.route}, ${order.containers}`, qty, unitPrice: order.rate, total: qty * order.rate },
      { description: "Documentation Charges", qty: 1, unitPrice: 500, total: 500 },
    ]);
  };

  const updateLineItem = (idx: number, field: keyof LineItem, value: string | number) => {
    setLineItems((prev) => {
      const items = [...prev];
      const item = { ...items[idx] };
      if (field === "description") item.description = value as string;
      else if (field === "qty") { item.qty = Math.max(1, Number(value) || 0); item.total = item.qty * item.unitPrice; }
      else if (field === "unitPrice") { item.unitPrice = Math.max(0, Number(value) || 0); item.total = item.qty * item.unitPrice; }
      items[idx] = item;
      return items;
    });
    setFlashTotal(true);
    setTimeout(() => setFlashTotal(false), 600);
  };

  const addLineItem = () => {
    setLineItems((prev) => [...prev, { description: "", qty: 1, unitPrice: 0, total: 0 }]);
  };

  const removeLineItem = (idx: number) => {
    if (lineItems.length <= 1) return;
    setLineItems((prev) => prev.filter((_, i) => i !== idx));
    setFlashTotal(true);
    setTimeout(() => setFlashTotal(false), 600);
  };

  const subtotal = lineItems.reduce((s, li) => s + li.total, 0);
  const grandTotal = subtotal;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!selectedOrder) errs.order = "Please select an order";
    lineItems.forEach((li, i) => {
      if (!li.description.trim()) errs[`desc-${i}`] = "Required";
      if (li.qty < 1) errs[`qty-${i}`] = "Min 1";
      if (li.unitPrice <= 0) errs[`price-${i}`] = "Must be > 0";
    });
    if (!dueDate) errs.dueDate = "Required";
    else if (dueDate < TODAY) errs.dueDate = "Must be today or later";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (!validate() || !selectedOrder) return;
    onSubmit({
      customer: selectedOrder.customer,
      customerId: "",
      orderId: selectedOrder.orderId,
      route: selectedOrder.route,
      amount: grandTotal,
      status: "Unpaid",
      dueDate,
      createdAt: TODAY,
      paidAmount: 0,
      paidDate: null,
      paymentMethod: null,
      paymentRef: null,
      lineItems: lineItems.map((li) => ({ ...li })),
    });
    // Reset
    setSelectedOrder(null);
    setLineItems([{ description: "", qty: 1, unitPrice: 0, total: 0 }]);
    setDueDate("");
    setErrors({});
  };

  const inputStyle: React.CSSProperties = {
    background: "var(--input)", border: "1px solid var(--input-border)",
    color: "var(--foreground)", borderRadius: 8,
  };

  return (
    <Modal open={open} onClose={onClose} title="Create Invoice" wide>
      {/* Step 1 — Select Order */}
      <div className="mb-6">
        <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--muted-foreground)" }}>
          Select Order *
        </label>
        <select
          value={selectedOrder?.orderId || ""}
          onChange={(e) => handleSelectOrder(e.target.value)}
          className="w-full px-3 py-2 text-sm font-mono"
          style={{
            ...inputStyle,
            borderColor: errors.order ? "var(--error)" : "var(--input-border)",
          }}
        >
          <option value="">Choose an order...</option>
          {AVAILABLE_ORDERS.map((o) => (
            <option key={o.orderId} value={o.orderId}>
              {o.orderId} — {o.customer} — {o.route}
            </option>
          ))}
        </select>
        {errors.order && <p className="text-xs mt-1" style={{ color: "var(--error)" }}>{errors.order}</p>}
      </div>

      {selectedOrder && (
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-[10px] uppercase font-semibold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>Customer</label>
            <p className="text-sm font-semibold px-3 py-2 rounded-lg" style={{ background: "var(--secondary)", color: "var(--foreground)" }}>
              {selectedOrder.customer}
            </p>
          </div>
          <div>
            <label className="block text-[10px] uppercase font-semibold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>Route</label>
            <p className="text-sm px-3 py-2 rounded-lg" style={{ background: "var(--secondary)", color: "var(--foreground)" }}>
              {selectedOrder.route}
            </p>
          </div>
        </div>
      )}

      {/* Step 2 — Line Items */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>
            Line Items
          </label>
          <button
            onClick={addLineItem}
            className="text-xs font-semibold px-2 py-1 rounded-lg transition-all flex items-center gap-1"
            style={{ color: "var(--accent)", background: "var(--surface-selected)" }}
          >
            <Plus className="w-3 h-3" /> Add Item
          </button>
        </div>

        <div className="rounded-lg overflow-hidden" style={{ border: "1px solid var(--border)" }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "var(--surface-table-hover)" }}>
                <th className="px-3 py-2 text-left text-[10px] uppercase font-semibold tracking-wider" style={{ color: "var(--muted-foreground)" }}>Description</th>
                <th className="px-3 py-2 text-right text-[10px] uppercase font-semibold tracking-wider w-20" style={{ color: "var(--muted-foreground)" }}>Qty</th>
                <th className="px-3 py-2 text-right text-[10px] uppercase font-semibold tracking-wider w-28" style={{ color: "var(--muted-foreground)" }}>Unit Price</th>
                <th className="px-3 py-2 text-right text-[10px] uppercase font-semibold tracking-wider w-28" style={{ color: "var(--muted-foreground)" }}>Total</th>
                <th className="px-2 py-2 w-10"></th>
              </tr>
            </thead>
            <tbody>
              {lineItems.map((li, idx) => (
                <tr key={idx} style={{ borderTop: "1px solid var(--border)" }}>
                  <td className="px-3 py-1.5">
                    <input
                      value={li.description}
                      onChange={(e) => updateLineItem(idx, "description", e.target.value)}
                      placeholder="Description"
                      className="w-full px-2 py-1 text-sm rounded"
                      style={{
                        ...inputStyle,
                        borderColor: errors[`desc-${idx}`] ? "var(--error)" : "var(--input-border)",
                      }}
                    />
                  </td>
                  <td className="px-3 py-1.5">
                    <input
                      type="number" min={1} value={li.qty}
                      onChange={(e) => updateLineItem(idx, "qty", e.target.value)}
                      className="w-full px-2 py-1 text-sm text-right font-mono rounded"
                      style={{
                        ...inputStyle,
                        borderColor: errors[`qty-${idx}`] ? "var(--error)" : "var(--input-border)",
                      }}
                    />
                  </td>
                  <td className="px-3 py-1.5">
                    <input
                      type="number" min={0} step={0.01} value={li.unitPrice || ""}
                      onChange={(e) => updateLineItem(idx, "unitPrice", e.target.value)}
                      className="w-full px-2 py-1 text-sm text-right font-mono rounded"
                      style={{
                        ...inputStyle,
                        borderColor: errors[`price-${idx}`] ? "var(--error)" : "var(--input-border)",
                      }}
                    />
                  </td>
                  <td className="px-3 py-1.5 text-right font-mono font-semibold text-sm" style={{ color: "var(--foreground)" }}>
                    ${fmt(li.total)}
                  </td>
                  <td className="px-2 py-1.5 text-center">
                    {lineItems.length > 1 && (
                      <button onClick={() => removeLineItem(idx)} className="p-1 rounded hover:bg-red-100">
                        <Trash2 className="w-3.5 h-3.5" style={{ color: "var(--error)" }} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end mt-3">
          <div className="w-64 space-y-1 text-sm">
            <div className="flex justify-between" style={{ color: "var(--muted-foreground)" }}>
              <span>Subtotal</span>
              <span className="font-mono">${fmt(subtotal)}</span>
            </div>
            <div className="flex justify-between" style={{ color: "var(--muted-foreground)" }}>
              <span>Taxes</span>
              <span className="font-mono">$0.00</span>
            </div>
            <div
              className="flex justify-between pt-2 text-base font-bold transition-all duration-500"
              style={{
                borderTop: "1px solid var(--border)", color: "var(--foreground)",
                background: flashTotal ? "rgba(251,191,36,0.15)" : "transparent",
                borderRadius: 4, padding: "8px 0 0 0",
              }}
            >
              <span>Grand Total</span>
              <span className="font-mono">${fmt(grandTotal)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Step 3 — Due Date */}
      <div className="mb-6">
        <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--muted-foreground)" }}>
          Due Date *
        </label>
        <input
          type="date" value={dueDate} min={TODAY}
          onChange={(e) => setDueDate(e.target.value)}
          className="px-3 py-2 text-sm font-mono rounded-lg"
          style={{
            ...inputStyle,
            borderColor: errors.dueDate ? "var(--error)" : "var(--input-border)",
          }}
        />
        {errors.dueDate && <p className="text-xs mt-1" style={{ color: "var(--error)" }}>{errors.dueDate}</p>}
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3">
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-lg text-sm font-medium"
          style={{ background: "var(--secondary)", color: "var(--foreground)" }}
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          className="px-4 py-2 rounded-lg text-sm font-bold transition-all"
          style={{
            background: "var(--cta)", color: "var(--cta-foreground)",
            boxShadow: "0 2px 16px var(--glow-cta)",
          }}
        >
          Create Invoice
        </button>
      </div>
    </Modal>
  );
}

// ═══════════════════════════════════════════
// RECORD PAYMENT MODAL
// ═══════════════════════════════════════════
function RecordPaymentModal({
  invoice, open, onClose, onSubmit,
}: {
  invoice: Invoice | null; open: boolean; onClose: () => void;
  onSubmit: (invoiceId: string, amount: number, date: string, method: string, ref: string) => void;
}) {
  const [amount, setAmount] = useState("");
  const [payDate, setPayDate] = useState(TODAY);
  const [method, setMethod] = useState("");
  const [ref, setRef] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!invoice) return null;
  const outstanding = invoice.amount - invoice.paidAmount;

  const validate = () => {
    const errs: Record<string, string> = {};
    const numAmt = parseFloat(amount);
    if (!amount || isNaN(numAmt) || numAmt <= 0) errs.amount = "Enter a valid amount";
    else if (numAmt > outstanding) errs.amount = `Amount exceeds outstanding balance of $${fmt(outstanding)}`;
    if (!payDate) errs.payDate = "Required";
    if (!method) errs.method = "Select a payment method";
    if (!ref.trim()) errs.ref = "Enter a reference number";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSubmit(invoice.id, parseFloat(amount), payDate, method, ref.trim());
    setAmount(""); setPayDate(TODAY); setMethod(""); setRef(""); setErrors({});
  };

  const inputStyle: React.CSSProperties = {
    background: "var(--input)", border: "1px solid var(--input-border)",
    color: "var(--foreground)", borderRadius: 8,
  };

  return (
    <Modal open={open} onClose={onClose} title={`Record Payment for ${invoice.id}`}>
      {/* Read-only display */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <p className="text-[10px] uppercase font-semibold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>Customer</p>
          <p className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>{invoice.customer}</p>
        </div>
        <div>
          <p className="text-[10px] uppercase font-semibold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>Invoice Amount</p>
          <p className="text-sm font-mono font-semibold" style={{ color: "var(--foreground)" }}>${fmt(invoice.amount)}</p>
        </div>
        <div>
          <p className="text-[10px] uppercase font-semibold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>Already Paid</p>
          <p className="text-sm font-mono" style={{ color: "var(--muted-foreground)" }}>${fmt(invoice.paidAmount)}</p>
        </div>
        <div>
          <p className="text-[10px] uppercase font-semibold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>Outstanding Balance</p>
          <p className="text-lg font-mono font-bold" style={{ color: "var(--error)" }}>${fmt(outstanding)}</p>
        </div>
      </div>

      <div className="space-y-4 mb-6" style={{ borderTop: "1px solid var(--border)", paddingTop: 16 }}>
        {/* Amount */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>
            Payment Amount ($) *
          </label>
          <input
            type="number" min={0} step={0.01} value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full px-3 py-2 text-sm font-mono"
            style={{ ...inputStyle, borderColor: errors.amount ? "var(--error)" : "var(--input-border)" }}
          />
          {errors.amount && <p className="text-xs mt-1" style={{ color: "var(--error)" }}>{errors.amount}</p>}
        </div>

        {/* Date */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>
            Payment Date *
          </label>
          <input
            type="date" value={payDate}
            onChange={(e) => setPayDate(e.target.value)}
            className="w-full px-3 py-2 text-sm font-mono"
            style={{ ...inputStyle, borderColor: errors.payDate ? "var(--error)" : "var(--input-border)" }}
          />
          {errors.payDate && <p className="text-xs mt-1" style={{ color: "var(--error)" }}>{errors.payDate}</p>}
        </div>

        {/* Method */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>
            Payment Method *
          </label>
          <select
            value={method} onChange={(e) => setMethod(e.target.value)}
            className="w-full px-3 py-2 text-sm"
            style={{ ...inputStyle, borderColor: errors.method ? "var(--error)" : "var(--input-border)" }}
          >
            <option value="">Select method...</option>
            {PAYMENT_METHODS.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
          {errors.method && <p className="text-xs mt-1" style={{ color: "var(--error)" }}>{errors.method}</p>}
        </div>

        {/* Reference */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>
            Reference Number *
          </label>
          <input
            value={ref} onChange={(e) => setRef(e.target.value)}
            placeholder="e.g. NEFT-20260214-XXXX"
            className="w-full px-3 py-2 text-sm font-mono"
            style={{ ...inputStyle, borderColor: errors.ref ? "var(--error)" : "var(--input-border)" }}
          />
          {errors.ref && <p className="text-xs mt-1" style={{ color: "var(--error)" }}>{errors.ref}</p>}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3">
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-lg text-sm font-medium"
          style={{ background: "var(--secondary)", color: "var(--foreground)" }}
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          className="px-4 py-2 rounded-lg text-sm font-bold transition-all"
          style={{
            background: "var(--success)", color: "#FFF",
            boxShadow: "0 2px 12px rgba(5,150,105,0.3)",
          }}
        >
          Record Payment
        </button>
      </div>
    </Modal>
  );
}

// ═══════════════════════════════════════════
// SORTABLE HEADER
// ═══════════════════════════════════════════
function SortHeader({
  label, sortKey, currentSort, currentDir, onSort, align = "left",
}: {
  label: string; sortKey: string; currentSort: string; currentDir: "asc" | "desc";
  onSort: (key: string) => void; align?: "left" | "right";
}) {
  const active = currentSort === sortKey;
  return (
    <th
      className={`px-4 py-3 text-[10px] uppercase font-semibold tracking-wider cursor-pointer select-none transition-colors ${align === "right" ? "text-right" : "text-left"}`}
      style={{ color: active ? "var(--accent)" : "var(--muted-foreground)" }}
      onClick={() => onSort(sortKey)}
    >
      <span className="inline-flex items-center gap-1">
        {label}
        {active && (currentDir === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
      </span>
    </th>
  );
}

// ═══════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════
interface AdminInvoicesProps {
  showToast: (msg: string, type?: string) => void;
}

export function AdminInvoices({ showToast }: AdminInvoicesProps) {
  const [invoices, setInvoices] = useState<Invoice[]>(SEED_INVOICES);

  // Modals
  const [detailInvoice, setDetailInvoice] = useState<Invoice | null>(null);
  const [paymentInvoice, setPaymentInvoice] = useState<Invoice | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  // Filters
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [customerFilter, setCustomerFilter] = useState("All");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  // Sort
  const [sortKey, setSortKey] = useState("dueDate");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  // Pagination
  const [page, setPage] = useState(1);
  const perPage = 8;

  const handleSort = (key: string) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("asc"); }
    setPage(1);
  };

  const uniqueCustomers = useMemo(() => {
    const set = new Set(invoices.map((i) => i.customer));
    return Array.from(set).sort();
  }, [invoices]);

  const hasActiveFilters = search || statusFilter !== "All" || customerFilter !== "All" || dateFrom || dateTo;

  const clearFilters = () => {
    setSearch(""); setStatusFilter("All"); setCustomerFilter("All");
    setDateFrom(""); setDateTo(""); setPage(1);
  };

  // Filtered + Sorted
  const filtered = useMemo(() => {
    let result = [...invoices];

    // Search
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (i) =>
          i.id.toLowerCase().includes(q) ||
          i.customer.toLowerCase().includes(q) ||
          i.orderId.toLowerCase().includes(q)
      );
    }

    // Status
    if (statusFilter === "Overdue") {
      result = result.filter((i) => isOverdue(i));
    } else if (statusFilter !== "All") {
      result = result.filter((i) => i.status === statusFilter);
    }

    // Customer
    if (customerFilter !== "All") {
      result = result.filter((i) => i.customer === customerFilter);
    }

    // Date range
    if (dateFrom) result = result.filter((i) => i.dueDate >= dateFrom);
    if (dateTo) result = result.filter((i) => i.dueDate <= dateTo);

    // Sort
    result.sort((a, b) => {
      let cmp = 0;
      switch (sortKey) {
        case "id": cmp = a.id.localeCompare(b.id); break;
        case "customer": cmp = a.customer.localeCompare(b.customer); break;
        case "amount": cmp = a.amount - b.amount; break;
        case "dueDate": cmp = a.dueDate.localeCompare(b.dueDate); break;
        case "status": {
          const order: Record<InvoiceStatus, number> = { Unpaid: 0, "Partially Paid": 1, Paid: 2 };
          cmp = order[a.status] - order[b.status];
          break;
        }
        default: cmp = 0;
      }
      return sortDir === "asc" ? cmp : -cmp;
    });

    return result;
  }, [invoices, search, statusFilter, customerFilter, dateFrom, dateTo, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  // KPIs
  const kpis = useMemo(() => {
    const unpaidPartial = invoices.filter((i) => i.status !== "Paid");
    const totalOutstanding = unpaidPartial.reduce((s, i) => s + (i.amount - i.paidAmount), 0);
    const overdueCount = invoices.filter((i) => isOverdue(i)).length;
    const paidThisMonth = invoices.filter(
      (i) => i.status === "Paid" && i.paidDate && i.paidDate.startsWith("2026-02")
    ).length;
    const totalRevenue = invoices.reduce((s, i) => s + i.paidAmount, 0);
    return { totalOutstanding, overdueCount, paidThisMonth, totalRevenue };
  }, [invoices]);

  // Create Invoice
  const handleCreateInvoice = useCallback((data: Omit<Invoice, "id">) => {
    const id = nextInvoiceId(invoices);
    setInvoices((prev) => [{ ...data, id }, ...prev]);
    setShowCreate(false);
    showToast(`Invoice ${id} created successfully — Customer notified`, "success");
  }, [invoices, showToast]);

  // Record Payment
  const handleRecordPayment = useCallback((invoiceId: string, amount: number, date: string, method: string, ref: string) => {
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id !== invoiceId) return inv;
        const newPaid = inv.paidAmount + amount;
        return {
          ...inv,
          paidAmount: newPaid,
          status: newPaid >= inv.amount ? "Paid" : "Partially Paid",
          paidDate: date,
          paymentMethod: method,
          paymentRef: ref,
        };
      })
    );
    setPaymentInvoice(null);
    showToast(`Payment of $${fmt(amount)} recorded for ${invoiceId}`, "success");
  }, [showToast]);

  const inputStyle: React.CSSProperties = {
    background: "var(--input)", border: "1px solid var(--input-border)",
    color: "var(--foreground)", borderRadius: 8,
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold font-heading" style={{ color: "var(--foreground)" }}>
            Invoices
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--muted-foreground)" }}>
            Manage billing and payment tracking
          </p>
        </div>
        <button
          onClick={() => setShowCreate(true)}
          className="px-4 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2"
          style={{
            background: "var(--cta)", color: "var(--cta-foreground)",
            boxShadow: "0 2px 16px var(--glow-cta)",
          }}
        >
          <Plus className="w-4 h-4" /> Create Invoice
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KPICard
          label="Total Outstanding"
          value={`$${fmt(kpis.totalOutstanding)}`}
          icon={DollarSign}
          color={kpis.totalOutstanding > 0 ? "var(--error)" : "var(--success)"}
        />
        <KPICard
          label="Overdue"
          value={kpis.overdueCount}
          icon={AlertTriangle}
          color="var(--error)"
          pulse={kpis.overdueCount > 0}
        />
        <KPICard
          label="Paid This Month"
          value={kpis.paidThisMonth}
          icon={CheckCircle}
          color="var(--success)"
        />
        <KPICard
          label="Total Revenue"
          value={`$${fmt(kpis.totalRevenue)}`}
          icon={DollarSign}
          color="var(--accent)"
        />
      </div>

      {/* Filters */}
      <GlassCard className="p-4 mb-6">
        <div className="flex flex-wrap gap-3 items-end">
          {/* Search */}
          <div className="flex-1 min-w-[200px] relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4" style={{ color: "var(--muted-foreground)" }} />
            <input
              type="text" placeholder="Search invoices..."
              value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg"
              style={inputStyle}
            />
          </div>

          {/* Status */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
              className="px-3 py-2 text-sm rounded-lg"
              style={inputStyle}
            >
              <option value="All">All Status</option>
              <option value="Unpaid">Unpaid</option>
              <option value="Partially Paid">Partially Paid</option>
              <option value="Paid">Paid</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>

          {/* Customer */}
          <div>
            <select
              value={customerFilter}
              onChange={(e) => { setCustomerFilter(e.target.value); setPage(1); }}
              className="px-3 py-2 text-sm rounded-lg"
              style={inputStyle}
            >
              <option value="All">All Customers</option>
              {uniqueCustomers.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Date Range */}
          <div className="flex items-center gap-2">
            <input
              type="date" value={dateFrom}
              onChange={(e) => { setDateFrom(e.target.value); setPage(1); }}
              className="px-2 py-2 text-xs font-mono rounded-lg"
              style={inputStyle}
              placeholder="From"
            />
            <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>to</span>
            <input
              type="date" value={dateTo}
              onChange={(e) => { setDateTo(e.target.value); setPage(1); }}
              className="px-2 py-2 text-xs font-mono rounded-lg"
              style={inputStyle}
              placeholder="To"
            />
          </div>

          {hasActiveFilters && (
            <button onClick={clearFilters} className="text-xs font-semibold flex items-center gap-1" style={{ color: "var(--accent)" }}>
              <X className="w-3 h-3" /> Clear Filters
            </button>
          )}
        </div>
      </GlassCard>

      {/* Table */}
      <GlassCard className="overflow-hidden mb-4">
        {filtered.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <FileText className="w-12 h-12 mx-auto mb-3" style={{ color: "var(--muted-foreground)", opacity: 0.4 }} />
            <p className="text-sm font-medium" style={{ color: "var(--muted-foreground)" }}>
              {hasActiveFilters ? "No invoices match your filters" : "No invoices yet. Create your first invoice using the button above."}
            </p>
            {hasActiveFilters && (
              <button onClick={clearFilters} className="mt-2 text-xs font-semibold" style={{ color: "var(--accent)" }}>
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ background: "var(--surface-table-hover)" }}>
                    <SortHeader label="Invoice ID" sortKey="id" currentSort={sortKey} currentDir={sortDir} onSort={handleSort} />
                    <SortHeader label="Customer" sortKey="customer" currentSort={sortKey} currentDir={sortDir} onSort={handleSort} />
                    <th className="px-4 py-3 text-left text-[10px] uppercase font-semibold tracking-wider" style={{ color: "var(--muted-foreground)" }}>Order ID</th>
                    <SortHeader label="Amount" sortKey="amount" currentSort={sortKey} currentDir={sortDir} onSort={handleSort} align="right" />
                    <SortHeader label="Status" sortKey="status" currentSort={sortKey} currentDir={sortDir} onSort={handleSort} />
                    <SortHeader label="Due Date" sortKey="dueDate" currentSort={sortKey} currentDir={sortDir} onSort={handleSort} />
                    <th className="px-4 py-3 text-left text-[10px] uppercase font-semibold tracking-wider" style={{ color: "var(--muted-foreground)" }}>Paid Date</th>
                    <th className="px-4 py-3 text-left text-[10px] uppercase font-semibold tracking-wider" style={{ color: "var(--muted-foreground)" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((inv, idx) => {
                    const overdue = isOverdue(inv);
                    return (
                      <tr
                        key={inv.id}
                        className="transition-colors"
                        style={{
                          borderTop: "1px solid var(--border)",
                          borderLeft: overdue ? "3px solid #EF4444" : "3px solid transparent",
                          boxShadow: overdue ? "inset 4px 0 12px rgba(239,68,68,0.08)" : "none",
                          opacity: inv.status === "Paid" ? 0.85 : 1,
                          animationDelay: `${idx * 40}ms`,
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = "var(--surface-table-hover)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                      >
                        <td className="px-4 py-3 font-mono text-xs font-semibold" style={{ color: "var(--accent)" }}>
                          {inv.id}
                        </td>
                        <td className="px-4 py-3 font-semibold" style={{ color: "var(--foreground)" }}>
                          {inv.customer}
                        </td>
                        <td className="px-4 py-3">
                          <button
                            className="font-mono text-xs font-semibold transition-colors"
                            style={{ color: "var(--accent)" }}
                            onClick={() => showToast(`Opening order ${inv.orderId}...`, "info")}
                          >
                            {inv.orderId}
                          </button>
                        </td>
                        <td className="px-4 py-3 text-right font-mono font-semibold" style={{ color: "var(--foreground)" }}>
                          ${fmt(inv.amount)}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge invoice={inv} />
                        </td>
                        <td className="px-4 py-3 text-xs font-mono" style={{ color: "var(--muted-foreground)" }}>
                          {inv.dueDate}
                        </td>
                        <td className="px-4 py-3 text-xs font-mono" style={{ color: "var(--muted-foreground)" }}>
                          {inv.paidDate || "—"}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setDetailInvoice(inv)}
                              className="px-2.5 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1"
                              style={{ background: "var(--surface-selected)", color: "var(--accent)" }}
                            >
                              <Eye className="w-3 h-3" /> View
                            </button>
                            {inv.status !== "Paid" && (
                              <button
                                onClick={() => setPaymentInvoice(inv)}
                                className="px-2.5 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1"
                                style={{ background: "var(--success-bg)", color: "var(--success)" }}
                              >
                                <CreditCard className="w-3 h-3" /> Pay
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                Showing {Math.min((page - 1) * perPage + 1, filtered.length)}-{Math.min(page * perPage, filtered.length)} of {filtered.length} invoices
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="p-1.5 rounded-lg transition-colors disabled:opacity-30"
                  style={{ color: "var(--foreground)" }}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className="w-7 h-7 rounded-lg text-xs font-semibold transition-all"
                    style={{
                      background: page === p ? "var(--accent)" : "transparent",
                      color: page === p ? "#FFF" : "var(--muted-foreground)",
                    }}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="p-1.5 rounded-lg transition-colors disabled:opacity-30"
                  style={{ color: "var(--foreground)" }}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </GlassCard>

      {/* Modals */}
      <InvoiceDetailModal
        invoice={detailInvoice}
        open={!!detailInvoice}
        onClose={() => setDetailInvoice(null)}
        onRecordPayment={setPaymentInvoice}
        showToast={showToast}
      />
      <CreateInvoiceModal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        onSubmit={handleCreateInvoice}
      />
      <RecordPaymentModal
        invoice={paymentInvoice}
        open={!!paymentInvoice}
        onClose={() => setPaymentInvoice(null)}
        onSubmit={handleRecordPayment}
      />
    </div>
  );
}
