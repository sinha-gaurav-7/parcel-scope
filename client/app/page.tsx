"use client";

import { useQuery } from "@tanstack/react-query";
import { getParcels } from "@/lib/api-client";
import { ParcelsResponse, Parcel } from "@/types/parcel";
import { FilterPanel } from "@/components/FilterPanel";
import { MapView } from "@/components/MapView";
import { useFilterStore } from "../store/filterStore";
import { useMemo, useState } from "react";
import Link from "next/link";
import { FavoriteButton } from "@/components/FavoriteButton";
import { useRouter } from "next/navigation";
import { Map, List } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const { minPrice, maxPrice, minSize, maxSize, zoningTypes, searchQuery } = useFilterStore();
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map'); // Toggle between views
  const [selectedParcel, setSelectedParcel] = useState<Parcel | null>(null);

  // Fetch parcels from backend
  const { data, isLoading, error } = useQuery<ParcelsResponse>({
    queryKey: ["parcels"],
    queryFn: () => getParcels(),
  });

  // Filter parcels on the frontend
  const filteredParcels = useMemo(() => {
    if (!data) return [];

    return data.parcels.filter((parcel) => {
      if (parcel.market_value < minPrice || parcel.market_value > maxPrice) {
        return false;
      }

      if (parcel.lot_size_acres < minSize || parcel.lot_size_acres > maxSize) {
        return false;
      }

      if (zoningTypes.length > 0 && !zoningTypes.includes(parcel.zoning_type)) {
        return false;
      }

      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesAddress = parcel.address.toLowerCase().includes(query);
        const matchesParcelId = parcel.parcel_id.toLowerCase().includes(query);

        if (!matchesAddress && !matchesParcelId) {
          return false;
        }
      }

      return true;
    });
  }, [data, minPrice, maxPrice, minSize, maxSize, zoningTypes, searchQuery]);

  const handleParcelClick = (parcel: Parcel) => {
    setSelectedParcel(parcel);
  };

  const handleViewDetails = () => {
    if (selectedParcel) {
      router.push(`/parcels/${selectedParcel.id}`);
    }
  };

  return (
    <div className="flex h-[calc(100vh-64px)]">
      {/* Filter Panel */}
      <FilterPanel />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* View Toggle Header */}
        <div className="bg-white border-b px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {searchQuery ? `Search: "${searchQuery}"` : 'Explore Seattle Parcels'}
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              {filteredParcels.length} {filteredParcels.length === 1 ? 'parcel' : 'parcels'} found
            </p>
          </div>

          {/* View Mode Toggle */}
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('map')}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg transition
                ${viewMode === 'map' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}
              `}
            >
              <Map className="h-4 w-4" />
              <span className="font-medium">Map</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg transition
                ${viewMode === 'list' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}
              `}
            >
              <List className="h-4 w-4" />
              <span className="font-medium">List</span>
            </button>
          </div>
        </div>

        {/* Content Area */}
        {viewMode === 'map' ? (
          // MAP VIEW
          <div className="flex-1 relative">
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-50 z-10">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading map...</p>
                </div>
              </div>
            )}

            {error && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-50 z-10">
                <div className="text-center">
                  <p className="text-red-600 mb-2">Failed to load parcels</p>
                  <p className="text-sm text-gray-600">Please check backend connection</p>
                </div>
              </div>
            )}

            {data && filteredParcels.length > 0 && (
              <MapView parcels={filteredParcels} onParcelClick={handleParcelClick} />
            )}

            {data && filteredParcels.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
                <div className="text-center">
                  <p className="text-gray-600 mb-2">No parcels match your filters</p>
                  <p className="text-sm text-gray-500">Try adjusting your criteria</p>
                </div>
              </div>
            )}

            {/* Selected Parcel Info Panel */}
            {selectedParcel && (
              <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-xl p-6 w-96 z-20">
                <button
                  onClick={() => setSelectedParcel(null)}
                  className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
                
                <div className="mb-4">
                  <div className="text-sm text-gray-500 mb-1">{selectedParcel.parcel_id}</div>
                  <h3 className="text-lg font-semibold text-gray-900">{selectedParcel.address}</h3>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Market Value</span>
                    <span className="text-sm font-semibold text-blue-600">
                      ${selectedParcel.market_value.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Lot Size</span>
                    <span className="text-sm font-semibold">
                      {selectedParcel.lot_size_acres} acres
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Zoning</span>
                    <span
                      className={`
                        px-2 py-1 text-xs rounded-full font-medium
                        ${selectedParcel.zoning_type === 'commercial' ? 'bg-purple-100 text-purple-700' : ''}
                        ${selectedParcel.zoning_type === 'residential' ? 'bg-blue-100 text-blue-700' : ''}
                        ${selectedParcel.zoning_type === 'industrial' ? 'bg-orange-100 text-orange-700' : ''}
                        ${selectedParcel.zoning_type === 'mixed-use' ? 'bg-teal-100 text-teal-700' : ''}
                      `}
                    >
                      {selectedParcel.zoning_type}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleViewDetails}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
                >
                  View Full Details
                </button>
              </div>
            )}
          </div>
        ) : (
          // LIST VIEW
          <div className="flex-1 overflow-y-auto bg-gray-50">
            <div className="container mx-auto px-6 py-8">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow p-6 border">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {isLoading ? "..." : filteredParcels.length}
                  </div>
                  <div className="text-sm text-gray-600">
                    {searchQuery ? "Results Found" : "Filtered Parcels"}
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6 border">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {isLoading
                      ? "..."
                      : filteredParcels.length > 0
                      ? `$${(
                          filteredParcels.reduce((sum, p) => sum + p.market_value, 0) / 1000000
                        ).toFixed(1)}M`
                      : "$0"}
                  </div>
                  <div className="text-sm text-gray-600">Total Market Value</div>
                </div>

                <div className="bg-white rounded-lg shadow p-6 border">
                  <div className="text-3xl font-bold text-purple-600 mb-2">
                    {isLoading
                      ? "..."
                      : filteredParcels.length > 0
                      ? filteredParcels.reduce((sum, p) => sum + p.lot_size_acres, 0).toFixed(1)
                      : "0"}
                  </div>
                  <div className="text-sm text-gray-600">Total Acres</div>
                </div>
              </div>

              {/* Parcels List */}
              <div className="bg-white rounded-lg shadow border">
                <div className="border-b px-6 py-4">
                  <h2 className="text-xl font-semibold text-gray-900">Available Parcels</h2>
                </div>

                <div className="p-6">
                  {isLoading && (
                    <div className="text-center py-12 text-gray-600">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                      Loading parcels...
                    </div>
                  )}

                  {error && (
                    <div className="text-center py-12">
                      <div className="text-red-600 mb-2">Error loading parcels</div>
                      <div className="text-sm text-gray-600">Please check backend connection</div>
                    </div>
                  )}

                  {data && filteredParcels.length === 0 && (
                    <div className="text-center py-12">
                      <div className="text-gray-600 mb-2">
                        {searchQuery
                          ? `No parcels found for "${searchQuery}"`
                          : "No parcels match your filters"}
                      </div>
                      <div className="text-sm text-gray-500">
                        Try adjusting your search or filter criteria
                      </div>
                    </div>
                  )}

                  {data && filteredParcels.length > 0 && (
                    <div className="space-y-4">
                      {filteredParcels.map((parcel) => (
                        <Link key={parcel.id} href={`/parcels/${parcel.id}`}>
                          <div className="border rounded-lg p-4 hover:shadow-md transition cursor-pointer hover:border-blue-300">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <div className="text-sm text-gray-500 mb-1">{parcel.parcel_id}</div>
                                <div className="font-semibold text-gray-900">{parcel.address}</div>
                              </div>
                              <div className="flex items-start gap-3">
                                <div className="text-right">
                                  <div className="text-lg font-bold text-blue-600">
                                    ${parcel.market_value.toLocaleString()}
                                  </div>
                                  <div className="text-sm text-gray-500">
                                    {parcel.lot_size_acres} acres
                                  </div>
                                </div>
                                <FavoriteButton parcelId={parcel.id} size="sm" />
                              </div>
                            </div>
                            <div className="flex gap-2 mt-3">
                              <span
                                className={`
                                  px-2 py-1 text-xs rounded-full font-medium
                                  ${parcel.zoning_type === "commercial" ? "bg-purple-100 text-purple-700" : ""}
                                  ${parcel.zoning_type === "residential" ? "bg-blue-100 text-blue-700" : ""}
                                  ${parcel.zoning_type === "industrial" ? "bg-orange-100 text-orange-700" : ""}
                                  ${parcel.zoning_type === "mixed-use" ? "bg-teal-100 text-teal-700" : ""}
                                `}
                              >
                                {parcel.zoning_type}
                              </span>
                              {parcel.year_built && (
                                <span className="px-2 py-1 text-xs rounded-full font-medium bg-gray-100 text-gray-700">
                                  Built {parcel.year_built}
                                </span>
                              )}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}