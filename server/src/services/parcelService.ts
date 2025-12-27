import { Parcel, ParcelFilters, ParcelsResponse } from '../types/parcel';

const mockParcels: Parcel[] = [
  {
    id: 1,
    parcel_id: 'SEA-2024-001234',
    address: '1234 Pike Street, Seattle, WA 98101',
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [-122.3321, 47.6062],    // Southwest corner
        [-122.3310, 47.6062],    // Southeast corner
        [-122.3310, 47.6072],    // Northeast corner
        [-122.3321, 47.6072],    // Northwest corner
        [-122.3321, 47.6062]     // Close the polygon
      ]]
    },
    zoning_type: 'commercial',
    lot_size_acres: 2.3,
    market_value: 675000,
    year_built: 1985,
    created_at: new Date('2024-01-15')
  },
  {
    id: 2,
    parcel_id: 'SEA-2024-005678',
    address: '5678 Aurora Avenue N, Seattle, WA 98103',
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [-122.3421, 47.6762],    // Different location - North Seattle
        [-122.3410, 47.6762],
        [-122.3410, 47.6772],
        [-122.3421, 47.6772],
        [-122.3421, 47.6762]
      ]]
    },
    zoning_type: 'mixed-use',
    lot_size_acres: 1.8,
    market_value: 425000,
    year_built: 1992,
    created_at: new Date('2024-01-16')
  },
  {
    id: 3,
    parcel_id: 'SEA-2024-009876',
    address: '9876 Greenwood Ave N, Seattle, WA 98103',
    geometry: {
      type: 'Polygon',
      coordinates: [[
        [-122.3551, 47.6892],    // Different location - Further North
        [-122.3540, 47.6892],
        [-122.3540, 47.6902],
        [-122.3551, 47.6902],
        [-122.3551, 47.6892]
      ]]
    },
    zoning_type: 'residential',
    lot_size_acres: 0.5,
    market_value: 350000,
    year_built: 2005,
    created_at: new Date('2024-01-17')
  }
];

export const getAllParcels = async (filters: ParcelFilters): Promise<ParcelsResponse> => {
  let filteredParcels = [...mockParcels];

  if (filters.min_price) {
    filteredParcels = filteredParcels.filter(p => p.market_value >= filters.min_price!);
  }
  if (filters.max_price) {
    filteredParcels = filteredParcels.filter(p => p.market_value <= filters.max_price!);
  }
  if (filters.min_size) {
    filteredParcels = filteredParcels.filter(p => p.lot_size_acres >= filters.min_size!);
  }
  if (filters.max_size) {
    filteredParcels = filteredParcels.filter(p => p.lot_size_acres <= filters.max_size!);
  }
  if (filters.zoning_types) {
    const zoningArray = filters.zoning_types.split(',').map(z => z.trim());
    filteredParcels = filteredParcels.filter(p => zoningArray.includes(p.zoning_type));
  }

  const page = filters.page || 1;
  const limit = filters.limit || 50;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedParcels = filteredParcels.slice(startIndex, endIndex);

  return {
    parcels: paginatedParcels,
    total: filteredParcels.length,
    page,
    limit,
    totalPages: Math.ceil(filteredParcels.length / limit)
  };
};

export const getParcelById = async (id: number) => {
  const parcel = mockParcels.find(p => p.id === id);
  
  if (!parcel) {
    return null;
  }

  return {
    ...parcel,
    details: {
      zoning_description: getZoningDescription(parcel.zoning_type),
      lot_dimensions: '200ft x 500ft',
      lot_coverage: '65%',
      nearby_landmarks: [
        { name: 'Pike Place Market', distance: 0.3 },
        { name: 'Seattle Central Library', distance: 0.5 },
        { name: 'University of Washington', distance: 2.1 }
      ],
      development_potential_score: 8.5,
      price_history: generatePriceHistory(parcel.market_value)
    }
  };
};

function getZoningDescription(zoning: string): string {
  const descriptions: Record<string, string> = {
    residential: 'Residential Zone - Single and Multi-family homes',
    commercial: 'Commercial Zone - Retail and Office',
    industrial: 'Industrial Zone - Manufacturing and Warehousing',
    'mixed-use': 'Mixed-Use Zone - Residential and Commercial'
  };
  return descriptions[zoning] || 'Unknown Zoning Type';
}

function generatePriceHistory(currentValue: number) {
  const history = [];
  let value = currentValue * 0.8; // Start at 80% of current
  
  for (let year = 2020; year <= 2024; year++) {
    history.push({ year, value: Math.round(value) });
    value *= 1.05; // 5% annual increase
  }
  
  return history;
}

