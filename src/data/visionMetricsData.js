import { Building2, MapPin } from 'lucide-react';
import { companyData } from './companyData';
import { sectorsData } from './sectorsData';

// Only count entries in the approved India directories. Group totals are outside this scope.
export const indiaMetrics = [
  {
    id: 'cities',
    icon: MapPin,
    value: String(companyData.operatingLocations.length),
    label: 'Operating cities in India',
    short: 'Cities',
  },
  {
    id: 'sectors',
    icon: Building2,
    value: String(sectorsData.length),
    label: 'Industry sectors',
    short: 'Sectors',
  },
];
