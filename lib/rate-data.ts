/* ===== Shared Seed Data for Rate Search Flow ===== */

export interface Port {
  code: string;
  name: string;
  city: string;
  country: string;
}

export interface Rate {
  origin: string;
  destination: string;
  containerType: string;
  minRate: number;
  maxRate: number;
  minTransit: number;
  maxTransit: number;
}

export interface ContainerType {
  code: string;
  label: string;
  maxPayload: number;
}

export const PORTS: Port[] = [
  { code: "INNSA", name: "Nhava Sheva", city: "Mumbai", country: "India" },
  { code: "AEJEA", name: "Jebel Ali", city: "Dubai", country: "UAE" },
  { code: "SGSIN", name: "Singapore", city: "Singapore", country: "Singapore" },
  { code: "NLRTM", name: "Rotterdam", city: "Rotterdam", country: "Netherlands" },
  { code: "GBFXT", name: "Felixstowe", city: "Felixstowe", country: "UK" },
  { code: "DEHAM", name: "Hamburg", city: "Hamburg", country: "Germany" },
  { code: "INMAA", name: "Chennai", city: "Chennai", country: "India" },
  { code: "CNSHA", name: "Shanghai", city: "Shanghai", country: "China" },
  { code: "LKCMB", name: "Colombo", city: "Colombo", country: "Sri Lanka" },
  { code: "INMUN", name: "Mundra", city: "Mundra", country: "India" },
  { code: "INCOK", name: "Kochi", city: "Kochi", country: "India" },
  { code: "INBOM", name: "Mumbai", city: "Mumbai", country: "India" },
  { code: "INVTZ", name: "Vizag", city: "Visakhapatnam", country: "India" },
  { code: "INKDL", name: "Kandla", city: "Kandla", country: "India" },
  { code: "ZADUR", name: "Durban", city: "Durban", country: "South Africa" },
  { code: "TZDAR", name: "Dar es Salaam", city: "Dar es Salaam", country: "Tanzania" },
];

export const RATES: Rate[] = [
  { origin: "INNSA", destination: "AEJEA", containerType: "20GP", minRate: 550, maxRate: 800, minTransit: 14, maxTransit: 18 },
  { origin: "INNSA", destination: "AEJEA", containerType: "40GP", minRate: 850, maxRate: 1200, minTransit: 14, maxTransit: 18 },
  { origin: "INNSA", destination: "AEJEA", containerType: "40HC", minRate: 950, maxRate: 1350, minTransit: 14, maxTransit: 18 },
  { origin: "INMAA", destination: "SGSIN", containerType: "20GP", minRate: 400, maxRate: 600, minTransit: 7, maxTransit: 10 },
  { origin: "INMAA", destination: "SGSIN", containerType: "40GP", minRate: 650, maxRate: 900, minTransit: 7, maxTransit: 10 },
  { origin: "INNSA", destination: "GBFXT", containerType: "40HC", minRate: 1300, maxRate: 1700, minTransit: 21, maxTransit: 28 },
  { origin: "INNSA", destination: "DEHAM", containerType: "40GP", minRate: 1400, maxRate: 1900, minTransit: 24, maxTransit: 30 },
  { origin: "INNSA", destination: "NLRTM", containerType: "40GP", minRate: 1350, maxRate: 1750, minTransit: 22, maxTransit: 28 },
  { origin: "INMUN", destination: "AEJEA", containerType: "20GP", minRate: 500, maxRate: 750, minTransit: 5, maxTransit: 8 },
  { origin: "INMAA", destination: "LKCMB", containerType: "20GP", minRate: 280, maxRate: 450, minTransit: 3, maxTransit: 5 },
];

export const CONTAINER_TYPES: ContainerType[] = [
  { code: "20GP", label: "20ft Standard", maxPayload: 28200 },
  { code: "40GP", label: "40ft Standard", maxPayload: 28750 },
  { code: "40HC", label: "40ft High Cube", maxPayload: 28600 },
  { code: "20RF", label: "20ft Reefer", maxPayload: 27400 },
  { code: "40RH", label: "40ft Reefer HC", maxPayload: 29100 },
];

export const COMMODITIES = [
  "General Cargo",
  "Electronics",
  "Textiles",
  "Chemicals",
  "Food & Beverage",
  "Machinery",
  "Pharmaceuticals",
  "Automotive Parts",
];

export function findRates(origin: string, destination: string, containerType?: string): Rate[] {
  return RATES.filter(
    (r) =>
      r.origin === origin &&
      r.destination === destination &&
      (!containerType || containerType === "ALL" || r.containerType === containerType)
  );
}

export function getPortByCode(code: string): Port | undefined {
  return PORTS.find((p) => p.code === code);
}

export function formatPortLabel(port: Port): string {
  return `${port.name} (${port.code})`;
}

export function formatPortSearch(port: Port): string {
  return `${port.name} (${port.code}) — ${port.city}, ${port.country}`;
}
