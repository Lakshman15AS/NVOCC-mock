"use client";

import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import {
  Search, ArrowLeft, Eye, Package, Ship, Box, DollarSign, Calendar,
  Mail, Phone, MapPin, FileText, Receipt, MessageSquare, Plus,
  ChevronLeft, ChevronRight, ChevronUp, ChevronDown, X, Clock,
  CheckCircle, AlertCircle, Truck,
} from "lucide-react";

// ═══════════════════════════════════════════
// TYPES
// ═══════════════════════════════════════════
interface CustomerOrder {
  id: string;
  route: string;
  status: "Booked" | "In Transit" | "Arrived" | "Delivered" | "Cancelled";
  containers: string;
  rate: number;
  date: string;
}

interface CustomerDocument {
  name: string;
  type: string;
  orderId: string;
  status: "Verified" | "Pending";
  date: string;
}

interface CustomerInvoice {
  id: string;
  orderId: string;
  amount: number;
  status: "Paid" | "Partially Paid" | "Unpaid";
  dueDate: string;
  paidDate: string | null;
}

interface CustomerNote {
  id: number;
  text: string;
  author: string;
  date: string;
}

interface CustomerProfile {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  address: string;
  joinDate: string;
  status: "Active" | "Inactive";
  totalOrders: number;
  activeOrders: number;
  containersShipped: number;
  totalRevenue: number;
  lastOrderDate: string;
  orders: CustomerOrder[];
  documents: CustomerDocument[];
  invoices: CustomerInvoice[];
  notes: CustomerNote[];
}

// ═══════════════════════════════════════════
// SEED DATA (8 Customers)
// ═══════════════════════════════════════════
const SEED_CUSTOMERS: CustomerProfile[] = [
  {
    id: "CUST-001", name: "Vikram Singh", company: "Singh Commodities",
    email: "vikram@singhcommodities.in", phone: "+91-97234-56789",
    address: "12 Marine Drive, Fort, Mumbai 400001",
    joinDate: "2025-08-15", status: "Active",
    totalOrders: 15, activeOrders: 2, containersShipped: 42, totalRevenue: 89250,
    lastOrderDate: "2026-02-08",
    orders: [
      { id: "ORD-20260218", route: "Mumbai → Jebel Ali", status: "In Transit", containers: "5×40GP", rate: 1550, date: "2026-02-05" },
      { id: "ORD-20260195", route: "Nhava Sheva → Felixstowe", status: "Booked", containers: "3×40GP", rate: 1700, date: "2026-02-08" },
      { id: "ORD-20260168", route: "Nhava Sheva → Felixstowe", status: "Delivered", containers: "3×40GP", rate: 1700, date: "2026-01-15" },
      { id: "ORD-20260140", route: "Mumbai → Hamburg", status: "Delivered", containers: "2×40HC", rate: 1900, date: "2025-12-20" },
      { id: "ORD-20260112", route: "Chennai → Singapore", status: "Delivered", containers: "4×20GP", rate: 1100, date: "2025-11-10" },
    ],
    documents: [
      { name: "BL_Singh_218.pdf", type: "Bill of Lading", orderId: "ORD-20260218", status: "Verified", date: "2026-02-06" },
      { name: "Invoice_218.pdf", type: "Commercial Invoice", orderId: "ORD-20260218", status: "Pending", date: "2026-02-06" },
      { name: "BL_Singh_195.pdf", type: "Bill of Lading", orderId: "ORD-20260195", status: "Verified", date: "2026-02-09" },
    ],
    invoices: [
      { id: "INV-20260036", orderId: "ORD-20260168", amount: 6100, status: "Paid", dueDate: "2026-02-05", paidDate: "2026-02-03" },
      { id: "INV-20260051", orderId: "ORD-20260218", amount: 8750, status: "Unpaid", dueDate: "2026-02-28", paidDate: null },
    ],
    notes: [
      { id: 1, text: "Vikram prefers original BL release. Always confirm before switching to telex.", author: "Priya Sharma", date: "2026-01-20T10:30:00" },
      { id: 2, text: "High-value customer. Consider priority support for his shipments.", author: "Priya Sharma", date: "2025-12-15T14:00:00" },
    ],
  },
  {
    id: "CUST-002", name: "Ananya Iyer", company: "Iyer Exports",
    email: "ananya@iyerexports.in", phone: "+91-98111-22334",
    address: "45 Nungambakkam High Road, Chennai 600034",
    joinDate: "2025-09-01", status: "Active",
    totalOrders: 12, activeOrders: 1, containersShipped: 28, totalRevenue: 67200,
    lastOrderDate: "2026-02-12",
    orders: [
      { id: "ORD-20260224", route: "Nhava Sheva → Jebel Ali", status: "Booked", containers: "3×40GP", rate: 1550, date: "2026-02-14" },
      { id: "ORD-20260175", route: "Mundra → Rotterdam", status: "Delivered", containers: "2×40HC", rate: 1900, date: "2026-01-25" },
      { id: "ORD-20260150", route: "Nhava Sheva → Hamburg", status: "Delivered", containers: "2×40HC", rate: 2100, date: "2025-12-10" },
    ],
    documents: [
      { name: "BL_Iyer_175.pdf", type: "Bill of Lading", orderId: "ORD-20260175", status: "Verified", date: "2026-02-07" },
      { name: "COO_Iyer_175.pdf", type: "Certificate of Origin", orderId: "ORD-20260175", status: "Pending", date: "2026-02-07" },
    ],
    invoices: [
      { id: "INV-20260042", orderId: "ORD-20260175", amount: 4750, status: "Paid", dueDate: "2026-02-15", paidDate: "2026-02-08" },
      { id: "INV-20260024", orderId: "ORD-20260150", amount: 5200, status: "Paid", dueDate: "2026-01-28", paidDate: "2026-01-26" },
    ],
    notes: [
      { id: 1, text: "Ananya requires certificate of origin for all EU-bound shipments.", author: "Vikram Singh", date: "2026-01-10T09:15:00" },
    ],
  },
  {
    id: "CUST-003", name: "Sanjay Patel", company: "Patel Textiles",
    email: "sanjay@pateltextiles.in", phone: "+91-98222-11133",
    address: "78 Ring Road, Surat 395003",
    joinDate: "2025-10-20", status: "Active",
    totalOrders: 10, activeOrders: 0, containersShipped: 22, totalRevenue: 54000,
    lastOrderDate: "2026-02-11",
    orders: [
      { id: "ORD-20260170", route: "Chennai → Colombo", status: "Delivered", containers: "2×20GP", rate: 1200, date: "2026-01-28" },
      { id: "ORD-20260145", route: "Nhava Sheva → Rotterdam", status: "Cancelled", containers: "2×40GP", rate: 1650, date: "2026-01-10" },
    ],
    documents: [
      { name: "BL_Patel_170.pdf", type: "Bill of Lading", orderId: "ORD-20260170", status: "Verified", date: "2026-02-05" },
      { name: "Invoice_Patel_170.pdf", type: "Commercial Invoice", orderId: "ORD-20260170", status: "Pending", date: "2026-02-05" },
    ],
    invoices: [
      { id: "INV-20260039", orderId: "ORD-20260170", amount: 3200, status: "Paid", dueDate: "2026-02-08", paidDate: "2026-02-05" },
    ],
    notes: [],
  },
  {
    id: "CUST-004", name: "John Doe", company: "Mehta Trading Co.",
    email: "sasi@voltuswave.com", phone: "+91-98765-43210",
    address: "204 Trade Center, Andheri East, Mumbai 400069",
    joinDate: "2026-01-15", status: "Active",
    totalOrders: 8, activeOrders: 3, containersShipped: 18, totalRevenue: 48750,
    lastOrderDate: "2026-02-10",
    orders: [
      { id: "ORD-20260225", route: "Chennai → Singapore", status: "Booked", containers: "2×20GP", rate: 1100, date: "2026-02-14" },
      { id: "ORD-20260189", route: "Nhava Sheva → Jebel Ali", status: "In Transit", containers: "3×40GP", rate: 1550, date: "2026-02-10" },
      { id: "ORD-20260185", route: "Nhava Sheva → Felixstowe", status: "Arrived", containers: "1×40HC", rate: 1900, date: "2026-01-28" },
    ],
    documents: [
      { name: "BL_MSKU1234567.pdf", type: "Bill of Lading", orderId: "ORD-20260189", status: "Verified", date: "2026-02-12" },
      { name: "CommercialInvoice_189.pdf", type: "Commercial Invoice", orderId: "ORD-20260189", status: "Pending", date: "2026-02-11" },
    ],
    invoices: [
      { id: "INV-20260048", orderId: "ORD-20260189", amount: 5850, status: "Partially Paid", dueDate: "2026-02-20", paidDate: "2026-02-12" },
      { id: "INV-20260045", orderId: "ORD-20260225", amount: 2850, status: "Unpaid", dueDate: "2026-03-01", paidDate: null },
    ],
    notes: [
      { id: 1, text: "Rajesh is a new customer, referred by Vikram Singh. Offer competitive rates for first 5 orders.", author: "Priya Sharma", date: "2026-01-15T11:00:00" },
    ],
  },
  {
    id: "CUST-005", name: "Deepak Kumar", company: "Kumar Industries",
    email: "deepak@kumarindustries.com", phone: "+91-96543-21098",
    address: "Industrial Area Phase II, Chandigarh 160002",
    joinDate: "2025-11-05", status: "Active",
    totalOrders: 7, activeOrders: 1, containersShipped: 15, totalRevenue: 41650,
    lastOrderDate: "2026-02-13",
    orders: [
      { id: "ORD-20260215", route: "Nhava Sheva → Colombo", status: "In Transit", containers: "3×20GP", rate: 1100, date: "2026-02-03" },
      { id: "ORD-20260165", route: "Mundra → Djibouti", status: "Delivered", containers: "1×20GP", rate: 1800, date: "2026-01-20" },
    ],
    documents: [
      { name: "BL_Kumar_165.pdf", type: "Bill of Lading", orderId: "ORD-20260165", status: "Verified", date: "2026-02-03" },
    ],
    invoices: [
      { id: "INV-20260033", orderId: "ORD-20260165", amount: 2400, status: "Partially Paid", dueDate: "2026-02-18", paidDate: "2026-02-10" },
    ],
    notes: [],
  },
  {
    id: "CUST-006", name: "Priya Nair", company: "Nair Spices",
    email: "priya@nairspices.com", phone: "+91-99876-54321",
    address: "Spice Market Road, Kochi 682001",
    joinDate: "2025-07-20", status: "Active",
    totalOrders: 6, activeOrders: 0, containersShipped: 14, totalRevenue: 32400,
    lastOrderDate: "2026-01-15",
    orders: [
      { id: "ORD-20260160", route: "Chennai → Shanghai", status: "Delivered", containers: "2×20GP", rate: 1400, date: "2026-01-10" },
      { id: "ORD-20260220", route: "Kochi → Hamburg", status: "Booked", containers: "4×20RF", rate: 2200, date: "2026-02-13" },
    ],
    documents: [
      { name: "Insurance_Nair_160.pdf", type: "Insurance Certificate", orderId: "ORD-20260160", status: "Verified", date: "2026-02-01" },
      { name: "BL_Nair_160.pdf", type: "Bill of Lading", orderId: "ORD-20260160", status: "Verified", date: "2026-02-01" },
    ],
    invoices: [
      { id: "INV-20260030", orderId: "ORD-20260160", amount: 3600, status: "Paid", dueDate: "2026-02-01", paidDate: "2026-01-30" },
    ],
    notes: [],
  },
  {
    id: "CUST-007", name: "Meera Rao", company: "Rao Agri Exports",
    email: "meera@raoagri.in", phone: "+91-98765-00011",
    address: "Agri Export Zone, Vizag 530012",
    joinDate: "2025-12-01", status: "Active",
    totalOrders: 4, activeOrders: 1, containersShipped: 8, totalRevenue: 21800,
    lastOrderDate: "2026-02-09",
    orders: [
      { id: "ORD-20260210", route: "Vizag → Durban", status: "In Transit", containers: "2×40HC", rate: 2000, date: "2026-02-01" },
      { id: "ORD-20260155", route: "Mundra → Jebel Ali", status: "Delivered", containers: "1×20GP", rate: 1350, date: "2026-01-05" },
    ],
    documents: [
      { name: "BL_Rao_155.pdf", type: "Bill of Lading", orderId: "ORD-20260155", status: "Verified", date: "2026-01-30" },
    ],
    invoices: [
      { id: "INV-20260027", orderId: "ORD-20260155", amount: 1800, status: "Unpaid", dueDate: "2026-02-12", paidDate: null },
    ],
    notes: [],
  },
  {
    id: "CUST-008", name: "Arjun Deshmukh", company: "Deshmukh Chemicals",
    email: "arjun@deshmukhchem.com", phone: "+91-99001-88776",
    address: "MIDC, Pune 411018",
    joinDate: "2025-06-10", status: "Inactive",
    totalOrders: 3, activeOrders: 0, containersShipped: 6, totalRevenue: 18500,
    lastOrderDate: "2025-11-20",
    orders: [
      { id: "ORD-20260090", route: "Nhava Sheva → Singapore", status: "Delivered", containers: "2×20GP", rate: 1100, date: "2025-11-20" },
    ],
    documents: [],
    invoices: [
      { id: "INV-20260015", orderId: "ORD-20260090", amount: 2800, status: "Paid", dueDate: "2025-12-15", paidDate: "2025-12-10" },
    ],
    notes: [
      { id: 1, text: "Customer has not placed orders in 3 months. Reach out for re-engagement.", author: "Priya Sharma", date: "2026-02-01T09:00:00" },
    ],
  },
];

// ═══════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════
const ORDER_STATUS_COLORS: Record<string, { color: string; bg: string }> = {
  Booked: { color: "#1E40AF", bg: "#DBEAFE" },
  "In Transit": { color: "#92400E", bg: "#FEF3C7" },
  Arrived: { color: "#6D28D9", bg: "#EDE9FE" },
  Delivered: { color: "#065F46", bg: "#D1FAE5" },
  Cancelled: { color: "#991B1B", bg: "#FEE2E2" },
};

const DOC_TYPE_COLORS: Record<string, { color: string; bg: string }> = {
  "Bill of Lading": { color: "#1E40AF", bg: "#DBEAFE" },
  "Commercial Invoice": { color: "#6D28D9", bg: "#EDE9FE" },
  "Certificate of Origin": { color: "#92400E", bg: "#FEF3C7" },
  "Insurance Certificate": { color: "#9D174D", bg: "#FCE7F3" },
  "Packing List": { color: "#065F46", bg: "#D1FAE5" },
  "Booking Confirmation": { color: "#047857", bg: "#A7F3D0" },
};

const INVOICE_STATUS_COLORS: Record<string, { color: string; bg: string }> = {
  Paid: { color: "#065F46", bg: "#D1FAE5" },
  "Partially Paid": { color: "#92400E", bg: "#FEF3C7" },
  Unpaid: { color: "#991B1B", bg: "#FEE2E2" },
};

function relativeTime(dateStr: string): string {
  const d = new Date(dateStr);
  const now = new Date("2026-02-14T12:00:00");
  const diffMs = now.getTime() - d.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays < 1) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) > 1 ? "s" : ""} ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} month${Math.floor(diffDays / 30) > 1 ? "s" : ""} ago`;
  return `${Math.floor(diffDays / 365)} year${Math.floor(diffDays / 365) > 1 ? "s" : ""} ago`;
}

function getInitials(name: string) {
  return name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
}

// ═══════════════════════════════════════════
// CUSTOMER LIST
// ═══════════════════════════════════════════
type SortBy = "orders" | "revenue" | "lastOrder";

function CustomerList({
  onSelectCustomer,
}: {
  onSelectCustomer: (c: CustomerProfile) => void;
}) {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortBy>("orders");
  const [page, setPage] = useState(1);
  const perPage = 5;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setDebouncedSearch(search), 300);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [search]);

  const filtered = useMemo(() => {
    const q = debouncedSearch.toLowerCase();
    let results = SEED_CUSTOMERS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.includes(q)
    );
    results.sort((a, b) => {
      if (sortBy === "orders") return b.totalOrders - a.totalOrders;
      if (sortBy === "revenue") return b.totalRevenue - a.totalRevenue;
      return new Date(b.lastOrderDate).getTime() - new Date(a.lastOrderDate).getTime();
    });
    return results;
  }, [debouncedSearch, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  useEffect(() => { setPage(1); }, [debouncedSearch, sortBy]);

  const sortLabel: Record<SortBy, string> = { orders: "Orders", revenue: "Revenue", lastOrder: "Last Order" };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>
        Customer List
      </h1>

      {/* Search + Sort */}
      <div className="flex gap-4 mb-6 flex-col sm:flex-row">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: "var(--muted-foreground)" }} />
          <input
            type="text"
            placeholder="Search by name, company, email, phone"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-10 py-2.5 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2"
            style={{
              background: "var(--card)", borderColor: "var(--border)",
              color: "var(--foreground)", fontFamily: "var(--font-sans)",
            }}
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2"
              style={{ color: "var(--muted-foreground)" }}
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortBy)}
          className="px-4 py-2.5 rounded-xl border text-sm"
          style={{
            background: "var(--card)", borderColor: "var(--border)",
            color: "var(--foreground)", fontFamily: "var(--font-sans)",
          }}
        >
          <option value="orders">Sort by Orders</option>
          <option value="revenue">Sort by Revenue</option>
          <option value="lastOrder">Sort by Last Order</option>
        </select>
      </div>

      {/* Empty state */}
      {filtered.length === 0 ? (
        <div
          className="text-center py-16 rounded-xl border"
          style={{ background: "var(--card)", borderColor: "var(--border)" }}
        >
          <Search className="h-12 w-12 mx-auto mb-4" style={{ color: "var(--muted-foreground)", opacity: 0.5 }} />
          <p className="text-lg font-semibold mb-2" style={{ color: "var(--foreground)" }}>
            No customers match your search
          </p>
          <button
            onClick={() => setSearch("")}
            className="px-4 py-2 rounded-lg text-sm font-medium"
            style={{ background: "var(--accent)", color: "var(--accent-foreground)" }}
          >
            Clear search
          </button>
        </div>
      ) : (
        <>
          {/* Table */}
          <div
            className="overflow-x-auto rounded-xl border"
            style={{ borderColor: "var(--border)" }}
          >
            <table className="w-full text-sm" style={{ fontFamily: "var(--font-sans)" }}>
              <thead>
                <tr style={{ background: "var(--glass-bg)", backdropFilter: "blur(8px)" }}>
                  {[
                    { label: "Name", key: null },
                    { label: "Company", key: null },
                    { label: "Email", key: null },
                    { label: "Phone", key: null },
                    { label: sortLabel[sortBy] === "Orders" ? "Orders" : "Orders", key: "orders" as const },
                    { label: "Last Order", key: "lastOrder" as const },
                    { label: "Revenue", key: "revenue" as const },
                    { label: "Actions", key: null },
                  ].map((col, i) => (
                    <th
                      key={i}
                      className={`px-5 py-3 text-left font-semibold text-xs tracking-wider uppercase ${i === 4 ? "text-center" : ""}`}
                      style={{ color: "var(--muted-foreground)", borderBottom: "1px solid var(--border)" }}
                    >
                      <span className="flex items-center gap-1">
                        {col.label}
                        {col.key === sortBy && (
                          <ChevronDown className="h-3 w-3" style={{ color: "var(--accent)" }} />
                        )}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paged.map((c, idx) => (
                  <tr
                    key={c.id}
                    onClick={() => onSelectCustomer(c)}
                    className="cursor-pointer transition-all duration-200"
                    style={{
                      background: idx % 2 === 0 ? "transparent" : "var(--glass-bg)",
                      borderBottom: "1px solid var(--border)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-1px)";
                      e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
                      e.currentTarget.style.background = "var(--surface-table-hover)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                      e.currentTarget.style.background = idx % 2 === 0 ? "transparent" : "var(--glass-bg)";
                    }}
                  >
                    <td className="px-5 py-4 font-semibold" style={{ color: "var(--foreground)" }}>{c.name}</td>
                    <td className="px-5 py-4" style={{ color: "var(--muted-foreground)" }}>{c.company}</td>
                    <td className="px-5 py-4" style={{ color: "var(--accent)" }}>{c.email}</td>
                    <td className="px-5 py-4" style={{ color: "var(--foreground)", fontFamily: "var(--font-mono)", fontSize: "12px" }}>{c.phone}</td>
                    <td className="px-5 py-4 text-center font-bold" style={{ color: "var(--foreground)" }}>{c.totalOrders}</td>
                    <td className="px-5 py-4" style={{ color: "var(--muted-foreground)" }}>{c.lastOrderDate}</td>
                    <td className="px-5 py-4 font-semibold" style={{ color: "var(--foreground)", fontFamily: "var(--font-mono)" }}>
                      ${c.totalRevenue.toLocaleString()}
                    </td>
                    <td className="px-5 py-4">
                      <button
                        onClick={(e) => { e.stopPropagation(); onSelectCustomer(c); }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                        style={{ background: "var(--accent)", color: "var(--accent-foreground)" }}
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View Profile
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4">
            <span className="text-sm" style={{ color: "var(--muted-foreground)" }}>
              Page {page} of {totalPages}
            </span>
            <div className="flex gap-2">
              <button
                disabled={page <= 1}
                onClick={() => { setPage(page - 1); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="px-3 py-1.5 rounded-lg border text-sm disabled:opacity-40 transition-all"
                style={{ borderColor: "var(--border)", color: "var(--foreground)", background: "var(--card)" }}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                disabled={page >= totalPages}
                onClick={() => { setPage(page + 1); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="px-3 py-1.5 rounded-lg border text-sm disabled:opacity-40 transition-all"
                style={{ borderColor: "var(--border)", color: "var(--foreground)", background: "var(--card)" }}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════
// CUSTOMER PROFILE VIEW
// ═══════════════════════════════════════════
type ProfileTab = "overview" | "orders" | "documents" | "invoices" | "notes";

function CustomerProfileView({
  customer: initialCustomer,
  onBack,
  showToast,
}: {
  customer: CustomerProfile;
  onBack: () => void;
  showToast: (msg: string, type?: string) => void;
}) {
  const [customer, setCustomer] = useState(initialCustomer);
  const [tab, setTab] = useState<ProfileTab>("overview");
  const [noteText, setNoteText] = useState("");
  const [orderPage, setOrderPage] = useState(1);
  const [orderSort, setOrderSort] = useState<{ key: string; dir: "asc" | "desc" }>({ key: "date", dir: "desc" });
  const ordersPerPage = 5;

  const initials = getInitials(customer.name);

  const metrics = [
    { label: "Total Orders", value: customer.totalOrders.toString(), icon: Package, accent: "#3B82F6" },
    { label: "Active Orders", value: customer.activeOrders.toString(), icon: Ship, accent: "#14B8A6" },
    { label: "Containers Shipped", value: customer.containersShipped.toString(), icon: Box, accent: "#10B981" },
    { label: "Total Revenue", value: `$${customer.totalRevenue.toLocaleString()}`, icon: DollarSign, accent: "#F59E0B", mono: true },
    { label: "Last Order", value: customer.lastOrderDate, icon: Calendar, accent: "#8B5CF6" },
  ];

  const tabs: { key: ProfileTab; label: string; icon: React.ElementType }[] = [
    { key: "overview", label: "Overview", icon: Eye },
    { key: "orders", label: "Orders", icon: Package },
    { key: "documents", label: "Documents", icon: FileText },
    { key: "invoices", label: "Invoices", icon: Receipt },
    { key: "notes", label: "Notes", icon: MessageSquare },
  ];

  // --- Orders tab: sort + paginate ---
  const sortedOrders = useMemo(() => {
    const arr = [...customer.orders];
    arr.sort((a, b) => {
      let cmp = 0;
      switch (orderSort.key) {
        case "id": cmp = a.id.localeCompare(b.id); break;
        case "route": cmp = a.route.localeCompare(b.route); break;
        case "status": cmp = a.status.localeCompare(b.status); break;
        case "containers": cmp = a.containers.localeCompare(b.containers); break;
        case "rate": cmp = a.rate - b.rate; break;
        case "date": default: cmp = a.date.localeCompare(b.date); break;
      }
      return orderSort.dir === "asc" ? cmp : -cmp;
    });
    return arr;
  }, [customer.orders, orderSort]);

  const orderTotalPages = Math.max(1, Math.ceil(sortedOrders.length / ordersPerPage));
  const pagedOrders = sortedOrders.slice((orderPage - 1) * ordersPerPage, orderPage * ordersPerPage);

  const toggleOrderSort = (key: string) => {
    setOrderSort((prev) =>
      prev.key === key ? { key, dir: prev.dir === "asc" ? "desc" : "asc" } : { key, dir: "desc" }
    );
    setOrderPage(1);
  };

  // --- Overview: calculate quick stats ---
  const mostCommonRoute = useMemo(() => {
    const routeCount: Record<string, number> = {};
    customer.orders.forEach((o) => { routeCount[o.route] = (routeCount[o.route] || 0) + 1; });
    let maxRoute = "N/A"; let maxCount = 0;
    Object.entries(routeCount).forEach(([route, count]) => {
      if (count > maxCount) { maxRoute = route; maxCount = count; }
    });
    return maxRoute;
  }, [customer.orders]);

  const avgOrderValue = useMemo(() => {
    if (!customer.orders.length) return 0;
    const total = customer.orders.reduce((s, o) => {
      const count = parseInt(o.containers.split("×")[0]) || 1;
      return s + o.rate * count;
    }, 0);
    return Math.round(total / customer.orders.length);
  }, [customer.orders]);

  // --- Outstanding amount ---
  const outstandingAmount = useMemo(() => {
    return customer.invoices
      .filter((inv) => inv.status !== "Paid")
      .reduce((s, inv) => s + inv.amount, 0);
  }, [customer.invoices]);

  // --- Notes ---
  const handleAddNote = () => {
    if (!noteText.trim()) return;
    const newNote: CustomerNote = {
      id: Date.now(),
      text: noteText.trim(),
      author: "Priya Sharma",
      date: "2026-02-14T12:00:00",
    };
    setCustomer((prev) => ({ ...prev, notes: [newNote, ...prev.notes] }));
    setNoteText("");
    showToast("Note added successfully", "success");
  };

  return (
    <div>
      {/* Back link */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 mb-6 text-sm font-medium transition-colors"
        style={{ color: "var(--accent)" }}
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Customer List
      </button>

      {/* Hero Card */}
      <div
        className="rounded-2xl p-6 mb-6 border"
        style={{
          background: "var(--card)",
          borderColor: "var(--card-border)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="flex items-center gap-6">
          {/* Avatar */}
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold shrink-0"
            style={{
              background: "linear-gradient(135deg, #14B8A6, #06B6D4)",
              color: "#FFF",
              fontFamily: "var(--font-heading)",
            }}
          >
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <h1
              className="text-2xl font-bold truncate"
              style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
            >
              {customer.name}
            </h1>
            <p className="text-base" style={{ color: "var(--muted-foreground)" }}>{customer.company}</p>
            <p className="text-xs mt-1" style={{ color: "var(--muted-foreground)" }}>
              Customer since {new Date(customer.joinDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </p>
          </div>
          <span
            className="px-3 py-1 rounded-full text-xs font-semibold shrink-0"
            style={{
              background: customer.status === "Active" ? "#D1FAE5" : "#F3F4F6",
              color: customer.status === "Active" ? "#065F46" : "#6B7280",
            }}
          >
            {customer.status}
          </span>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <div
              key={m.label}
              className="rounded-xl p-4 border"
              style={{
                background: "var(--card)",
                borderColor: "var(--card-border)",
                backdropFilter: "blur(12px)",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: `${m.accent}20` }}
                >
                  <Icon className="h-4 w-4" style={{ color: m.accent }} />
                </div>
              </div>
              <p
                className="text-lg font-bold"
                style={{
                  color: "var(--foreground)",
                  fontFamily: m.mono ? "var(--font-mono)" : "var(--font-heading)",
                }}
              >
                {m.value}
              </p>
              <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>{m.label}</p>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div
        className="flex gap-1 p-1 rounded-xl mb-6 border"
        style={{ background: "var(--card)", borderColor: "var(--card-border)" }}
      >
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all"
              style={{
                background: active ? "var(--accent)" : "transparent",
                color: active ? "var(--accent-foreground)" : "var(--muted-foreground)",
              }}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* ─── TAB: Overview ─── */}
      {tab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Contact info */}
          <div
            className="rounded-xl p-5 border"
            style={{ background: "var(--card)", borderColor: "var(--card-border)" }}
          >
            <h3 className="font-semibold mb-4" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>
              Contact Information
            </h3>
            <div className="space-y-3">
              {[
                { icon: Mail, label: "Email", value: customer.email },
                { icon: Phone, label: "Phone", value: customer.phone },
                { icon: MapPin, label: "Address", value: customer.address },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <item.icon className="h-4 w-4 mt-0.5 shrink-0" style={{ color: "var(--accent)" }} />
                  <div>
                    <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>{item.label}</p>
                    <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div
            className="rounded-xl p-5 border"
            style={{ background: "var(--card)", borderColor: "var(--card-border)" }}
          >
            <h3 className="font-semibold mb-4" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>
              Quick Stats
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm" style={{ color: "var(--muted-foreground)" }}>Most Common Route</span>
                <span className="text-sm font-medium" style={{ color: "var(--foreground)" }}>{mostCommonRoute}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm" style={{ color: "var(--muted-foreground)" }}>Average Order Value</span>
                <span className="text-sm font-bold" style={{ color: "var(--foreground)", fontFamily: "var(--font-mono)" }}>
                  ${avgOrderValue.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Recent Orders mini-table */}
          <div
            className="rounded-xl p-5 border lg:col-span-2"
            style={{ background: "var(--card)", borderColor: "var(--card-border)" }}
          >
            <h3 className="font-semibold mb-4" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>
              Recent Orders
            </h3>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  <th className="pb-2 text-left text-xs font-semibold uppercase" style={{ color: "var(--muted-foreground)" }}>Order ID</th>
                  <th className="pb-2 text-left text-xs font-semibold uppercase" style={{ color: "var(--muted-foreground)" }}>Route</th>
                  <th className="pb-2 text-left text-xs font-semibold uppercase" style={{ color: "var(--muted-foreground)" }}>Status</th>
                  <th className="pb-2 text-left text-xs font-semibold uppercase" style={{ color: "var(--muted-foreground)" }}>Date</th>
                </tr>
              </thead>
              <tbody>
                {customer.orders.slice(0, 3).map((o) => {
                  const sc = ORDER_STATUS_COLORS[o.status] || { color: "#333", bg: "#eee" };
                  return (
                    <tr key={o.id} style={{ borderBottom: "1px solid var(--border)" }}>
                      <td className="py-3" style={{ fontFamily: "var(--font-mono)", color: "var(--accent)", fontSize: "12px" }}>{o.id}</td>
                      <td className="py-3" style={{ color: "var(--foreground)" }}>{o.route}</td>
                      <td className="py-3">
                        <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: sc.bg, color: sc.color }}>{o.status}</span>
                      </td>
                      <td className="py-3" style={{ color: "var(--muted-foreground)" }}>{o.date}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ─── TAB: Orders ─── */}
      {tab === "orders" && (
        <div className="rounded-xl border overflow-hidden" style={{ borderColor: "var(--border)" }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "var(--glass-bg)", backdropFilter: "blur(8px)" }}>
                {[
                  { label: "Order ID", key: "id" },
                  { label: "Route", key: "route" },
                  { label: "Status", key: "status" },
                  { label: "Containers", key: "containers" },
                  { label: "Rate", key: "rate" },
                  { label: "Date", key: "date" },
                ].map((col) => (
                  <th
                    key={col.key}
                    onClick={() => toggleOrderSort(col.key)}
                    className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider cursor-pointer select-none"
                    style={{ color: "var(--muted-foreground)", borderBottom: "1px solid var(--border)" }}
                  >
                    <span className="flex items-center gap-1">
                      {col.label}
                      {orderSort.key === col.key && (
                        orderSort.dir === "asc" ? <ChevronUp className="h-3 w-3" style={{ color: "var(--accent)" }} /> : <ChevronDown className="h-3 w-3" style={{ color: "var(--accent)" }} />
                      )}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pagedOrders.map((o, idx) => {
                const sc = ORDER_STATUS_COLORS[o.status] || { color: "#333", bg: "#eee" };
                return (
                  <tr
                    key={o.id}
                    style={{
                      borderBottom: "1px solid var(--border)",
                      background: idx % 2 === 0 ? "transparent" : "var(--glass-bg)",
                    }}
                  >
                    <td className="px-5 py-3" style={{ fontFamily: "var(--font-mono)", color: "var(--accent)", fontSize: "12px" }}>{o.id}</td>
                    <td className="px-5 py-3" style={{ color: "var(--foreground)" }}>{o.route}</td>
                    <td className="px-5 py-3">
                      <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: sc.bg, color: sc.color }}>{o.status}</span>
                    </td>
                    <td className="px-5 py-3" style={{ color: "var(--foreground)" }}>{o.containers}</td>
                    <td className="px-5 py-3" style={{ fontFamily: "var(--font-mono)", color: "var(--foreground)" }}>${o.rate.toLocaleString()}</td>
                    <td className="px-5 py-3" style={{ color: "var(--muted-foreground)" }}>{o.date}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {sortedOrders.length > ordersPerPage && (
            <div className="flex items-center justify-between px-5 py-3 border-t" style={{ borderColor: "var(--border)" }}>
              <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                Page {orderPage} of {orderTotalPages}
              </span>
              <div className="flex gap-2">
                <button disabled={orderPage <= 1} onClick={() => setOrderPage(orderPage - 1)} className="px-2 py-1 rounded border text-xs disabled:opacity-40" style={{ borderColor: "var(--border)", color: "var(--foreground)" }}>
                  <ChevronLeft className="h-3 w-3" />
                </button>
                <button disabled={orderPage >= orderTotalPages} onClick={() => setOrderPage(orderPage + 1)} className="px-2 py-1 rounded border text-xs disabled:opacity-40" style={{ borderColor: "var(--border)", color: "var(--foreground)" }}>
                  <ChevronRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ─── TAB: Documents ─── */}
      {tab === "documents" && (
        <div className="rounded-xl border overflow-hidden" style={{ borderColor: "var(--border)" }}>
          {customer.documents.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="h-10 w-10 mx-auto mb-3" style={{ color: "var(--muted-foreground)", opacity: 0.4 }} />
              <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>No documents uploaded yet</p>
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--glass-bg)" }}>
                  {["File Name", "Type", "Order ID", "Status", "Date"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold uppercase" style={{ color: "var(--muted-foreground)", borderBottom: "1px solid var(--border)" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {customer.documents.map((doc, i) => {
                  const dc = DOC_TYPE_COLORS[doc.type] || { color: "#333", bg: "#eee" };
                  return (
                    <tr key={i} style={{ borderBottom: "1px solid var(--border)", background: i % 2 === 0 ? "transparent" : "var(--glass-bg)" }}>
                      <td className="px-5 py-3 font-medium" style={{ color: "var(--foreground)" }}>{doc.name}</td>
                      <td className="px-5 py-3">
                        <span className="px-2 py-0.5 rounded text-xs font-medium" style={{ background: dc.bg, color: dc.color }}>{doc.type}</span>
                      </td>
                      <td className="px-5 py-3" style={{ fontFamily: "var(--font-mono)", color: "var(--accent)", fontSize: "12px" }}>{doc.orderId}</td>
                      <td className="px-5 py-3">
                        {doc.status === "Verified" ? (
                          <span className="flex items-center gap-1 text-xs font-semibold" style={{ color: "#065F46" }}>
                            <CheckCircle className="h-3.5 w-3.5" /> Verified
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-xs font-semibold" style={{ color: "#92400E" }}>
                            <Clock className="h-3.5 w-3.5" /> Pending
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3" style={{ color: "var(--muted-foreground)" }}>{doc.date}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* ─── TAB: Invoices ─── */}
      {tab === "invoices" && (
        <div>
          {customer.invoices.length === 0 ? (
            <div
              className="rounded-xl border text-center py-12"
              style={{ borderColor: "var(--border)" }}
            >
              <Receipt className="h-10 w-10 mx-auto mb-3" style={{ color: "var(--muted-foreground)", opacity: 0.4 }} />
              <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>No invoices yet</p>
            </div>
          ) : (
            <>
              {outstandingAmount > 0 && (
                <div
                  className="rounded-xl p-4 mb-4 border flex items-center gap-3"
                  style={{ background: "var(--warning-bg)", borderColor: "var(--warning)" }}
                >
                  <AlertCircle className="h-5 w-5 shrink-0" style={{ color: "var(--warning)" }} />
                  <span className="text-sm font-semibold" style={{ color: "var(--warning-foreground)" }}>
                    Total Outstanding: <span style={{ fontFamily: "var(--font-mono)" }}>${outstandingAmount.toLocaleString()}</span>
                  </span>
                </div>
              )}
              <div className="rounded-xl border overflow-hidden" style={{ borderColor: "var(--border)" }}>
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ background: "var(--glass-bg)" }}>
                      {["Invoice ID", "Order ID", "Amount", "Status", "Due Date", "Paid Date"].map((h) => (
                        <th key={h} className="px-5 py-3 text-left text-xs font-semibold uppercase" style={{ color: "var(--muted-foreground)", borderBottom: "1px solid var(--border)" }}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {customer.invoices.map((inv, i) => {
                      const ic = INVOICE_STATUS_COLORS[inv.status] || { color: "#333", bg: "#eee" };
                      const isOverdue = inv.status === "Unpaid" && inv.dueDate < "2026-02-14";
                      return (
                        <tr key={inv.id} style={{ borderBottom: "1px solid var(--border)", background: i % 2 === 0 ? "transparent" : "var(--glass-bg)" }}>
                          <td className="px-5 py-3" style={{ fontFamily: "var(--font-mono)", color: "var(--foreground)", fontSize: "12px" }}>{inv.id}</td>
                          <td className="px-5 py-3" style={{ fontFamily: "var(--font-mono)", color: "var(--accent)", fontSize: "12px" }}>{inv.orderId}</td>
                          <td className="px-5 py-3 font-bold" style={{ fontFamily: "var(--font-mono)", color: "var(--foreground)" }}>${inv.amount.toLocaleString()}</td>
                          <td className="px-5 py-3">
                            <span className="flex items-center gap-1.5">
                              <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: ic.bg, color: ic.color }}>{inv.status}</span>
                              {isOverdue && (
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold animate-pulse" style={{ background: "#FEE2E2", color: "#991B1B" }}>
                                  OVERDUE
                                </span>
                              )}
                            </span>
                          </td>
                          <td className="px-5 py-3" style={{ color: "var(--muted-foreground)" }}>{inv.dueDate}</td>
                          <td className="px-5 py-3" style={{ color: inv.paidDate ? "var(--foreground)" : "var(--muted-foreground)" }}>
                            {inv.paidDate || "—"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      )}

      {/* ─── TAB: Notes ─── */}
      {tab === "notes" && (
        <div>
          {/* Add Note Form */}
          <div
            className="rounded-xl p-5 border mb-6"
            style={{ background: "var(--card)", borderColor: "var(--card-border)" }}
          >
            <h3 className="font-semibold mb-3" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>
              Add Note
            </h3>
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Add an internal note about this customer..."
              rows={3}
              className="w-full p-3 rounded-lg border text-sm resize-none focus:outline-none focus:ring-2"
              style={{
                background: "var(--input)", borderColor: "var(--input-border)",
                color: "var(--foreground)", fontFamily: "var(--font-sans)",
              }}
            />
            <div className="mt-3 flex justify-end">
              <button
                onClick={handleAddNote}
                disabled={!noteText.trim()}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all disabled:opacity-40"
                style={{ background: "var(--accent)", color: "var(--accent-foreground)" }}
              >
                <Plus className="h-4 w-4" />
                Save Note
              </button>
            </div>
          </div>

          {/* Notes List */}
          {customer.notes.length === 0 ? (
            <div
              className="rounded-xl border text-center py-12"
              style={{ borderColor: "var(--border)" }}
            >
              <MessageSquare className="h-10 w-10 mx-auto mb-3" style={{ color: "var(--muted-foreground)", opacity: 0.4 }} />
              <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>No notes yet. Add the first note above.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {customer.notes.map((note) => (
                <div
                  key={note.id}
                  className="rounded-xl p-4 border"
                  style={{ background: "var(--card)", borderColor: "var(--card-border)" }}
                >
                  <p className="text-sm leading-relaxed mb-3" style={{ color: "var(--foreground)" }}>
                    {note.text}
                  </p>
                  <div className="flex items-center gap-2 text-xs" style={{ color: "var(--muted-foreground)" }}>
                    <span className="font-medium">{note.author}</span>
                    <span>{'·'}</span>
                    <span>{relativeTime(note.date)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════
// MAIN EXPORTED COMPONENT
// ═══════════════════════════════════════════
interface AdminCustomerManagementProps {
  showToast: (msg: string, type?: string) => void;
}

export function AdminCustomerManagement({ showToast }: AdminCustomerManagementProps) {
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerProfile | null>(null);

  if (selectedCustomer) {
    return (
      <CustomerProfileView
        customer={selectedCustomer}
        onBack={() => setSelectedCustomer(null)}
        showToast={showToast}
      />
    );
  }

  return <CustomerList onSelectCustomer={setSelectedCustomer} />;
}
