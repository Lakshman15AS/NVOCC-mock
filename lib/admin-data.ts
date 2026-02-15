// Admin Dashboard Seed Data — Voltuswave NVOCC Platform

export type AdminOrderStatus = "Booked" | "In Transit" | "Arrived" | "Delivered" | "Cancelled";

export interface AdminOrder {
  id: string;
  customer: string;
  company: string;
  origin: string;
  originCode: string;
  destination: string;
  destCode: string;
  status: AdminOrderStatus;
  containerType: string;
  containerCount: number;
  agreedRate: number;
  createdAt: string;
  loadingDate: string;
  eta: string;
  bl: string;
  lastTrackingUpdate: string;
  docsSubmitted: number;
  docsPending: number;
}

export interface RFQ {
  id: string;
  customerName: string;
  isGuest: boolean;
  email: string;
  company: string;
  origin: string;
  originCode: string;
  destination: string;
  destCode: string;
  containerType: string;
  containerCount: number;
  commodity: string;
  weight: string;
  hazmat: boolean;
  notes: string;
  submittedAt: string;        // ISO string
  submittedRelative: string;  // "2h ago" etc.
  phone: string;
}

export interface AdminCustomer {
  id: string;
  name: string;
  company: string;
  email: string;
  orderCount: number;
  totalRevenue: number;
  joinedAt: string;
  lastOrder: string;
}

// ===== 25 ORDERS =====
export const adminOrders: AdminOrder[] = [
  // 5 created today (Feb 14, 2026)
  { id: "ORD-20260225", customer: "John Doe", company: "Mehta Trading Co.", origin: "Chennai", originCode: "INMAA", destination: "Singapore", destCode: "SGSIN", status: "Booked", containerType: "20GP", containerCount: 2, agreedRate: 1450, createdAt: "2026-02-14", loadingDate: "Feb 20, 2026", eta: "Mar 15, 2026", bl: "BL-2026-00225", lastTrackingUpdate: "2026-02-14", docsSubmitted: 2, docsPending: 0 },
  { id: "ORD-20260224", customer: "Ananya Iyer", company: "Iyer Exports", origin: "Nhava Sheva", originCode: "INNSA", destination: "Jebel Ali", destCode: "AEJEA", status: "Booked", containerType: "40GP", containerCount: 3, agreedRate: 2200, createdAt: "2026-02-14", loadingDate: "Feb 22, 2026", eta: "Mar 8, 2026", bl: "BL-2026-00224", lastTrackingUpdate: "2026-02-14", docsSubmitted: 1, docsPending: 1 },
  { id: "ORD-20260223", customer: "Vikram Singh", company: "Singh Commodities", origin: "Mundra", originCode: "INMUN", destination: "Rotterdam", destCode: "NLRTM", status: "Booked", containerType: "40HC", containerCount: 1, agreedRate: 3100, createdAt: "2026-02-14", loadingDate: "Feb 25, 2026", eta: "Mar 28, 2026", bl: "BL-2026-00223", lastTrackingUpdate: "2026-02-14", docsSubmitted: 0, docsPending: 2 },
  { id: "ORD-20260222", customer: "Priya Nair", company: "Nair Spices", origin: "Kochi", originCode: "INCOK", destination: "Hamburg", destCode: "DEHAM", status: "Booked", containerType: "20RF", containerCount: 4, agreedRate: 2800, createdAt: "2026-02-14", loadingDate: "Feb 24, 2026", eta: "Mar 30, 2026", bl: "BL-2026-00222", lastTrackingUpdate: "2026-02-14", docsSubmitted: 3, docsPending: 0 },
  { id: "ORD-20260221", customer: "Sanjay Patel", company: "Patel Textiles", origin: "Nhava Sheva", originCode: "INNSA", destination: "Felixstowe", destCode: "GBFXT", status: "Booked", containerType: "40GP", containerCount: 2, agreedRate: 2950, createdAt: "2026-02-14", loadingDate: "Feb 21, 2026", eta: "Mar 25, 2026", bl: "BL-2026-00221", lastTrackingUpdate: "2026-02-14", docsSubmitted: 1, docsPending: 1 },
  // In Transit (5)
  { id: "ORD-20260218", customer: "John Doe", company: "Mehta Trading Co.", origin: "Mumbai", originCode: "INBOM", destination: "Jebel Ali", destCode: "AEJEA", status: "In Transit", containerType: "40GP", containerCount: 5, agreedRate: 2100, createdAt: "2026-02-05", loadingDate: "Feb 8, 2026", eta: "Feb 22, 2026", bl: "BL-2026-00218", lastTrackingUpdate: "2026-02-12", docsSubmitted: 4, docsPending: 0 },
  { id: "ORD-20260215", customer: "Deepak Kumar", company: "Kumar Industries", origin: "Nhava Sheva", originCode: "INNSA", destination: "Colombo", destCode: "LKCMB", status: "In Transit", containerType: "20GP", containerCount: 3, agreedRate: 950, createdAt: "2026-02-03", loadingDate: "Feb 6, 2026", eta: "Feb 18, 2026", bl: "BL-2026-00215", lastTrackingUpdate: "2026-02-08", docsSubmitted: 3, docsPending: 1 },
  { id: "ORD-20260210", customer: "Meera Rao", company: "Rao Agri Exports", origin: "Vizag", originCode: "INVTZ", destination: "Durban", destCode: "ZADUR", status: "In Transit", containerType: "40HC", containerCount: 2, agreedRate: 2650, createdAt: "2026-02-01", loadingDate: "Feb 4, 2026", eta: "Mar 1, 2026", bl: "BL-2026-00210", lastTrackingUpdate: "2026-02-09", docsSubmitted: 2, docsPending: 2 },
  { id: "ORD-20260207", customer: "Arjun Nambiar", company: "Nambiar Foods", origin: "Kochi", originCode: "INCOK", destination: "Dar es Salaam", destCode: "TZDAR", status: "In Transit", containerType: "20RF", containerCount: 6, agreedRate: 1850, createdAt: "2026-01-28", loadingDate: "Feb 1, 2026", eta: "Feb 25, 2026", bl: "BL-2026-00207", lastTrackingUpdate: "2026-02-14", docsSubmitted: 5, docsPending: 0 },
  { id: "ORD-20260203", customer: "Suresh Reddy", company: "Reddy Minerals", origin: "Chennai", originCode: "INMAA", destination: "Shanghai", destCode: "CNSHA", status: "In Transit", containerType: "40GP", containerCount: 4, agreedRate: 1750, createdAt: "2026-01-25", loadingDate: "Jan 30, 2026", eta: "Feb 20, 2026", bl: "BL-2026-00203", lastTrackingUpdate: "2026-02-14", docsSubmitted: 4, docsPending: 0 },
  // Arrived (3) — 2 of these approaching ETA with no arrival update = "problem" orders
  { id: "ORD-20260198", customer: "Kavitha Menon", company: "Menon Enterprises", origin: "Mundra", originCode: "INMUN", destination: "Singapore", destCode: "SGSIN", status: "Arrived", containerType: "40GP", containerCount: 2, agreedRate: 1600, createdAt: "2026-01-20", loadingDate: "Jan 24, 2026", eta: "Feb 10, 2026", bl: "BL-2026-00198", lastTrackingUpdate: "2026-02-10", docsSubmitted: 4, docsPending: 0 },
  { id: "ORD-20260195", customer: "Sanjay Patel", company: "Patel Textiles", origin: "Nhava Sheva", originCode: "INNSA", destination: "Felixstowe", destCode: "GBFXT", status: "In Transit", containerType: "40HC", containerCount: 3, agreedRate: 3200, createdAt: "2026-01-15", loadingDate: "Jan 18, 2026", eta: "Feb 16, 2026", bl: "BL-2026-00195", lastTrackingUpdate: "2026-02-07", docsSubmitted: 3, docsPending: 1 },
  { id: "ORD-20260190", customer: "Ananya Iyer", company: "Iyer Exports", origin: "Chennai", originCode: "INMAA", destination: "Hamburg", destCode: "DEHAM", status: "In Transit", containerType: "20GP", containerCount: 2, agreedRate: 2800, createdAt: "2026-01-10", loadingDate: "Jan 14, 2026", eta: "Feb 15, 2026", bl: "BL-2026-00190", lastTrackingUpdate: "2026-02-06", docsSubmitted: 2, docsPending: 2 },
  // Delivered (8)
  { id: "ORD-20260185", customer: "John Doe", company: "Mehta Trading Co.", origin: "Nhava Sheva", originCode: "INNSA", destination: "Jebel Ali", destCode: "AEJEA", status: "Delivered", containerType: "40GP", containerCount: 3, agreedRate: 2150, createdAt: "2026-01-05", loadingDate: "Jan 8, 2026", eta: "Jan 22, 2026", bl: "BL-2026-00185", lastTrackingUpdate: "2026-01-22", docsSubmitted: 5, docsPending: 0 },
  { id: "ORD-20260180", customer: "Vikram Singh", company: "Singh Commodities", origin: "Mundra", originCode: "INMUN", destination: "Rotterdam", destCode: "NLRTM", status: "Delivered", containerType: "40HC", containerCount: 2, agreedRate: 3050, createdAt: "2025-12-28", loadingDate: "Jan 2, 2026", eta: "Feb 5, 2026", bl: "BL-2026-00180", lastTrackingUpdate: "2026-02-05", docsSubmitted: 4, docsPending: 0 },
  { id: "ORD-20260175", customer: "Deepak Kumar", company: "Kumar Industries", origin: "Mumbai", originCode: "INBOM", destination: "Colombo", destCode: "LKCMB", status: "Delivered", containerType: "20GP", containerCount: 5, agreedRate: 900, createdAt: "2025-12-20", loadingDate: "Dec 25, 2025", eta: "Jan 8, 2026", bl: "BL-2025-00175", lastTrackingUpdate: "2026-01-08", docsSubmitted: 5, docsPending: 0 },
  { id: "ORD-20260170", customer: "Meera Rao", company: "Rao Agri Exports", origin: "Vizag", originCode: "INVTZ", destination: "Durban", destCode: "ZADUR", status: "Delivered", containerType: "40GP", containerCount: 1, agreedRate: 2700, createdAt: "2025-12-15", loadingDate: "Dec 19, 2025", eta: "Jan 15, 2026", bl: "BL-2025-00170", lastTrackingUpdate: "2026-01-15", docsSubmitted: 4, docsPending: 0 },
  { id: "ORD-20260165", customer: "Priya Nair", company: "Nair Spices", origin: "Kochi", originCode: "INCOK", destination: "Hamburg", destCode: "DEHAM", status: "Delivered", containerType: "20RF", containerCount: 3, agreedRate: 2900, createdAt: "2025-12-10", loadingDate: "Dec 14, 2025", eta: "Jan 18, 2026", bl: "BL-2025-00165", lastTrackingUpdate: "2026-01-18", docsSubmitted: 5, docsPending: 0 },
  { id: "ORD-20260160", customer: "Arjun Nambiar", company: "Nambiar Foods", origin: "Chennai", originCode: "INMAA", destination: "Singapore", destCode: "SGSIN", status: "Delivered", containerType: "40HC", containerCount: 2, agreedRate: 1500, createdAt: "2025-12-05", loadingDate: "Dec 8, 2025", eta: "Dec 25, 2025", bl: "BL-2025-00160", lastTrackingUpdate: "2025-12-25", docsSubmitted: 4, docsPending: 0 },
  { id: "ORD-20260155", customer: "Kavitha Menon", company: "Menon Enterprises", origin: "Nhava Sheva", originCode: "INNSA", destination: "Felixstowe", destCode: "GBFXT", status: "Delivered", containerType: "40GP", containerCount: 4, agreedRate: 3100, createdAt: "2025-11-28", loadingDate: "Dec 2, 2025", eta: "Jan 5, 2026", bl: "BL-2025-00155", lastTrackingUpdate: "2026-01-05", docsSubmitted: 5, docsPending: 0 },
  { id: "ORD-20260150", customer: "Suresh Reddy", company: "Reddy Minerals", origin: "Mundra", originCode: "INMUN", destination: "Shanghai", destCode: "CNSHA", status: "Delivered", containerType: "20GP", containerCount: 2, agreedRate: 1800, createdAt: "2025-11-20", loadingDate: "Nov 25, 2025", eta: "Dec 20, 2025", bl: "BL-2025-00150", lastTrackingUpdate: "2025-12-20", docsSubmitted: 4, docsPending: 0 },
  // Cancelled (2)
  { id: "ORD-20260145", customer: "Sanjay Patel", company: "Patel Textiles", origin: "Nhava Sheva", originCode: "INNSA", destination: "Rotterdam", destCode: "NLRTM", status: "Cancelled", containerType: "40GP", containerCount: 2, agreedRate: 3000, createdAt: "2026-02-02", loadingDate: "Feb 10, 2026", eta: "Mar 15, 2026", bl: "—", lastTrackingUpdate: "—", docsSubmitted: 0, docsPending: 0 },
  { id: "ORD-20260140", customer: "Deepak Kumar", company: "Kumar Industries", origin: "Mumbai", originCode: "INBOM", destination: "Colombo", destCode: "LKCMB", status: "Cancelled", containerType: "20GP", containerCount: 1, agreedRate: 950, createdAt: "2026-01-30", loadingDate: "Feb 5, 2026", eta: "Feb 17, 2026", bl: "—", lastTrackingUpdate: "—", docsSubmitted: 0, docsPending: 0 },
];

// ===== 7 PENDING RFQs =====
export const pendingRFQs: RFQ[] = [
  { id: "RFQ-2026-0147", customerName: "Amir Khan", isGuest: true, email: "amir.khan@gmail.com", company: "—", origin: "Nhava Sheva", originCode: "INNSA", destination: "Jebel Ali", destCode: "AEJEA", containerType: "40GP", containerCount: 3, commodity: "Cotton Textiles", weight: "18,000 kg", hazmat: false, notes: "Need earliest sailing date possible", submittedAt: "2026-02-14T06:30:00Z", submittedRelative: "8h ago", phone: "+91 98765 43210" },
  { id: "RFQ-2026-0146", customerName: "Sarah Chen", isGuest: true, email: "sarah@chenimports.com", company: "Chen Imports Ltd", origin: "Chennai", originCode: "INMAA", destination: "Shanghai", destCode: "CNSHA", containerType: "20GP", containerCount: 5, commodity: "Granite Blocks", weight: "85,000 kg", hazmat: false, notes: "Heavy cargo — need weight-certified containers", submittedAt: "2026-02-14T07:15:00Z", submittedRelative: "7h ago", phone: "+86 138 0013 8000" },
  { id: "RFQ-2026-0145", customerName: "John Doe", isGuest: false, email: "sasi@voltuswave.com", company: "Mehta Trading Co.", origin: "Mundra", originCode: "INMUN", destination: "Rotterdam", destCode: "NLRTM", containerType: "40HC", containerCount: 2, commodity: "Auto Parts", weight: "12,000 kg", hazmat: false, notes: "Returning customer — please provide loyalty pricing", submittedAt: "2026-02-14T08:00:00Z", submittedRelative: "6h ago", phone: "+91 99887 76655" },
  { id: "RFQ-2026-0144", customerName: "Maria Santos", isGuest: true, email: "maria@santos-trade.pt", company: "Santos Trade", origin: "Nhava Sheva", originCode: "INNSA", destination: "Hamburg", destCode: "DEHAM", containerType: "20RF", containerCount: 2, commodity: "Frozen Shrimp", weight: "8,000 kg", hazmat: false, notes: "Reefer required: -18°C. Urgent shipment.", submittedAt: "2026-02-14T09:45:00Z", submittedRelative: "5h ago", phone: "+351 912 345 678" },
  { id: "RFQ-2026-0143", customerName: "Vikram Singh", isGuest: false, email: "vikram@singhcommodities.in", company: "Singh Commodities", origin: "Kandla", originCode: "INKDL", destination: "Dar es Salaam", destCode: "TZDAR", containerType: "40GP", containerCount: 4, commodity: "Rice (Basmati)", weight: "68,000 kg", hazmat: false, notes: "Bulk order — requesting volume discount", submittedAt: "2026-02-14T10:30:00Z", submittedRelative: "4h ago", phone: "+91 98765 12345" },
  { id: "RFQ-2026-0142", customerName: "John Williams", isGuest: true, email: "jwilliams@ukfreight.co.uk", company: "UK Freight Solutions", origin: "Mumbai", originCode: "INBOM", destination: "Felixstowe", destCode: "GBFXT", containerType: "40HC", containerCount: 1, commodity: "Chemicals (non-hazardous)", weight: "15,000 kg", hazmat: false, notes: "MSDS available. Need fumigation certificate.", submittedAt: "2026-02-14T11:00:00Z", submittedRelative: "3h ago", phone: "+44 7911 123456" },
  { id: "RFQ-2026-0141", customerName: "Priya Nair", isGuest: false, email: "priya@nairspices.com", company: "Nair Spices", origin: "Kochi", originCode: "INCOK", destination: "Singapore", destCode: "SGSIN", containerType: "20GP", containerCount: 6, commodity: "Spices (Cardamom, Pepper)", weight: "24,000 kg", hazmat: false, notes: "Need phytosanitary certificate support", submittedAt: "2026-02-14T12:30:00Z", submittedRelative: "2h ago", phone: "+91 94460 78901" },
];

// ===== 12 CUSTOMERS =====
export const adminCustomers: AdminCustomer[] = [
  { id: "CUST-001", name: "John Doe", company: "Mehta Trading Co.", email: "sasi@voltuswave.com", orderCount: 8, totalRevenue: 42500, joinedAt: "2024-03-15", lastOrder: "2026-02-14" },
  { id: "CUST-002", name: "Ananya Iyer", company: "Iyer Exports", email: "ananya@iyerexports.in", orderCount: 5, totalRevenue: 28600, joinedAt: "2024-06-20", lastOrder: "2026-02-14" },
  { id: "CUST-003", name: "Vikram Singh", company: "Singh Commodities", email: "vikram@singhcommodities.in", orderCount: 6, totalRevenue: 35200, joinedAt: "2024-05-10", lastOrder: "2026-02-14" },
  { id: "CUST-004", name: "Priya Nair", company: "Nair Spices", email: "priya@nairspices.com", orderCount: 4, totalRevenue: 22100, joinedAt: "2024-08-01", lastOrder: "2026-02-14" },
  { id: "CUST-005", name: "Sanjay Patel", company: "Patel Textiles", email: "sanjay@pateltextiles.in", orderCount: 7, totalRevenue: 38900, joinedAt: "2024-02-28", lastOrder: "2026-02-14" },
  { id: "CUST-006", name: "Deepak Kumar", company: "Kumar Industries", email: "deepak@kumarindustries.com", orderCount: 5, totalRevenue: 18500, joinedAt: "2024-09-12", lastOrder: "2026-02-03" },
  { id: "CUST-007", name: "Meera Rao", company: "Rao Agri Exports", email: "meera@raoagri.in", orderCount: 3, totalRevenue: 19050, joinedAt: "2025-01-05", lastOrder: "2026-02-01" },
  { id: "CUST-008", name: "Arjun Nambiar", company: "Nambiar Foods", email: "arjun@nambiarfoods.com", orderCount: 4, totalRevenue: 21200, joinedAt: "2024-11-15", lastOrder: "2026-01-28" },
  { id: "CUST-009", name: "Suresh Reddy", company: "Reddy Minerals", email: "suresh@reddyminerals.in", orderCount: 3, totalRevenue: 14600, joinedAt: "2025-02-20", lastOrder: "2026-01-25" },
  { id: "CUST-010", name: "Kavitha Menon", company: "Menon Enterprises", email: "kavitha@menonent.com", orderCount: 3, totalRevenue: 16700, joinedAt: "2025-03-18", lastOrder: "2026-01-20" },
  { id: "CUST-011", name: "Ravi Shankar", company: "Shankar Exports", email: "ravi@shankarexp.in", orderCount: 2, totalRevenue: 9800, joinedAt: "2025-06-10", lastOrder: "2025-12-15" },
  { id: "CUST-012", name: "Lakshmi Devi", company: "Devi Handicrafts", email: "lakshmi@devicraft.com", orderCount: 1, totalRevenue: 4500, joinedAt: "2025-09-01", lastOrder: "2025-11-20" },
];

// ===== COMPUTED KPIs =====
const nonCancelled = adminOrders.filter(o => o.status !== "Cancelled");
const febOrders = nonCancelled.filter(o => o.createdAt.startsWith("2026-02"));
const todayOrders = nonCancelled.filter(o => o.createdAt === "2026-02-14");

export const kpis = {
  totalOrders: nonCancelled.length,
  activeShipments: nonCancelled.filter(o => o.status === "In Transit").length,
  pendingRFQs: pendingRFQs.length,
  revenueThisMonth: febOrders.reduce((sum, o) => sum + (o.agreedRate * o.containerCount), 0),
  todayNewOrders: todayOrders.length,
  totalCustomers: adminCustomers.length,
  containersThisMonth: febOrders.reduce((sum, o) => sum + o.containerCount, 0),
  pendingDocuments: nonCancelled.reduce((sum, o) => sum + o.docsPending, 0),
};

// "Problem" orders
export const noTrackingIn5Days = nonCancelled.filter(o => {
  if (o.lastTrackingUpdate === "—") return false;
  const last = new Date(o.lastTrackingUpdate);
  const now = new Date("2026-02-14");
  return (o.status === "In Transit") && (now.getTime() - last.getTime()) > 5 * 86400000;
});

export const docsPending3PlusDays = nonCancelled.filter(o => {
  if (o.docsPending === 0) return false;
  const created = new Date(o.createdAt);
  const now = new Date("2026-02-14");
  return (now.getTime() - created.getTime()) > 3 * 86400000;
});

export const approachingETANoUpdate = nonCancelled.filter(o => {
  if (o.status !== "In Transit") return false;
  // Parse ETA month/year
  const etaDate = new Date(o.eta.replace(/(\w+) (\d+), (\d+)/, "$1 $2, $3"));
  const now = new Date("2026-02-14");
  const daysUntilETA = (etaDate.getTime() - now.getTime()) / 86400000;
  const lastUpdate = new Date(o.lastTrackingUpdate);
  const daysSinceUpdate = (now.getTime() - lastUpdate.getTime()) / 86400000;
  return daysUntilETA <= 5 && daysSinceUpdate >= 3;
});

export const recentOrders = [...nonCancelled]
  .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  .slice(0, 5);

export const adminStatusColors: Record<AdminOrderStatus, { color: string; bg: string; border: string }> = {
  Booked: { color: "var(--info-foreground)", bg: "var(--info-bg)", border: "var(--info)" },
  "In Transit": { color: "var(--warning-foreground)", bg: "var(--warning-bg)", border: "var(--warning)" },
  Arrived: { color: "#8B5CF6", bg: "rgba(139,92,246,0.12)", border: "#8B5CF6" },
  Delivered: { color: "var(--success-foreground)", bg: "var(--success-bg)", border: "var(--success)" },
  Cancelled: { color: "var(--error-foreground)", bg: "var(--error-bg)", border: "var(--error)" },
};

export const adminUser = {
  name: "Priya Sharma",
  initials: "PS",
  role: "Super Admin",
};
