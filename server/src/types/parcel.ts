export interface Parcel {
  id: number;                    // Auto-incrementing ID from database
  parcel_id: string;             // Human-readable ID (e.g., "SEA-2024-001234")
  address: string;               // Street address
  geometry: {
    type: 'Polygon';
    coordinates: number[][][];
  };                             // PostGIS geometry object (parcel boundary)
  zoning_type: ZoningType;       // Type of zoning
  lot_size_acres: number;        // Size in acres
  market_value: number;          // Estimated value in dollars
  year_built: number | null;     // Year built (can be null)
  created_at: Date;              // When record was created
}

export type ZoningType = 'residential' | 'commercial' | 'industrial' | 'mixed-use';

export interface ParcelFilters {
  min_price?: number;            // Minimum market value
  max_price?: number;            // Maximum market value
  min_size?: number;             // Minimum lot size
  max_size?: number;             // Maximum lot size
  zoning_types?: string;   
  page?: number;
  limit?: number;
}

export interface ParcelsResponse {
  parcels: Parcel[];             // Array of parcels
  total: number;                 // Total count (for pagination)
  page: number;                  // Current page
  limit: number;                 // Items per page
  totalPages: number;
}