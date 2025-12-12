export interface Event {
  id: number;
  name: string;
  date: string;
  venue: string;
  liters: number;
  revenue_eur: number;
}

export const EVENTS: Event[] = [
  {
    id: 1,
    name: 'OM vs Brest',
    date: '2025-06-15',
    venue: 'Orange Vélodrome',
    liters: 780.5,
    revenue_eur: 40250,
  },
  {
    id: 2,
    name: 'Delta J1',
    date: '2025-07-04',
    venue: 'Marseille',
    liters: 520.2,
    revenue_eur: 28500,
  },
  {
    id: 3,
    name: 'Delta J2',
    date: '2025-07-05',
    venue: 'Marseille',
    liters: 610.0,
    revenue_eur: 31200,
  },
  {
    id: 4,
    name: 'Family Piknik',
    date: '2025-08-24',
    venue: 'Montpellier',
    liters: 230.0,
    revenue_eur: 11200,
  },
  {
    id: 5,
    name: 'Match amical',
    date: '2025-09-02',
    venue: 'Nantes',
    liters: 95.7,
    revenue_eur: 5100,
  },
];
