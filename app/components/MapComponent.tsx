'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { somalilandRegions } from '../lib/mockData';

// Dynamically import map components to avoid SSR issues
const MapContainer = dynamic(() => import('react-leaflet').then((mod) => mod.MapContainer), { ssr: false }) as any;
const TileLayer = dynamic(() => import('react-leaflet').then((mod) => mod.TileLayer), { ssr: false }) as any;
const Polygon = dynamic(() => import('react-leaflet').then((mod) => mod.Polygon), { ssr: false }) as any;
const Popup = dynamic(() => import('react-leaflet').then((mod) => mod.Popup), { ssr: false }) as any;

interface MapComponentProps {
  height?: string;
  interactive?: boolean;
  showPopup?: boolean;
  highlightedRegions?: string[];
}

export default function MapComponent({
  height = '400px',
  interactive = true,
  showPopup = true,
  highlightedRegions = []
}: MapComponentProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div
        className="w-full bg-gray-100 rounded-lg flex items-center justify-center"
        style={{ height }}
      >
        <div className="text-gray-500">Loading map...</div>
      </div>
    );
  }

  // Simple rectangular bounds for each region (simplified GeoJSON)
  const getRegionBounds = (regionId: string) => {
    const region = somalilandRegions.find(r => r.id === regionId);
    if (!region) return [[9.0, 43.0], [10.0, 43.0], [10.0, 45.0], [9.0, 45.0], [9.0, 43.0]];
    const [[lat1, lng1], [lat2, lng2]] = region.bounds;
    return [[lat1, lng1], [lat2, lng1], [lat2, lng2], [lat1, lng2], [lat1, lng1]];
  };

  return (
    <div className="w-full rounded-lg overflow-hidden border border-gray-200" style={{ height }}>
      <MapContainer
        center={[9.5, 45.5]}
        zoom={7}
        style={{ height: '100%', width: '100%' }}
        zoomControl={interactive}
        scrollWheelZoom={interactive}
        dragging={interactive}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        {somalilandRegions.map((region) => {
          const isHighlighted = highlightedRegions.includes(region.id);
          const bounds = getRegionBounds(region.id);

          return (
            <Polygon
              key={region.id}
              positions={bounds}
              pathOptions={{
                fillColor: isHighlighted ? region.color : '#e5e7eb',
                fillOpacity: isHighlighted ? 0.7 : 0.3,
                color: isHighlighted ? region.color : '#9ca3af',
                weight: isHighlighted ? 3 : 2,
              }}
              eventHandlers={{
                mouseover: (e: any) => {
                  if (interactive) {
                    const layer = e.target;
                    layer.setStyle({
                      fillOpacity: 0.9,
                      weight: 4,
                    });
                  }
                },
                mouseout: (e: any) => {
                  if (interactive) {
                    const layer = e.target;
                    layer.setStyle({
                      fillOpacity: isHighlighted ? 0.7 : 0.3,
                      weight: isHighlighted ? 3 : 2,
                    });
                  }
                },
              }}
            >
              {showPopup && (
                <Popup>
                  <div className="p-2">
                    <h3 className="font-semibold text-gray-900">{region.name}</h3>
                    <div className="text-sm text-gray-600 mt-1">
                      <p>Aid Distributed: ${region.aidDistributed.toLocaleString()}</p>
                      <p>Beneficiaries: {region.beneficiaries.toLocaleString()}</p>
                    </div>
                  </div>
                </Popup>
              )}
            </Polygon>
          );
        })}
      </MapContainer>
    </div>
  );
}