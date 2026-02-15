export const currentUser = {
  name: "John Doe",
  email: "sasi@voltuswave.com",
  company: "Mehta Trading Co.",
  initials: "JD",
  role: "Customer",
};

export type OrderStatus = "Booked" | "In Transit" | "Arrived" | "Delivered";

export interface Order {
  id: string;
  origin: string;
  originCode: string;
  destination: string;
  destCode: string;
  status: OrderStatus;
  containers: string;
  containerCount: number;
  loadingDate: string;
  eta: string;
  bl: string;
  containerIds?: string[];
}

export const orders: Order[] = [
  {
    id: "ORD-20260192",
    origin: "Chennai",
    originCode: "INMAA",
    destination: "Singapore",
    destCode: "SGSIN",
    status: "Booked",
    containers: "2x 20GP",
    containerCount: 2,
    loadingDate: "Feb 20, 2026",
    eta: "Mar 15, 2026",
    bl: "BL-2026-00150",
    containerIds: ["MSKU5544332", "CSLU9988776"],
  },
  {
    id: "ORD-20260189",
    origin: "Nhava Sheva",
    originCode: "INNSA",
    destination: "Jebel Ali",
    destCode: "AEJEA",
    status: "In Transit",
    containers: "3x 40GP",
    containerCount: 3,
    loadingDate: "Feb 10, 2026",
    eta: "Mar 2, 2026",
    bl: "BL-2026-00142",
    containerIds: ["MSKU1234567", "TCLU7654321", "MSKU9876543"],
  },
  {
    id: "ORD-20260185",
    origin: "Nhava Sheva",
    originCode: "INNSA",
    destination: "Felixstowe",
    destCode: "GBFXT",
    status: "Arrived",
    containers: "1x 40HC",
    containerCount: 1,
    loadingDate: "Jan 28, 2026",
    eta: "Feb 14, 2026",
    bl: "BL-2026-00137",
    containerIds: ["TCNU8877665"],
  },
  {
    id: "ORD-20260178",
    origin: "Mumbai",
    originCode: "INBOM",
    destination: "Hamburg",
    destCode: "DEHAM",
    status: "In Transit",
    containers: "5x 40GP",
    containerCount: 5,
    loadingDate: "Jan 20, 2026",
    eta: "Feb 28, 2026",
    bl: "BL-2026-00130",
    containerIds: [],
  },
  {
    id: "ORD-20260170",
    origin: "Mundra",
    originCode: "INMUN",
    destination: "Rotterdam",
    destCode: "NLRTM",
    status: "Delivered",
    containers: "2x 20GP",
    containerCount: 2,
    loadingDate: "Dec 15, 2025",
    eta: "Jan 18, 2026",
    bl: "BL-2025-00120",
  },
  {
    id: "ORD-20260165",
    origin: "Vizag",
    originCode: "INVTZ",
    destination: "Colombo",
    destCode: "LKCMB",
    status: "Delivered",
    containers: "1x 40HC",
    containerCount: 1,
    loadingDate: "Dec 5, 2025",
    eta: "Dec 22, 2025",
    bl: "BL-2025-00115",
  },
  {
    id: "ORD-20260158",
    origin: "Kandla",
    originCode: "INKDL",
    destination: "Dar es Salaam",
    destCode: "TZDAR",
    status: "Delivered",
    containers: "3x 40GP",
    containerCount: 3,
    loadingDate: "Nov 20, 2025",
    eta: "Dec 18, 2025",
    bl: "BL-2025-00108",
  },
  {
    id: "ORD-20260150",
    origin: "Chennai",
    originCode: "INMAA",
    destination: "Durban",
    destCode: "ZADUR",
    status: "Delivered",
    containers: "2x 40HC",
    containerCount: 2,
    loadingDate: "Nov 1, 2025",
    eta: "Nov 30, 2025",
    bl: "BL-2025-00095",
  },
];

export interface Document {
  fileName: string;
  orderId: string;
  type: string;
  verified: boolean;
}

export const documents: Document[] = [
  { fileName: "BL_MSKU1234567.pdf", orderId: "ORD-20260189", type: "Bill of Lading", verified: true },
  { fileName: "CommercialInvoice_189.pdf", orderId: "ORD-20260189", type: "Commercial Invoice", verified: false },
  { fileName: "PackingList_189.pdf", orderId: "ORD-20260189", type: "Packing List", verified: true },
  { fileName: "COO_Chennai.pdf", orderId: "ORD-20260192", type: "Certificate of Origin", verified: false },
  { fileName: "BookingConfirmation_192.pdf", orderId: "ORD-20260192", type: "Booking Confirmation", verified: true },
  { fileName: "BL_TCNU8877665.pdf", orderId: "ORD-20260185", type: "Bill of Lading", verified: true },
];

export const activeOrders = orders.filter((o) => o.status !== "Delivered");

export const statusColors: Record<OrderStatus, { color: string; bg: string }> = {
  Booked: { color: "var(--info-foreground)", bg: "var(--info-bg)" },
  "In Transit": { color: "var(--warning-foreground)", bg: "var(--warning-bg)" },
  Arrived: { color: "#8B5CF6", bg: "rgba(139,92,246,0.12)" },
  Delivered: { color: "var(--success-foreground)", bg: "var(--success-bg)" },
};

// Build lookup for quick-track search
export function findByBLOrContainer(query: string): Order | undefined {
  const q = query.trim().toUpperCase();
  return orders.find(
    (o) =>
      o.bl.toUpperCase() === q ||
      o.containerIds?.some((c) => c.toUpperCase() === q)
  );
}
