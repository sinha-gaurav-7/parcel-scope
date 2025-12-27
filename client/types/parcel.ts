export interface Parcel {
  id: number;
  parcel_id: string;
  address: string;
  geometry: {
    type: 'Polygon';
    coordinates: number[][][];
  };
  zoning_type: ZoningType;
  lot_size_acres: number;
  market_value: number;
  year_built: number | null;
  created_at: Date;
}

export type ZoningType = 'residential' | 'commercial' | 'industrial' | 'mixed-use';

export interface ParcelFilters {
  min_price?: number;
  max_price?: number;
  min_size?: number;
  max_size?: number;
  zoning_types?: ZoningType[];
  search?: string;
}

export interface ParcelsResponse {
  parcels: Parcel[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ParcelDetail extends Parcel {
  details: {
    zoning_description: string;
    lot_dimensions: string;
    lot_coverage: string;
    nearby_landmarks: Array<{
      name: string;
      distance: number;
    }>;
    development_potential_score: number;
    price_history: Array<{
      year: number;
      value: number;
    }>;
  };
}

export interface FavoritesResponse {
  favorites: number[];
  user_id?: string;
  count?: number;
}