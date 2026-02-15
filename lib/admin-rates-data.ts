/* Admin Rate Management Seed Data */

export interface OceanRate {
  rate_id: string;
  origin_port: string;
  destination_port: string;
  container_type: string;
  base_rate: number;
  rate_range_min: number;
  rate_range_max: number;
  transit_time_min: number;
  transit_time_max: number;
  valid_from: string;
  valid_to: string;
  is_active: boolean;
  override_rate?: number;
  override_reason?: string;
  created_by: string;
}

export interface TruckRate {
  rate_id: string;
  origin_location: string;
  destination_location: string;
  container_type: string;
  rate: number;
  valid_from: string;
  valid_to: string;
  is_active: boolean;
  created_by: string;
}

export const SEED_OCEAN_RATES: OceanRate[] = [
  {
    rate_id: "OR001",
    origin_port: "INNSA",
    destination_port: "AEJEA",
    container_type: "20GP",
    base_rate: 650,
    rate_range_min: 550,
    rate_range_max: 800,
    transit_time_min: 14,
    transit_time_max: 18,
    valid_from: "2025-01-01",
    valid_to: "2025-12-31",
    is_active: true,
    created_by: "Priya Sharma",
  },
  {
    rate_id: "OR002",
    origin_port: "INNSA",
    destination_port: "AEJEA",
    container_type: "40GP",
    base_rate: 1050,
    rate_range_min: 900,
    rate_range_max: 1200,
    transit_time_min: 14,
    transit_time_max: 18,
    valid_from: "2025-01-01",
    valid_to: "2025-06-30",
    is_active: false,
    override_rate: 1150,
    override_reason: "Peak season pricing",
    created_by: "Priya Sharma",
  },
  {
    rate_id: "OR003",
    origin_port: "INMAA",
    destination_port: "SGSIN",
    container_type: "20GP",
    base_rate: 450,
    rate_range_min: 400,
    rate_range_max: 600,
    transit_time_min: 7,
    transit_time_max: 10,
    valid_from: "2025-01-15",
    valid_to: "2025-03-31",
    is_active: true,
    created_by: "Priya Sharma",
  },
  {
    rate_id: "OR004",
    origin_port: "INNSA",
    destination_port: "GBFXT",
    container_type: "40HC",
    base_rate: 1450,
    rate_range_min: 1300,
    rate_range_max: 1700,
    transit_time_min: 21,
    transit_time_max: 28,
    valid_from: "2024-09-01",
    valid_to: "2024-12-31",
    is_active: false,
    created_by: "John Doe",
  },
  {
    rate_id: "OR005",
    origin_port: "INMUN",
    destination_port: "NLRTM",
    container_type: "40GP",
    base_rate: 1250,
    rate_range_min: 1100,
    rate_range_max: 1500,
    transit_time_min: 18,
    transit_time_max: 24,
    valid_from: "2025-02-01",
    valid_to: "2025-08-31",
    is_active: true,
    override_rate: 1300,
    override_reason: "Customer special rate",
    created_by: "Priya Sharma",
  },
  {
    rate_id: "OR006",
    origin_port: "CNSHA",
    destination_port: "INMAA",
    container_type: "20GP",
    base_rate: 420,
    rate_range_min: 350,
    rate_range_max: 500,
    transit_time_min: 8,
    transit_time_max: 12,
    valid_from: "2025-01-01",
    valid_to: "2025-06-30",
    is_active: true,
    created_by: "Vikram Singh",
  },
  {
    rate_id: "OR007",
    origin_port: "INNSA",
    destination_port: "DEHAM",
    container_type: "40GP",
    base_rate: 1400,
    rate_range_min: 1200,
    rate_range_max: 1600,
    transit_time_min: 20,
    transit_time_max: 26,
    valid_from: "2024-11-01",
    valid_to: "2025-01-31",
    is_active: false,
    created_by: "Vikram Singh",
  },
  {
    rate_id: "OR008",
    origin_port: "LKCMB",
    destination_port: "AEJEA",
    container_type: "20GP",
    base_rate: 375,
    rate_range_min: 300,
    rate_range_max: 450,
    transit_time_min: 5,
    transit_time_max: 8,
    valid_from: "2025-03-01",
    valid_to: "2025-09-30",
    is_active: true,
    created_by: "Priya Sharma",
  },
  {
    rate_id: "OR009",
    origin_port: "INCOK",
    destination_port: "GBFXT",
    container_type: "20GP",
    base_rate: 725,
    rate_range_min: 650,
    rate_range_max: 850,
    transit_time_min: 19,
    transit_time_max: 25,
    valid_from: "2025-01-10",
    valid_to: "2025-07-15",
    is_active: true,
    created_by: "John Doe",
  },
  {
    rate_id: "OR010",
    origin_port: "INBOM",
    destination_port: "ZADUR",
    container_type: "40GP",
    base_rate: 890,
    rate_range_min: 750,
    rate_range_max: 1050,
    transit_time_min: 12,
    transit_time_max: 16,
    valid_from: "2025-02-15",
    valid_to: "2025-08-20",
    is_active: true,
    override_rate: 950,
    override_reason: "Bulk shipper discount",
    created_by: "Priya Sharma",
  },
  {
    rate_id: "OR011",
    origin_port: "INVTZ",
    destination_port: "SGSIN",
    container_type: "20GP",
    base_rate: 380,
    rate_range_min: 350,
    rate_range_max: 480,
    transit_time_min: 6,
    transit_time_max: 9,
    valid_from: "2025-01-01",
    valid_to: "2025-12-31",
    is_active: true,
    created_by: "Vikram Singh",
  },
  {
    rate_id: "OR012",
    origin_port: "INKDL",
    destination_port: "NLRTM",
    container_type: "40HC",
    base_rate: 1520,
    rate_range_min: 1400,
    rate_range_max: 1700,
    transit_time_min: 19,
    transit_time_max: 25,
    valid_from: "2025-04-01",
    valid_to: "2025-10-31",
    is_active: true,
    created_by: "John Doe",
  },
];

export const SEED_TRUCK_RATES: TruckRate[] = [
  {
    rate_id: "TR001",
    origin_location: "Mumbai (INNSA Port)",
    destination_location: "Delhi Distribution Center",
    container_type: "20GP",
    rate: 280,
    valid_from: "2025-01-01",
    valid_to: "2025-12-31",
    is_active: true,
    created_by: "Priya Sharma",
  },
  {
    rate_id: "TR002",
    origin_location: "Chennai (INMAA Port)",
    destination_location: "Bangalore Distribution Center",
    container_type: "20GP",
    rate: 195,
    valid_from: "2025-02-01",
    valid_to: "2025-08-31",
    is_active: true,
    created_by: "Vikram Singh",
  },
  {
    rate_id: "TR003",
    origin_location: "Mumbai (INNSA Port)",
    destination_location: "Pune Distribution Center",
    container_type: "40GP",
    rate: 350,
    valid_from: "2025-01-01",
    valid_to: "2025-06-30",
    is_active: false,
    created_by: "Priya Sharma",
  },
  {
    rate_id: "TR004",
    origin_location: "Kochi (INCOK Port)",
    destination_location: "Trivandrum Distribution Center",
    container_type: "20GP",
    rate: 120,
    valid_from: "2025-03-01",
    valid_to: "2025-12-31",
    is_active: true,
    created_by: "John Doe",
  },
  {
    rate_id: "TR005",
    origin_location: "Vizag (INVTZ Port)",
    destination_location: "Hyderabad Distribution Center",
    container_type: "40GP",
    rate: 420,
    valid_from: "2025-01-15",
    valid_to: "2025-07-31",
    is_active: true,
    created_by: "Vikram Singh",
  },
  {
    rate_id: "TR006",
    origin_location: "Mundra (INMUN Port)",
    destination_location: "Ahmedabad Distribution Center",
    container_type: "20GP",
    rate: 165,
    valid_from: "2025-02-01",
    valid_to: "2024-12-31",
    is_active: false,
    created_by: "Priya Sharma",
  },
];

export function isRateActive(rate: OceanRate | TruckRate): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const validTo = new Date(rate.valid_to);
  validTo.setHours(0, 0, 0, 0);
  return rate.is_active && validTo >= today;
}

export function isRateExpired(rate: OceanRate | TruckRate): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const validTo = new Date(rate.valid_to);
  validTo.setHours(0, 0, 0, 0);
  return validTo < today;
}

export function isRateOverride(rate: OceanRate): boolean {
  return !!(rate.override_rate && rate.override_rate > 0);
}
