// Admin Orders + RFQ Management — Full Seed Data
import { PORTS, CONTAINER_TYPES, COMMODITIES } from "./rate-data";

export type OrderStatus = "Booked" | "In Transit" | "Arrived" | "Delivered" | "Cancelled";
export type RFQStatus = "Pending" | "Quoted" | "Converted" | "Dismissed";

export interface StatusHistoryEntry {
  status: string;
  date: string;
  note: string;
  by: string;
}

export interface OrderNote {
  id: string;
  text: string;
  by: string;
  at: string;
}

export interface FullOrder {
  id: string;
  customer: string;
  company: string;
  email: string;
  originPort: string;
  originCode: string;
  destPort: string;
  destCode: string;
  status: OrderStatus;
  containerType: string;
  commodity: string;
  weightPerContainer: number;
  containerCount: number;
  agreedRate: number;
  hazmat: boolean;
  blReleaseType: string;
  containers: string[];
  bls: string[];
  loadingDate: string;
  eta: string;
  createdAt: string;
  createdBy: string;
  cancellationReason?: string;
  statusHistory: StatusHistoryEntry[];
  notes: OrderNote[];
}

export interface FullRFQ {
  id: string;
  customerName: string;
  isGuest: boolean;
  email: string;
  phone: string;
  company: string;
  originPort: string;
  originCode: string;
  destPort: string;
  destCode: string;
  containerType: string;
  containerCount: number;
  commodity: string;
  weight: string;
  hazmat: boolean;
  notes: string;
  submittedAt: string;
  submittedRelative: string;
  status: RFQStatus;
}

export interface Customer {
  id: string;
  name: string;
  company: string;
  email: string;
}

export const PORT_FLAGS: Record<string, string> = {
  India: "IN", UAE: "AE", Singapore: "SG", Netherlands: "NL", UK: "GB",
  Germany: "DE", China: "CN", "Sri Lanka": "LK", Tanzania: "TZ",
  "South Africa": "ZA", Portugal: "PT",
};

export function getFlag(country: string): string {
  const code = PORT_FLAGS[country];
  if (!code) return "";
  return String.fromCodePoint(
    ...[...code].map(c => 0x1F1E6 + c.charCodeAt(0) - 65)
  );
}

export const CUSTOMERS: Customer[] = [
  { id: "CUST-001", name: "John Doe", company: "Mehta Trading Co.", email: "sasi@voltuswave.com" },
  { id: "CUST-002", name: "Ananya Iyer", company: "Iyer Exports", email: "ananya@iyerexports.in" },
  { id: "CUST-003", name: "Vikram Singh", company: "Singh Commodities", email: "vikram@singhcommodities.in" },
  { id: "CUST-004", name: "Priya Nair", company: "Nair Spices", email: "priya@nairspices.com" },
  { id: "CUST-005", name: "Sanjay Patel", company: "Patel Textiles", email: "sanjay@pateltextiles.in" },
  { id: "CUST-006", name: "Deepak Kumar", company: "Kumar Industries", email: "deepak@kumarindustries.com" },
  { id: "CUST-007", name: "Meera Rao", company: "Rao Agri Exports", email: "meera@raoagri.in" },
  { id: "CUST-008", name: "Arjun Nambiar", company: "Nambiar Foods", email: "arjun@nambiarfoods.com" },
];

function mkHistory(steps: [string, string, string][]): StatusHistoryEntry[] {
  return steps.map(([status, date, note]) => ({ status, date, note, by: "System" }));
}

export const SEED_ORDERS: FullOrder[] = [
  {
    id: "ORD-20260225", customer: "John Doe", company: "Mehta Trading Co.", email: "sasi@voltuswave.com",
    originPort: "Chennai", originCode: "INMAA", destPort: "Singapore", destCode: "SGSIN",
    status: "Booked", containerType: "20GP", commodity: "Electronics", weightPerContainer: 14000, containerCount: 2,
    agreedRate: 1450, hazmat: false, blReleaseType: "Original",
    containers: ["MSCU1234567", "MSCU1234568"], bls: ["BL-2026-00225"],
    loadingDate: "2026-02-20", eta: "2026-03-15", createdAt: "2026-02-14", createdBy: "Priya Sharma",
    statusHistory: mkHistory([["Booked", "2026-02-14", "Order created by admin"]]),
    notes: [{ id: "n1", text: "Customer requested earliest sailing", by: "Priya Sharma", at: "2026-02-14 09:00" }],
  },
  {
    id: "ORD-20260224", customer: "Ananya Iyer", company: "Iyer Exports", email: "ananya@iyerexports.in",
    originPort: "Nhava Sheva", originCode: "INNSA", destPort: "Jebel Ali", destCode: "AEJEA",
    status: "Booked", containerType: "40GP", commodity: "Textiles", weightPerContainer: 18000, containerCount: 3,
    agreedRate: 2200, hazmat: false, blReleaseType: "Telex",
    containers: ["TCLU9876543", "TCLU9876544", "TCLU9876545"], bls: ["BL-2026-00224"],
    loadingDate: "2026-02-22", eta: "2026-03-08", createdAt: "2026-02-14", createdBy: "Priya Sharma",
    statusHistory: mkHistory([["Booked", "2026-02-14", "Order created from RFQ-2026-0147"]]),
    notes: [],
  },
  {
    id: "ORD-20260223", customer: "Vikram Singh", company: "Singh Commodities", email: "vikram@singhcommodities.in",
    originPort: "Mundra", originCode: "INMUN", destPort: "Rotterdam", destCode: "NLRTM",
    status: "Booked", containerType: "40HC", commodity: "Auto Parts", weightPerContainer: 12000, containerCount: 1,
    agreedRate: 3100, hazmat: false, blReleaseType: "Express",
    containers: [], bls: [],
    loadingDate: "2026-02-25", eta: "2026-03-28", createdAt: "2026-02-14", createdBy: "Vikram Ops",
    statusHistory: mkHistory([["Booked", "2026-02-14", "Order created"]]),
    notes: [{ id: "n2", text: "Awaiting container assignment", by: "Vikram Ops", at: "2026-02-14 11:00" }],
  },
  {
    id: "ORD-20260220", customer: "Priya Nair", company: "Nair Spices", email: "priya@nairspices.com",
    originPort: "Kochi", originCode: "INCOK", destPort: "Hamburg", destCode: "DEHAM",
    status: "Booked", containerType: "20RF", commodity: "Food & Beverage", weightPerContainer: 8000, containerCount: 4,
    agreedRate: 2800, hazmat: false, blReleaseType: "Original",
    containers: ["RFCU1111111", "RFCU1111112", "RFCU1111113", "RFCU1111114"], bls: ["BL-2026-00220"],
    loadingDate: "2026-02-24", eta: "2026-03-30", createdAt: "2026-02-13", createdBy: "Priya Sharma",
    statusHistory: mkHistory([["Booked", "2026-02-13", "Order created"]]),
    notes: [{ id: "n3", text: "Reefer -18C confirmed with liner", by: "Priya Sharma", at: "2026-02-13 15:30" }],
  },
  {
    id: "ORD-20260218", customer: "John Doe", company: "Mehta Trading Co.", email: "sasi@voltuswave.com",
    originPort: "Mumbai", originCode: "INBOM", destPort: "Jebel Ali", destCode: "AEJEA",
    status: "In Transit", containerType: "40GP", commodity: "General Cargo", weightPerContainer: 20000, containerCount: 5,
    agreedRate: 2100, hazmat: false, blReleaseType: "Telex",
    containers: ["MSKU2222221", "MSKU2222222", "MSKU2222223", "MSKU2222224", "MSKU2222225"], bls: ["BL-2026-00218", "BL-2026-00218A"],
    loadingDate: "2026-02-08", eta: "2026-02-22", createdAt: "2026-02-05", createdBy: "System",
    statusHistory: mkHistory([["Booked", "2026-02-05", "Order created"], ["In Transit", "2026-02-09", "Vessel departed INBOM"]]),
    notes: [],
  },
  {
    id: "ORD-20260215", customer: "Deepak Kumar", company: "Kumar Industries", email: "deepak@kumarindustries.com",
    originPort: "Nhava Sheva", originCode: "INNSA", destPort: "Colombo", destCode: "LKCMB",
    status: "In Transit", containerType: "20GP", commodity: "Machinery", weightPerContainer: 22000, containerCount: 3,
    agreedRate: 950, hazmat: false, blReleaseType: "Seaway Bill",
    containers: ["CMAU3333331", "CMAU3333332", "CMAU3333333"], bls: ["BL-2026-00215"],
    loadingDate: "2026-02-06", eta: "2026-02-18", createdAt: "2026-02-03", createdBy: "Priya Sharma",
    statusHistory: mkHistory([["Booked", "2026-02-03", "Created"], ["In Transit", "2026-02-07", "Departed INNSA"]]),
    notes: [],
  },
  {
    id: "ORD-20260210", customer: "Meera Rao", company: "Rao Agri Exports", email: "meera@raoagri.in",
    originPort: "Vizag", originCode: "INVTZ", destPort: "Durban", destCode: "ZADUR",
    status: "In Transit", containerType: "40HC", commodity: "Food & Beverage", weightPerContainer: 16000, containerCount: 2,
    agreedRate: 2650, hazmat: false, blReleaseType: "Original",
    containers: ["OOLU4444441", "OOLU4444442"], bls: ["BL-2026-00210"],
    loadingDate: "2026-02-04", eta: "2026-03-01", createdAt: "2026-02-01", createdBy: "System",
    statusHistory: mkHistory([["Booked", "2026-02-01", "Created"], ["In Transit", "2026-02-05", "Departed INVTZ"]]),
    notes: [{ id: "n4", text: "Customer tracking weekly", by: "System", at: "2026-02-10 08:00" }],
  },
  {
    id: "ORD-20260207", customer: "Arjun Nambiar", company: "Nambiar Foods", email: "arjun@nambiarfoods.com",
    originPort: "Kochi", originCode: "INCOK", destPort: "Dar es Salaam", destCode: "TZDAR",
    status: "In Transit", containerType: "20RF", commodity: "Food & Beverage", weightPerContainer: 6000, containerCount: 6,
    agreedRate: 1850, hazmat: false, blReleaseType: "Telex",
    containers: ["RFCU5555551", "RFCU5555552", "RFCU5555553", "RFCU5555554", "RFCU5555555", "RFCU5555556"],
    bls: ["BL-2026-00207"],
    loadingDate: "2026-02-01", eta: "2026-02-25", createdAt: "2026-01-28", createdBy: "Priya Sharma",
    statusHistory: mkHistory([["Booked", "2026-01-28", "Created"], ["In Transit", "2026-02-02", "Departed INCOK"]]),
    notes: [],
  },
  {
    id: "ORD-20260203", customer: "Sanjay Patel", company: "Patel Textiles", email: "sanjay@pateltextiles.in",
    originPort: "Nhava Sheva", originCode: "INNSA", destPort: "Felixstowe", destCode: "GBFXT",
    status: "In Transit", containerType: "40GP", commodity: "Textiles", weightPerContainer: 15000, containerCount: 4,
    agreedRate: 2950, hazmat: false, blReleaseType: "Express",
    containers: ["HLCU6666661", "HLCU6666662", "HLCU6666663", "HLCU6666664"], bls: ["BL-2026-00203"],
    loadingDate: "2026-01-30", eta: "2026-02-25", createdAt: "2026-01-25", createdBy: "System",
    statusHistory: mkHistory([["Booked", "2026-01-25", "Created"], ["In Transit", "2026-01-31", "Departed INNSA"]]),
    notes: [],
  },
  {
    id: "ORD-20260198", customer: "Deepak Kumar", company: "Kumar Industries", email: "deepak@kumarindustries.com",
    originPort: "Mundra", originCode: "INMUN", destPort: "Singapore", destCode: "SGSIN",
    status: "Arrived", containerType: "40GP", commodity: "Chemicals", weightPerContainer: 18000, containerCount: 2,
    agreedRate: 1600, hazmat: true, blReleaseType: "Original",
    containers: ["YMLU7777771", "YMLU7777772"], bls: ["BL-2026-00198"],
    loadingDate: "2026-01-24", eta: "2026-02-10", createdAt: "2026-01-20", createdBy: "Priya Sharma",
    statusHistory: mkHistory([["Booked", "2026-01-20", "Created"], ["In Transit", "2026-01-25", "Departed"], ["Arrived", "2026-02-10", "Arrived at SGSIN"]]),
    notes: [{ id: "n5", text: "Hazmat clearance docs approved", by: "Vikram Ops", at: "2026-01-22 14:00" }],
  },
  {
    id: "ORD-20260195", customer: "Ananya Iyer", company: "Iyer Exports", email: "ananya@iyerexports.in",
    originPort: "Chennai", originCode: "INMAA", destPort: "Hamburg", destCode: "DEHAM",
    status: "Arrived", containerType: "20GP", commodity: "Pharmaceuticals", weightPerContainer: 10000, containerCount: 3,
    agreedRate: 2800, hazmat: false, blReleaseType: "Original",
    containers: ["EISU8888881", "EISU8888882", "EISU8888883"], bls: ["BL-2026-00195"],
    loadingDate: "2026-01-18", eta: "2026-02-15", createdAt: "2026-01-15", createdBy: "System",
    statusHistory: mkHistory([["Booked", "2026-01-15", "Created"], ["In Transit", "2026-01-19", "Departed"], ["Arrived", "2026-02-14", "Arrived at DEHAM"]]),
    notes: [],
  },
  {
    id: "ORD-20260185", customer: "John Doe", company: "Mehta Trading Co.", email: "sasi@voltuswave.com",
    originPort: "Nhava Sheva", originCode: "INNSA", destPort: "Jebel Ali", destCode: "AEJEA",
    status: "Delivered", containerType: "40GP", commodity: "General Cargo", weightPerContainer: 19000, containerCount: 3,
    agreedRate: 2150, hazmat: false, blReleaseType: "Telex",
    containers: ["MSCU9999991", "MSCU9999992", "MSCU9999993"], bls: ["BL-2026-00185"],
    loadingDate: "2026-01-08", eta: "2026-01-22", createdAt: "2026-01-05", createdBy: "Priya Sharma",
    statusHistory: mkHistory([["Booked", "2026-01-05", "Created"], ["In Transit", "2026-01-09", "Departed"], ["Arrived", "2026-01-21", "Arrived"], ["Delivered", "2026-01-23", "Delivered to consignee"]]),
    notes: [],
  },
  {
    id: "ORD-20260180", customer: "Vikram Singh", company: "Singh Commodities", email: "vikram@singhcommodities.in",
    originPort: "Mundra", originCode: "INMUN", destPort: "Rotterdam", destCode: "NLRTM",
    status: "Delivered", containerType: "40HC", commodity: "Auto Parts", weightPerContainer: 14500, containerCount: 2,
    agreedRate: 3050, hazmat: false, blReleaseType: "Express",
    containers: ["TCLU1010101", "TCLU1010102"], bls: ["BL-2026-00180"],
    loadingDate: "2026-01-02", eta: "2026-02-05", createdAt: "2025-12-28", createdBy: "System",
    statusHistory: mkHistory([["Booked", "2025-12-28", "Created"], ["In Transit", "2026-01-03", "Departed"], ["Arrived", "2026-02-04", "Arrived"], ["Delivered", "2026-02-06", "Delivered"]]),
    notes: [],
  },
  {
    id: "ORD-20260175", customer: "Deepak Kumar", company: "Kumar Industries", email: "deepak@kumarindustries.com",
    originPort: "Mumbai", originCode: "INBOM", destPort: "Colombo", destCode: "LKCMB",
    status: "Delivered", containerType: "20GP", commodity: "Machinery", weightPerContainer: 24000, containerCount: 5,
    agreedRate: 900, hazmat: false, blReleaseType: "Seaway Bill",
    containers: ["CMAU2020201", "CMAU2020202", "CMAU2020203", "CMAU2020204", "CMAU2020205"], bls: ["BL-2025-00175"],
    loadingDate: "2025-12-25", eta: "2026-01-08", createdAt: "2025-12-20", createdBy: "Priya Sharma",
    statusHistory: mkHistory([["Booked", "2025-12-20", "Created"], ["In Transit", "2025-12-26", "Departed"], ["Arrived", "2026-01-07", "Arrived"], ["Delivered", "2026-01-09", "Delivered"]]),
    notes: [],
  },
  {
    id: "ORD-20260170", customer: "Meera Rao", company: "Rao Agri Exports", email: "meera@raoagri.in",
    originPort: "Vizag", originCode: "INVTZ", destPort: "Durban", destCode: "ZADUR",
    status: "Delivered", containerType: "40GP", commodity: "Food & Beverage", weightPerContainer: 17000, containerCount: 1,
    agreedRate: 2700, hazmat: false, blReleaseType: "Original",
    containers: ["OOLU3030301"], bls: ["BL-2025-00170"],
    loadingDate: "2025-12-19", eta: "2026-01-15", createdAt: "2025-12-15", createdBy: "System",
    statusHistory: mkHistory([["Booked", "2025-12-15", "Created"], ["In Transit", "2025-12-20", "Departed"], ["Arrived", "2026-01-14", "Arrived"], ["Delivered", "2026-01-16", "Delivered"]]),
    notes: [],
  },
  {
    id: "ORD-20260165", customer: "Priya Nair", company: "Nair Spices", email: "priya@nairspices.com",
    originPort: "Kochi", originCode: "INCOK", destPort: "Hamburg", destCode: "DEHAM",
    status: "Delivered", containerType: "20RF", commodity: "Food & Beverage", weightPerContainer: 7500, containerCount: 3,
    agreedRate: 2900, hazmat: false, blReleaseType: "Telex",
    containers: ["RFCU4040401", "RFCU4040402", "RFCU4040403"], bls: ["BL-2025-00165"],
    loadingDate: "2025-12-14", eta: "2026-01-18", createdAt: "2025-12-10", createdBy: "Priya Sharma",
    statusHistory: mkHistory([["Booked", "2025-12-10", "Created"], ["In Transit", "2025-12-15", "Departed"], ["Arrived", "2026-01-17", "Arrived"], ["Delivered", "2026-01-19", "Delivered"]]),
    notes: [],
  },
  {
    id: "ORD-20260160", customer: "Arjun Nambiar", company: "Nambiar Foods", email: "arjun@nambiarfoods.com",
    originPort: "Chennai", originCode: "INMAA", destPort: "Singapore", destCode: "SGSIN",
    status: "Delivered", containerType: "40HC", commodity: "Food & Beverage", weightPerContainer: 12000, containerCount: 2,
    agreedRate: 1500, hazmat: false, blReleaseType: "Original",
    containers: ["HLCU5050501", "HLCU5050502"], bls: ["BL-2025-00160"],
    loadingDate: "2025-12-08", eta: "2025-12-25", createdAt: "2025-12-05", createdBy: "System",
    statusHistory: mkHistory([["Booked", "2025-12-05", "Created"], ["In Transit", "2025-12-09", "Departed"], ["Arrived", "2025-12-24", "Arrived"], ["Delivered", "2025-12-26", "Delivered"]]),
    notes: [],
  },
  {
    id: "ORD-20260145", customer: "Sanjay Patel", company: "Patel Textiles", email: "sanjay@pateltextiles.in",
    originPort: "Nhava Sheva", originCode: "INNSA", destPort: "Rotterdam", destCode: "NLRTM",
    status: "Cancelled", containerType: "40GP", commodity: "Textiles", weightPerContainer: 16000, containerCount: 2,
    agreedRate: 3000, hazmat: false, blReleaseType: "Telex",
    containers: [], bls: [],
    loadingDate: "2026-02-10", eta: "2026-03-15", createdAt: "2026-02-02", createdBy: "Priya Sharma",
    cancellationReason: "Customer requested cancellation — shipment rescheduled to March",
    statusHistory: mkHistory([["Booked", "2026-02-02", "Created"], ["Cancelled", "2026-02-05", "Cancelled by admin"]]),
    notes: [{ id: "n6", text: "Customer will re-book for March sailing", by: "Priya Sharma", at: "2026-02-05 10:30" }],
  },
  {
    id: "ORD-20260140", customer: "Deepak Kumar", company: "Kumar Industries", email: "deepak@kumarindustries.com",
    originPort: "Mumbai", originCode: "INBOM", destPort: "Colombo", destCode: "LKCMB",
    status: "Cancelled", containerType: "20GP", commodity: "Machinery", weightPerContainer: 20000, containerCount: 1,
    agreedRate: 950, hazmat: false, blReleaseType: "Seaway Bill",
    containers: [], bls: [],
    loadingDate: "2026-02-05", eta: "2026-02-17", createdAt: "2026-01-30", createdBy: "System",
    cancellationReason: "Duplicate order — consolidated with ORD-20260175",
    statusHistory: mkHistory([["Booked", "2026-01-30", "Created"], ["Cancelled", "2026-01-31", "Cancelled — duplicate"]]),
    notes: [],
  },
];

export const SEED_RFQS: FullRFQ[] = [
  { id: "RFQ-2026-0150", customerName: "Amir Khan", isGuest: true, email: "amir.khan@gmail.com", phone: "+91 98765 43210", company: "N/A", originPort: "Nhava Sheva", originCode: "INNSA", destPort: "Jebel Ali", destCode: "AEJEA", containerType: "40GP", containerCount: 3, commodity: "Cotton Textiles", weight: "18,000 kg", hazmat: false, notes: "Need earliest sailing date possible", submittedAt: "2026-02-14T06:30:00Z", submittedRelative: "8h ago", status: "Pending" },
  { id: "RFQ-2026-0149", customerName: "Sarah Chen", isGuest: true, email: "sarah@chenimports.com", phone: "+86 138 0013 8000", company: "Chen Imports Ltd", originPort: "Chennai", originCode: "INMAA", destPort: "Shanghai", destCode: "CNSHA", containerType: "20GP", containerCount: 5, commodity: "Granite Blocks", weight: "85,000 kg", hazmat: false, notes: "Heavy cargo — need weight-certified containers", submittedAt: "2026-02-14T07:15:00Z", submittedRelative: "7h ago", status: "Pending" },
  { id: "RFQ-2026-0148", customerName: "John Doe", isGuest: false, email: "sasi@voltuswave.com", phone: "+91 99887 76655", company: "Mehta Trading Co.", originPort: "Mundra", originCode: "INMUN", destPort: "Rotterdam", destCode: "NLRTM", containerType: "40HC", containerCount: 2, commodity: "Auto Parts", weight: "12,000 kg", hazmat: false, notes: "Returning customer — please provide loyalty pricing", submittedAt: "2026-02-14T08:00:00Z", submittedRelative: "6h ago", status: "Pending" },
  { id: "RFQ-2026-0147", customerName: "Maria Santos", isGuest: true, email: "maria@santos-trade.pt", phone: "+351 912 345 678", company: "Santos Trade", originPort: "Nhava Sheva", originCode: "INNSA", destPort: "Hamburg", destCode: "DEHAM", containerType: "20RF", containerCount: 2, commodity: "Frozen Shrimp", weight: "8,000 kg", hazmat: false, notes: "Reefer required: -18C. Urgent shipment.", submittedAt: "2026-02-14T09:45:00Z", submittedRelative: "5h ago", status: "Pending" },
  { id: "RFQ-2026-0145", customerName: "Vikram Singh", isGuest: false, email: "vikram@singhcommodities.in", phone: "+91 98765 12345", company: "Singh Commodities", originPort: "Mundra", originCode: "INMUN", destPort: "Durban", destCode: "ZADUR", containerType: "40GP", containerCount: 4, commodity: "Rice (Basmati)", weight: "68,000 kg", hazmat: false, notes: "Bulk order — requesting volume discount", submittedAt: "2026-02-13T14:30:00Z", submittedRelative: "1d ago", status: "Quoted" },
  { id: "RFQ-2026-0143", customerName: "John Williams", isGuest: true, email: "jwilliams@ukfreight.co.uk", phone: "+44 7911 123456", company: "UK Freight Solutions", originPort: "Mumbai", originCode: "INBOM", destPort: "Felixstowe", destCode: "GBFXT", containerType: "40HC", containerCount: 1, commodity: "Chemicals (non-hazardous)", weight: "15,000 kg", hazmat: false, notes: "MSDS available. Need fumigation certificate.", submittedAt: "2026-02-13T10:00:00Z", submittedRelative: "1d ago", status: "Quoted" },
  { id: "RFQ-2026-0140", customerName: "Priya Nair", isGuest: false, email: "priya@nairspices.com", phone: "+91 94460 78901", company: "Nair Spices", originPort: "Kochi", originCode: "INCOK", destPort: "Singapore", destCode: "SGSIN", containerType: "20GP", containerCount: 6, commodity: "Spices", weight: "24,000 kg", hazmat: false, notes: "Need phytosanitary cert support", submittedAt: "2026-02-12T09:00:00Z", submittedRelative: "2d ago", status: "Converted" },
  { id: "RFQ-2026-0138", customerName: "Ananya Iyer", isGuest: false, email: "ananya@iyerexports.in", phone: "+91 98765 11111", company: "Iyer Exports", originPort: "Chennai", originCode: "INMAA", destPort: "Jebel Ali", destCode: "AEJEA", containerType: "40GP", containerCount: 3, commodity: "Cotton Textiles", weight: "20,000 kg", hazmat: false, notes: "Converted to ORD-20260224", submittedAt: "2026-02-11T15:00:00Z", submittedRelative: "3d ago", status: "Converted" },
  { id: "RFQ-2026-0135", customerName: "Deepak Kumar", isGuest: false, email: "deepak@kumarindustries.com", phone: "+91 98765 22222", company: "Kumar Industries", originPort: "Nhava Sheva", originCode: "INNSA", destPort: "Colombo", destCode: "LKCMB", containerType: "20GP", containerCount: 3, commodity: "Machinery", weight: "66,000 kg", hazmat: false, notes: "Converted to ORD-20260215", submittedAt: "2026-02-10T08:00:00Z", submittedRelative: "4d ago", status: "Converted" },
  { id: "RFQ-2026-0130", customerName: "Li Wei", isGuest: true, email: "liwei@cnexport.cn", phone: "+86 139 0000 1234", company: "CN Export Co.", originPort: "Shanghai", originCode: "CNSHA", destPort: "Chennai", destCode: "INMAA", containerType: "20GP", containerCount: 2, commodity: "Electronics", weight: "9,000 kg", hazmat: false, notes: "Dismissed — route not served", submittedAt: "2026-02-09T06:00:00Z", submittedRelative: "5d ago", status: "Dismissed" },
];

// Re-export shared data for convenience
export { PORTS, CONTAINER_TYPES, COMMODITIES };
