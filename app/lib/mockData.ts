// Mock data for Aid Management System visualizations

export const somalilandRegions = [
  {
    id: 'maroodi-jeex',
    name: 'Maroodi Jeex',
    center: [9.5594, 44.0653] as [number, number],
    bounds: [[9.0, 43.0], [10.0, 45.0]] as [[number, number], [number, number]],
    aidDistributed: 125000,
    beneficiaries: 2500,
    color: '#2563eb'
  },
  {
    id: 'togdheer',
    name: 'Togdheer',
    center: [9.4461, 45.2994] as [number, number],
    bounds: [[8.5, 44.5], [10.5, 46.5]] as [[number, number], [number, number]],
    aidDistributed: 98000,
    beneficiaries: 1950,
    color: '#dc2626'
  },
  {
    id: 'awdal',
    name: 'Awdal',
    center: [10.6333, 43.3167] as [number, number],
    bounds: [[9.5, 42.5], [11.5, 44.5]] as [[number, number], [number, number]],
    aidDistributed: 87500,
    beneficiaries: 1750,
    color: '#16a34a'
  },
  {
    id: 'sahil',
    name: 'Sahil',
    center: [9.5600, 45.5333] as [number, number],
    bounds: [[8.5, 44.5], [10.5, 46.5]] as [[number, number], [number, number]],
    aidDistributed: 72000,
    beneficiaries: 1440,
    color: '#ca8a04'
  },
  {
    id: 'sanaag',
    name: 'Sanaag',
    center: [10.6167, 47.3667] as [number, number],
    bounds: [[9.5, 46.0], [11.5, 48.5]] as [[number, number], [number, number]],
    aidDistributed: 65000,
    beneficiaries: 1300,
    color: '#7c3aed'
  },
  {
    id: 'sool',
    name: 'Sool',
    center: [8.7667, 47.9667] as [number, number],
    bounds: [[7.5, 46.5], [9.5, 49.0]] as [[number, number], [number, number]],
    aidDistributed: 58000,
    beneficiaries: 1160,
    color: '#c2410c'
  }
];

export const monthlyAidData = [
  { month: 'Jan', 'Maroodi Jeex': 12000, 'Togdheer': 9500, 'Awdal': 8200, 'Sahil': 6800, 'Sanaag': 6100, 'Sool': 5400 },
  { month: 'Feb', 'Maroodi Jeex': 11800, 'Togdheer': 9800, 'Awdal': 8500, 'Sahil': 7200, 'Sanaag': 6300, 'Sool': 5600 },
  { month: 'Mar', 'Maroodi Jeex': 12500, 'Togdheer': 10200, 'Awdal': 8800, 'Sahil': 7500, 'Sanaag': 6500, 'Sool': 5800 },
  { month: 'Apr', 'Maroodi Jeex': 13200, 'Togdheer': 10800, 'Awdal': 9200, 'Sahil': 7800, 'Sanaag': 6700, 'Sool': 6000 },
  { month: 'May', 'Maroodi Jeex': 12800, 'Togdheer': 10500, 'Awdal': 8900, 'Sahil': 7600, 'Sanaag': 6400, 'Sool': 5700 },
  { month: 'Jun', 'Maroodi Jeex': 13500, 'Togdheer': 11200, 'Awdal': 9500, 'Sahil': 8100, 'Sanaag': 6900, 'Sool': 6200 }
];

export const aidByRegionData = somalilandRegions.map(region => ({
  region: region.name,
  aid: region.aidDistributed,
  beneficiaries: region.beneficiaries,
  color: region.color
}));

export const fieldOfficerData = [
  { officer: 'Ahmed Hassan', region: 'Maroodi Jeex', aidDistributed: 45000, beneficiaries: 900 },
  { officer: 'Fatima Ali', region: 'Togdheer', aidDistributed: 38000, beneficiaries: 760 },
  { officer: 'Mohamed Omar', region: 'Awdal', aidDistributed: 32000, beneficiaries: 640 },
  { officer: 'Amina Yusuf', region: 'Sahil', aidDistributed: 28000, beneficiaries: 560 },
  { officer: 'Hassan Ibrahim', region: 'Sanaag', aidDistributed: 25000, beneficiaries: 500 }
];

export const ngoAidData = [
  { ngo: 'UNICEF', regions: ['Maroodi Jeex', 'Togdheer'], totalAid: 85000, programs: 12 },
  { ngo: 'WHO', regions: ['Awdal', 'Sahil'], totalAid: 72000, programs: 8 },
  { ngo: 'Red Cross', regions: ['Sanaag', 'Sool'], totalAid: 65000, programs: 10 },
  { ngo: 'Save Children', regions: ['Maroodi Jeex', 'Awdal'], totalAid: 58000, programs: 6 }
];