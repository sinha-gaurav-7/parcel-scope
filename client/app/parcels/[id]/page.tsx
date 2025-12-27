"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { getParcelById } from "@/lib/api-client";
import { ParcelDetail } from "../../../types/parcel";
import {
  ArrowLeft,
  MapPin,
  DollarSign,
  Maximize2,
  Calendar,
  TrendingUp,
} from "lucide-react";
import { FavoriteButton } from "@/components/FavoriteButton";

export default function ParcelDetailPage() {
  const params = useParams();
  const router = useRouter();
  const parcelId = Number(params.id);

  // Fetch parcel details
  const {
    data: parcel,
    isLoading,
    error,
  } = useQuery<ParcelDetail>({
    queryKey: ["parcel", parcelId],
    queryFn: () => getParcelById(parcelId),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading parcel details...</p>
        </div>
      </div>
    );
  }

  if (error || !parcel) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Failed to load parcel details</p>
          <button
            onClick={() => router.push("/")}
            className="text-blue-600 hover:text-blue-700"
          >
            ← Back to parcels
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to parcels
        </button>

        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-start">
            <div>
              <div className="text-sm text-gray-500 mb-2">
                {parcel.parcel_id}
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {parcel.address}
              </h1>
              <div className="flex items-center gap-2">
                <span
                  className={`
                    px-3 py-1 text-sm rounded-full font-medium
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
                  <span className="px-3 py-1 text-sm rounded-full font-medium bg-gray-100 text-gray-700">
                    Built {parcel.year_built}
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="text-right">
                <div className="text-sm text-gray-500 mb-1">Market Value</div>
                <div className="text-3xl font-bold text-blue-600">
                  ${parcel.market_value.toLocaleString()}
                </div>
              </div>
              {/* Favorite Button */}
              <FavoriteButton parcelId={parcel.id} size="lg" showLabel />
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Key Stats */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Property Details
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Maximize2 className="h-5 w-5 text-gray-400 mt-1" />
                  <div>
                    <div className="text-sm text-gray-600">Lot Size</div>
                    <div className="font-semibold text-gray-900">
                      {parcel.lot_size_acres} acres
                    </div>
                    <div className="text-xs text-gray-500">
                      {parcel.details.lot_dimensions}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <DollarSign className="h-5 w-5 text-gray-400 mt-1" />
                  <div>
                    <div className="text-sm text-gray-600">Price per Acre</div>
                    <div className="font-semibold text-gray-900">
                      $
                      {Math.round(
                        parcel.market_value / parcel.lot_size_acres
                      ).toLocaleString()}
                    </div>
                  </div>
                </div>

                {parcel.year_built && (
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-gray-400 mt-1" />
                    <div>
                      <div className="text-sm text-gray-600">Year Built</div>
                      <div className="font-semibold text-gray-900">
                        {parcel.year_built}
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date().getFullYear() - parcel.year_built} years old
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 text-gray-400 mt-1" />
                  <div>
                    <div className="text-sm text-gray-600">
                      Development Potential
                    </div>
                    <div className="font-semibold text-gray-900">
                      {parcel.details.development_potential_score}/10
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{
                          width: `${
                            parcel.details.development_potential_score * 10
                          }%`,
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Nearby Landmarks */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Nearby Landmarks
              </h2>
              <div className="space-y-3">
                {parcel.details.nearby_landmarks.map((landmark, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-700">
                        {landmark.name}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {landmark.distance} mi
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Detailed Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Zoning Information */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Zoning Information
              </h2>
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Zoning Type</div>
                  <div className="font-semibold text-gray-900">
                    {parcel.zoning_type}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Description</div>
                  <div className="text-gray-700">
                    {parcel.details.zoning_description}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Lot Coverage</div>
                  <div className="text-gray-700">
                    {parcel.details.lot_coverage}
                  </div>
                </div>
              </div>
            </div>

            {/* Price History */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Price History
              </h2>
              <div className="space-y-2">
                {parcel.details.price_history.map((entry) => (
                  <div
                    key={entry.year}
                    className="flex justify-between items-center py-2 border-b last:border-b-0"
                  >
                    <span className="text-sm text-gray-600">{entry.year}</span>
                    <span className="font-semibold text-gray-900">
                      ${entry.value.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              {/* Growth Calculation */}
              <div className="mt-4 pt-4 border-t">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">5-Year Growth</span>
                  <span className="font-semibold text-green-600">
                    +
                    {Math.round(
                      ((parcel.details.price_history[
                        parcel.details.price_history.length - 1
                      ].value -
                        parcel.details.price_history[0].value) /
                        parcel.details.price_history[0].value) *
                        100
                    )}
                    %
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
