export interface Event {
  id: number;
  name: string;
  date: string;
  venue: string;
  liters: number;
  revenue_eur: number;
}

export interface Stats {
  total_liters: number;
  total_ca: number;
  distinct_venues: string[];
}
