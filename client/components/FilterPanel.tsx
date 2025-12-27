"use client";

import { useFilterStore } from "../store/filterStore";
import { X, DollarSign, Maximize2 } from "lucide-react";
import { ZoningType } from "@/types/parcel";

export function FilterPanel() {
  const {
    minPrice,
    maxPrice,
    minSize,
    maxSize,
    zoningTypes,
    searchQuery,
    setMinPrice,
    setMaxPrice,
    setMinSize,
    setMaxSize,
    setZoningTypes,
    setSearchQuery,
    clearFilters,
  } = useFilterStore();

  const handleZoningToggle = (type: ZoningType) => {
    if (zoningTypes.includes(type)) {
      // Remove if already selected
      setZoningTypes(zoningTypes.filter((t) => t !== type));
    } else {
      // Add if not selected
      setZoningTypes([...zoningTypes, type]);
    }
  };

  const hasActiveFilters =
    minPrice > 0 ||
    maxPrice < 2000000 ||
    minSize > 0 ||
    maxSize < 10 ||
    zoningTypes.length > 0;

  return (
    <div className="w-80 bg-white border-r h-full overflow-y-auto">
      {/* Header */}
      <div className="p-6 border-b">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Clear all
            </button>
          )}
        </div>
        <p className="text-sm text-gray-600">Refine your parcel search</p>
      </div>

      {/* Filter Sections */}
      <div className="p-6 space-y-6">
        {/* Price Range Filter */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <DollarSign className="h-4 w-4 text-gray-500" />
            <label className="text-sm font-medium text-gray-900">
              Price Range
            </label>
          </div>

          <div className="space-y-3">
            {/* Min Price */}
            <div>
              <label className="text-xs text-gray-600 mb-1 block">
                Minimum
              </label>
              <input
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(Number(e.target.value))}
                placeholder="Min price"
                className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Max Price */}
            <div>
              <label className="text-xs text-gray-600 mb-1 block">
                Maximum
              </label>
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                placeholder="Max price"
                className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Price Range Display */}
          <div className="mt-2 text-xs text-gray-600">
            ${minPrice.toLocaleString()} - ${maxPrice.toLocaleString()}
          </div>
        </div>

        {/* Lot Size Filter */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Maximize2 className="h-4 w-4 text-gray-500" />
            <label className="text-sm font-medium text-gray-900">
              Lot Size (acres)
            </label>
          </div>

          <div className="space-y-3">
            {/* Min Size */}
            <div>
              <label className="text-xs text-gray-600 mb-1 block">
                Minimum
              </label>
              <input
                type="number"
                value={minSize}
                onChange={(e) => setMinSize(Number(e.target.value))}
                placeholder="Min size"
                step="0.1"
                className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Max Size */}
            <div>
              <label className="text-xs text-gray-600 mb-1 block">
                Maximum
              </label>
              <input
                type="number"
                value={maxSize}
                onChange={(e) => setMaxSize(Number(e.target.value))}
                placeholder="Max size"
                step="0.1"
                className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Size Range Display */}
          <div className="mt-2 text-xs text-gray-600">
            {minSize} - {maxSize} acres
          </div>
        </div>

        {/* Zoning Type Filter */}
        <div>
          <label className="text-sm font-medium text-gray-900 mb-3 block">
            Zoning Type
          </label>

          <div className="space-y-2">
            {/* Residential */}
            <label className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition">
              <input
                type="checkbox"
                checked={zoningTypes.includes("residential")}
                onChange={() => handleZoningToggle("residential")}
                className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-sm text-gray-700">Residential</span>
              </div>
            </label>

            {/* Commercial */}
            <label className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition">
              <input
                type="checkbox"
                checked={zoningTypes.includes("commercial")}
                onChange={() => handleZoningToggle("commercial")}
                className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                <span className="text-sm text-gray-700">Commercial</span>
              </div>
            </label>

            {/* Industrial */}
            <label className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition">
              <input
                type="checkbox"
                checked={zoningTypes.includes("industrial")}
                onChange={() => handleZoningToggle("industrial")}
                className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                <span className="text-sm text-gray-700">Industrial</span>
              </div>
            </label>

            {/* Mixed-use */}
            <label className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition">
              <input
                type="checkbox"
                checked={zoningTypes.includes("mixed-use")}
                onChange={() => handleZoningToggle("mixed-use")}
                className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-teal-500"></div>
                <span className="text-sm text-gray-700">Mixed-use</span>
              </div>
            </label>
          </div>
        </div>

        {/* Active Filters Summary */}
        {hasActiveFilters && (
          <div className="pt-4 border-t">
            <div className="text-xs font-medium text-gray-700 mb-2">
              Active Filters:
            </div>
            <div className="flex flex-wrap gap-2">
              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
                  Search: `{searchQuery}
                  <button onClick={() => setSearchQuery("")}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}

              {minPrice > 0 && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                  Min: ${minPrice.toLocaleString()}
                  <button onClick={() => setMinPrice(0)}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {maxPrice < 2000000 && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                  Max: ${maxPrice.toLocaleString()}
                  <button onClick={() => setMaxPrice(2000000)}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {zoningTypes.map((type) => (
                <span
                  key={type}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                >
                  {type}
                  <button onClick={() => handleZoningToggle(type)}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
