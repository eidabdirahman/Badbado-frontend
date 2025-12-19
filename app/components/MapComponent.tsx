'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { LatLngBounds, LatLng, Icon } from 'leaflet';
import { Loader2 } from 'lucide-react';
import { apiService } from '../lib/api';
import { publicMapData } from '../lib/data';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
delete (Icon.Default.prototype as any)._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapArea {
  region: string;
  district: string | null;
  village: string | null;
  lat: number;
  lng: number;
  aidStatus: string;
  comment: string;
  lastUpdated: string;
  reporterName?: string;
}

interface MapComponentProps {
  height?: string;
  userRole?: string;
  assignedRegion?: string;
  refreshTrigger?: number;
  onAidIntentionSubmit?: (area: MapArea) => void;
  isPublic?: boolean;
}

// Somaliland bounds and settings
const SOMALILAND_CENTER: [number, number] = [9.5, 46.5];
const SOMALILAND_BOUNDS: LatLngBounds = new LatLngBounds(
  new LatLng(7.5, 42.5), // South-West
  new LatLng(11.5, 49.0)  // North-East
);

const DEFAULT_ZOOM = 6;
const MIN_ZOOM = 6;
const MAX_ZOOM = 10;

function MapController({ userRole, assignedRegion }: { userRole?: string; assignedRegion?: string }) {
  const map = useMap();

  useEffect(() => {
    // Set bounds and restrict movement
    map.setMaxBounds(SOMALILAND_BOUNDS);
    map.options.maxBoundsViscosity = 1.0;

    // Set zoom limits
    map.setMinZoom(MIN_ZOOM);
    map.setMaxZoom(MAX_ZOOM);

    // Adjust view based on role
    if (userRole === 'field_officer' && assignedRegion) {
      const regionCenters: { [key: string]: [number, number] } = {
        'Maroodi Jeex': [9.5, 45.5],
        'Togdheer': [9.0, 45.5],
        'Awdal': [10.0, 43.0],
        'Sanaag': [10.5, 47.5],
        'Sool': [8.5, 47.0],
        'Sahil': [9.5, 48.5]
      };

      const center = regionCenters[assignedRegion] || SOMALILAND_CENTER;
      map.setView(center, 8);
    } else {
      map.setView(SOMALILAND_CENTER, DEFAULT_ZOOM);
    }
  }, [map, userRole, assignedRegion]);

  return null;
}

export default function MapComponent({ height = '400px', userRole, assignedRegion, refreshTrigger, onAidIntentionSubmit, isPublic = false }: MapComponentProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [mapData, setMapData] = useState<MapArea[]>([]);

  useEffect(() => {
    loadMapData();
  }, [refreshTrigger]); // Re-fetch when refreshTrigger changes

  const loadMapData = async () => {
    try {
      setLoading(true);
      if (isPublic) {
        // Use sample data for public view
        setMapData(publicMapData);
      } else {
        console.log('MapComponent: Fetching map data...');
        const response = await apiService.getMapAreas();
        if (response.success && response.data) {
          console.log('MapComponent: Received map data:', response.data.length, 'items');
          response.data.forEach((item, index) => {
            console.log(`MapComponent: Item ${index}: ${item.aidType} in ${item.region} - Status: ${item.status}`);
          });
          setMapData(response.data);
        } else {
          console.log('MapComponent: No data received or API error');
        }
      }
    } catch (err) {
      console.error('MapComponent: Failed to load map data:', err);
      setError('Failed to load map data');
    } finally {
      setLoading(false);
    }
  };

  const getMarkerIcon = (status: string) => {
    const color = getMarkerColor(status);
    return new Icon({
      iconUrl: `data:image/svg+xml;base64,${btoa(`
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="${color}"/>
        </svg>
      `)}`,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32]
    });
  };

  const getMarkerColor = (aidStatus: string): string => {
    switch (aidStatus) {
      case 'NEEDS_HELP':
        return '#ef4444'; // Red
      case 'PARTIALLY_AIDED':
        return '#f97316'; // Orange
      case 'AID_IN_PROGRESS':
        return '#f59e0b'; // Yellow
      case 'NORMAL':
        return '#10b981'; // Green
      default:
        return '#ef4444'; // Red
    }
  };

  const getStatusBadgeColor = (aidStatus: string): string => {
    switch (aidStatus) {
      case 'NEEDS_HELP': return '#ef4444';
      case 'PARTIALLY_AIDED': return '#f97316';
      case 'AID_IN_PROGRESS': return '#f59e0b';
      case 'NORMAL': return '#10b981';
      default: return '#ef4444';
    }
  };

  if (loading) {
    return (
      <div
        className="w-full bg-gray-100 rounded-lg flex items-center justify-center"
        style={{ height }}
      >
        <div className="flex items-center space-x-2">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span className="text-gray-500">Loading map...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="w-full bg-gray-100 rounded-lg flex items-center justify-center"
        style={{ height }}
      >
        <div className="text-center">
          <div className="text-red-500 mb-2">⚠️</div>
          <div className="text-gray-500 text-sm">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Legend */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Aid Status Legend</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#ef4444' }}></div>
            <span className="text-sm text-gray-700">🔴 Needs Help</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#f97316' }}></div>
            <span className="text-sm text-gray-700">🟠 Partially Aided</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#f59e0b' }}></div>
            <span className="text-sm text-gray-700">🟡 Aid In Progress</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#10b981' }}></div>
            <span className="text-sm text-gray-700">🟢 Fully Aided</span>
          </div>
        </div>
      </div>

      {/* Map */}
      <div
        className="w-full rounded-lg overflow-hidden border border-gray-200"
        style={{ height }}
      >
        <MapContainer
          center={SOMALILAND_CENTER}
          zoom={DEFAULT_ZOOM}
          style={{ height: '100%', width: '100%' }}
          maxBounds={SOMALILAND_BOUNDS}
          maxBoundsViscosity={1.0}
          minZoom={MIN_ZOOM}
          maxZoom={MAX_ZOOM}
        >
          <MapController userRole={userRole} assignedRegion={assignedRegion} />

          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {mapData.map((area, index) => (
            <Marker
              key={index}
              position={[area.lat, area.lng]}
              icon={getMarkerIcon(area.aidStatus)}
            >
              <Popup>
                <div style={{ maxWidth: '280px', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', lineHeight: '1.4' }}>
                  <h3 style={{ margin: '0 0 12px 0', fontSize: '16px', fontWeight: '600', color: '#111827' }}>
                    {area.region}{area.district ? ` – ${area.district}` : ''}
                  </h3>
                  <div style={{ fontSize: '14px', color: '#374151' }}>
                    <div style={{ marginBottom: '8px' }}>
                      <strong style={{ color: '#111827' }}>Current Status:</strong>
                      <span style={{
                        display: 'inline-block',
                        padding: '2px 8px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        fontWeight: '500',
                        backgroundColor: getStatusBadgeColor(area.aidStatus),
                        color: 'white',
                        marginLeft: '4px'
                      }}>
                        {area.aidStatus.replace('_', ' ')}
                      </span>
                    </div>
                    {area.comment && (
                      <div style={{ marginBottom: '8px' }}>
                        <strong style={{ color: '#111827' }}>Aid Summary:</strong> {area.comment}
                      </div>
                    )}
                    {userRole === 'ngo' && onAidIntentionSubmit && area.aidStatus !== 'FULLY_AIDED' && area.aidStatus !== 'AID_IN_PROGRESS' && (
                      <div style={{ marginTop: '12px', textAlign: 'center' }}>
                        <button
                          onClick={() => onAidIntentionSubmit(area)}
                          style={{
                            backgroundColor: '#3b82f6',
                            color: 'white',
                            padding: '6px 12px',
                            borderRadius: '6px',
                            border: 'none',
                            fontSize: '12px',
                            fontWeight: '500',
                            cursor: 'pointer'
                          }}
                        >
                          Submit Aid Intention
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {mapData.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-4xl mb-4">🗺️</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No reports available on map</h3>
            <p className="text-gray-500">Aid distribution data will appear here once reports are submitted.</p>
          </div>
        </div>
      )}
    </div>
  );
}