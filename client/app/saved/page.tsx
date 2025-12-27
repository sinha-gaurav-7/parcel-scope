"use client";

import { useQuery } from "@tanstack/react-query";
import { getParcels } from "@/lib/api-client";
import { ParcelsResponse } from "@/types/parcel";
import { useFavorites } from "@/hooks/use-favorites";
import { FavoriteButton } from "@/components/FavoriteButton";
import { Heart } from "lucide-react";
import Link from "next/link";

export default function SavedParcelsPage() {
  const { favoriteIds } = useFavorites();

  // Fetch all parcels
  const { data, isLoading, error } = useQuery<ParcelsResponse>({
    queryKey: ["parcels"],
    queryFn: () => getParcels(),
  });

  // Filter to only show favorited parcels
  const savedParcels =
    data?.parcels.filter((parcel) => favoriteIds.includes(parcel.id)) || [];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Heart className="h-8 w-8 text-red-600 fill-current" />
            <h1 className="text-4xl font-bold text-gray-900">Saved Parcels</h1>
          </div>
          <p className="text-lg text-gray-600">
            {savedParcels.length > 0
              ? `You have ${savedParcels.length} saved ${
                  savedParcels.length === 1 ? "parcel" : "parcels"
                }`
              : "You haven't saved any parcels yet"}
          </p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your saved parcels...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-white rounded-lg shadow border p-12 text-center">
            <p className="text-red-600 mb-2">Failed to load parcels</p>
            <p className="text-sm text-gray-600">
              Please try refreshing the page
            </p>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && savedParcels.length === 0 && (
          <div className="bg-white rounded-lg shadow border p-12 text-center">
            <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              No saved parcels yet
            </h2>
            <p className="text-gray-600 mb-6">
              Start exploring parcels and save your favorites by clicking the
              heart icon
            </p>
            <Link
              href="/"
              className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Explore Parcels
            </Link>
          </div>
        )}

        {/* Saved Parcels Grid */}
        {!isLoading && !error && savedParcels.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedParcels.map((parcel) => (
              <Link key={parcel.id} href={`/parcels/${parcel.id}`}>
                <div className="bg-white rounded-lg shadow border hover:shadow-lg transition cursor-pointer">
                  {/* Card Header */}
                  <div className="p-6 border-b bg-gradient-to-br from-blue-50 to-white">
                    <div className="flex justify-between items-start mb-2">
                      <div className="text-sm text-gray-500">
                        {parcel.parcel_id}
                      </div>
                      <FavoriteButton parcelId={parcel.id} size="sm" />
                    </div>
                    <h3 className="font-semibold text-gray-900 text-lg">
                      {parcel.address}
                    </h3>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">
                          Market Value
                        </span>
                        <span className="text-lg font-bold text-blue-600">
                          ${parcel.market_value.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Lot Size</span>
                        <span className="font-medium text-gray-900">
                          {parcel.lot_size_acres} acres
                        </span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex gap-2 mt-4">
                      <span
                        className={`
                          px-2 py-1 text-xs rounded-full font-medium
                          ${
                            parcel.zoning_type === "commercial"
                              ? "bg-purple-100 text-purple-700"
                              : ""
                          }
                          ${
                            parcel.zoning_type === "residential"
                              ? "bg-blue-100 text-blue-700"
                              : ""
                          }
                          ${
                            parcel.zoning_type === "industrial"
                              ? "bg-orange-100 text-orange-700"
                              : ""
                          }
                          ${
                            parcel.zoning_type === "mixed-use"
                              ? "bg-teal-100 text-teal-700"
                              : ""
                          }
                        `}
                      >
                        {parcel.zoning_type}
                      </span>
                      {parcel.year_built && (
                        <span className="px-2 py-1 text-xs rounded-full font-medium bg-gray-100 text-gray-700">
                          {parcel.year_built}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
