export interface TrackingMilestone {
  status: "completed" | "active" | "pending";
  label: string;
  date: string;
  description: string;
  notes?: string;
}

export interface Container {
  id: string;
  type: string;
}

export interface Shipment {
  bl: string;
  orderId: string;
  origin: string;
  originCode: string;
  destination: string;
  destinationCode: string;
  containers: Container[];
  containerSummary: string;
  status: "Booked" | "In Transit" | "Arrived" | "Delivered";
  eta: string;
  etaDate: Date;
  milestones: TrackingMilestone[];
}

const TODAY = new Date(2026, 1, 14); // Feb 14, 2026

export function daysRemaining(eta: Date): number {
  const diff = eta.getTime() - TODAY.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

export function milestoneProgress(milestones: TrackingMilestone[]): number {
  const completed = milestones.filter(
    (m) => m.status === "completed" || m.status === "active"
  ).length;
  return Math.round((completed / milestones.length) * 100);
}

export const SHIPMENTS: Shipment[] = [
  {
    bl: "BL-2026-00142",
    orderId: "ORD-20260189",
    origin: "Nhava Sheva",
    originCode: "INNSA",
    destination: "Jebel Ali",
    destinationCode: "AEJEA",
    containers: [
      { id: "MSKU1234567", type: "40GP" },
      { id: "TCLU7654321", type: "40GP" },
      { id: "MSKU9876543", type: "40GP" },
    ],
    containerSummary: "3x 40GP",
    status: "In Transit",
    eta: "Mar 2, 2026",
    etaDate: new Date(2026, 2, 2),
    milestones: [
      {
        status: "completed",
        label: "Booked",
        date: "Feb 8, 2026",
        description: "Booking confirmed",
        notes: "Ref: BK-9012",
      },
      {
        status: "active",
        label: "In Transit",
        date: "Feb 10, 2026",
        description: "Departed Nhava Sheva",
        notes: "Vessel: MSC ISABELLA, Voyage FA607R",
      },
      {
        status: "pending",
        label: "Arrived",
        date: "Mar 2, 2026 (ETA)",
        description: "Expected arrival at Jebel Ali port",
      },
      {
        status: "pending",
        label: "Delivered",
        date: "Pending",
        description: "Final delivery to consignee",
      },
    ],
  },
  {
    bl: "BL-2026-00137",
    orderId: "ORD-20260185",
    origin: "Nhava Sheva",
    originCode: "INNSA",
    destination: "Felixstowe",
    destinationCode: "GBFXT",
    containers: [{ id: "TCNU8877665", type: "40HC" }],
    containerSummary: "1x 40HC",
    status: "Arrived",
    eta: "Feb 14, 2026",
    etaDate: new Date(2026, 1, 14),
    milestones: [
      {
        status: "completed",
        label: "Booked",
        date: "Jan 20, 2026",
        description: "Booking confirmed",
      },
      {
        status: "completed",
        label: "In Transit",
        date: "Jan 25, 2026",
        description: "Departed Nhava Sheva",
        notes: "Vessel: EVER GIVEN",
      },
      {
        status: "active",
        label: "Arrived",
        date: "Feb 14, 2026",
        description: "Arrived at Felixstowe Port",
        notes: "Awaiting customs clearance",
      },
      {
        status: "pending",
        label: "Delivered",
        date: "Pending",
        description: "Final delivery to consignee",
      },
    ],
  },
  {
    bl: "BL-2026-00150",
    orderId: "ORD-20260192",
    origin: "Chennai",
    originCode: "INMAA",
    destination: "Singapore",
    destinationCode: "SGSIN",
    containers: [
      { id: "MSKU5544332", type: "20GP" },
      { id: "CSLU9988776", type: "20GP" },
    ],
    containerSummary: "2x 20GP",
    status: "Booked",
    eta: "Mar 15, 2026",
    etaDate: new Date(2026, 2, 15),
    milestones: [
      {
        status: "active",
        label: "Booked",
        date: "Feb 13, 2026",
        description: "Booking confirmed, awaiting vessel assignment",
      },
      {
        status: "pending",
        label: "In Transit",
        date: "Pending",
        description: "Vessel departure pending",
      },
      {
        status: "pending",
        label: "Arrived",
        date: "Mar 15, 2026 (ETA)",
        description: "Expected arrival at Singapore",
      },
      {
        status: "pending",
        label: "Delivered",
        date: "Pending",
        description: "Final delivery to consignee",
      },
    ],
  },
];

export function findShipment(query: string): Shipment | null {
  const q = query.trim().toUpperCase();
  if (!q) return null;
  return (
    SHIPMENTS.find(
      (s) =>
        s.bl.toUpperCase() === q ||
        s.containers.some((c) => c.id.toUpperCase() === q)
    ) ?? null
  );
}
