"use client";

import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import { Parcel } from "@/types/parcel";

interface MapViewProps {
  parcels: Parcel[];
  onParcelClick?: (parcel: Parcel) => void;
}

export function MapView({ parcels, onParcelClick }: MapViewProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const popup = useRef<maplibregl.Popup | null>(null); // ← Store popup reference

  useEffect(() => {
    if (!mapContainer.current) return;
    if (map.current) return;

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
      center: [-122.3421, 47.6562], // Center of Seattle
      zoom: 11,
    });

    map.current.addControl(new maplibregl.NavigationControl(), "top-right");

    console.log("🗺️ Map initialized");
  }, []);

  useEffect(() => {
    if (!map.current || parcels.length === 0) return;

    const setupMap = () => {
      if (!map.current) return;

      console.log("🗺️ Adding parcels to map:", parcels.length);

      const geojson: GeoJSON.FeatureCollection = {
        type: "FeatureCollection",
        features: parcels.map((parcel) => ({
          type: "Feature",
          properties: {
            id: parcel.id,
            parcel_id: parcel.parcel_id,
            address: parcel.address,
            zoning_type: parcel.zoning_type,
            market_value: parcel.market_value,
            lot_size_acres: parcel.lot_size_acres,
          },
          geometry: parcel.geometry,
        })),
      };

      if (map.current.getSource("parcels")) {
        (map.current.getSource("parcels") as maplibregl.GeoJSONSource).setData(
          geojson
        );
      } else {
        map.current.addSource("parcels", {
          type: "geojson",
          data: geojson,
        });

        // Add fill layer
        map.current.addLayer({
          id: "parcels-fill",
          type: "fill",
          source: "parcels",
          paint: {
            "fill-color": [
              "match",
              ["get", "zoning_type"],
              "residential",
              "#3b82f6",
              "commercial",
              "#a855f7",
              "industrial",
              "#f97316",
              "mixed-use",
              "#14b8a6",
              "#6b7280",
            ],
            "fill-opacity": 0.3,
          },
        });

        // Add border layer
        map.current.addLayer({
          id: "parcels-border",
          type: "line",
          source: "parcels",
          paint: {
            "line-color": [
              "match",
              ["get", "zoning_type"],
              "residential",
              "#3b82f6",
              "commercial",
              "#a855f7",
              "industrial",
              "#f97316",
              "mixed-use",
              "#14b8a6",
              "#6b7280",
            ],
            "line-width": 2,
            "line-opacity": 0.8,
          },
        });

        map.current.on("mousemove", "parcels-fill", (e) => {
          if (!map.current) return;
          map.current.getCanvas().style.cursor = "pointer";

          // Remove existing popup
          if (popup.current) {
            popup.current.remove();
          }

          if (e.features && e.features[0]) {
            const feature = e.features[0];
            const props = feature.properties;

            // Create new popup
            popup.current = new maplibregl.Popup({
              closeButton: false,
              closeOnClick: false,
            })
              .setLngLat(e.lngLat)
              .setHTML(
                `
                <div class="p-2">
                  <div class="font-semibold text-sm">${props?.address}</div>
                  <div class="text-xs text-gray-600">${props?.parcel_id}</div>
                  <div class="text-xs mt-1">
                    <strong>$${Number(
                      props?.market_value
                    ).toLocaleString()}</strong>
                    <span class="text-gray-600"> • ${
                      props?.lot_size_acres
                    } acres</span>
                  </div>
                </div>
              `
              )
              .addTo(map.current);
          }
        });

        map.current.on("mouseleave", "parcels-fill", () => {
          if (!map.current) return;
          map.current.getCanvas().style.cursor = "";

          // Remove popup when mouse leaves
          if (popup.current) {
            popup.current.remove();
            popup.current = null;
          }
        });

        // Handle click
        map.current.on("click", "parcels-fill", (e) => {
          if (e.features && e.features[0] && onParcelClick) {
            const feature = e.features[0];
            const parcelId = feature.properties?.id;
            const clickedParcel = parcels.find((p) => p.id === parcelId);
            if (clickedParcel) {
              onParcelClick(clickedParcel);
            }
          }
        });
      }

      console.log("✅ Parcels added to map");
    };

    if (map.current.loaded()) {
      setupMap();
    } else {
      map.current.once("load", setupMap);
    }
  }, [parcels, onParcelClick]);

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainer} className="w-full h-full" />

      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-4">
        <div className="text-sm font-semibold mb-2">Zoning Types</div>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span>Residential</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-500 rounded"></div>
            <span>Commercial</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-500 rounded"></div>
            <span>Industrial</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-teal-500 rounded"></div>
            <span>Mixed-use</span>
          </div>
        </div>
      </div>

      {/* Parcel Count */}
      <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg px-4 py-2">
        <div className="text-sm">
          <span className="font-semibold">{parcels.length}</span> parcels
          visible
        </div>
      </div>
    </div>
  );
}
