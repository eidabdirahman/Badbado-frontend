/// <reference types="@types/google.maps" />

'use client';

import { useEffect, useState, useRef } from 'react';
import { Loader2 } from 'lucide-react';
import { apiService } from '../lib/api';

interface MapArea {
  latitude: number;
  longitude: number;
  status: string;
  aid_type: string;
  area_name: string;
  last_updated: string;
  images: string[];
}

interface MapComponentProps {
  height?: string;
}

export default function MapComponent({ height = '400px' }: MapComponentProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const googleMapRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [mapData, setMapData] = useState<MapArea[]>([]);

  useEffect(() => {
    loadGoogleMaps();

    // Cleanup function
    return () => {
      if (markersRef.current.length > 0) {
        markersRef.current.forEach(marker => marker.setMap(null));
        markersRef.current = [];
      }
    };
  }, []);

  const loadGoogleMaps = async () => {
    try {
      const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

      if (!apiKey) {
        setError('Google Maps API key not configured');
        setLoading(false);
        return;
      }

      // Check if Google Maps is already loaded
      if (window.google && window.google.maps) {
        await loadMapData();
        initializeMap();
        return;
      }

      // Check if script is already being loaded
      const existingScript = document.querySelector('script[src*="maps.googleapis.com"]');
      if (existingScript) {
        // Wait for it to load
        existingScript.addEventListener('load', async () => {
          await loadMapData();
          initializeMap();
        });
        existingScript.addEventListener('error', () => {
          setError('Failed to load Google Maps');
          setLoading(false);
        });
        return;
      }

      // Load Google Maps script
      await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
        script.async = true;
        script.defer = true;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });

      // Load map data
      await loadMapData();

      // Initialize map
      initializeMap();
    } catch (err) {
      console.error('Failed to load Google Maps:', err);
      setError('Failed to load map');
      setLoading(false);
    }
  };

  const loadMapData = async () => {
    try {
      const response = await apiService.getMapAreas();
      if (response.success && response.data) {
        setMapData(response.data);
      }
    } catch (err) {
      console.error('Failed to load map data:', err);
    }
  };

  const initializeMap = () => {
    if (!mapRef.current || !window.google) return;

    // Default center on Somaliland
    const center = { lat: 9.5, lng: 45.5 };

    googleMapRef.current = new google.maps.Map(mapRef.current, {
      zoom: 7,
      center,
      mapTypeId: google.maps.MapTypeId.ROADMAP,
      styles: [
        {
          featureType: 'all',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#6c7b8b' }]
        }
      ]
    });

    // Add markers
    addMarkers();

    setLoading(false);
  };

  const addMarkers = () => {
    if (!googleMapRef.current) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.setMap(null));
    markersRef.current = [];

    mapData.forEach(area => {
      const markerColor = getMarkerColor(area.status);

      const marker = new google.maps.Marker({
        position: { lat: area.latitude, lng: area.longitude },
        map: googleMapRef.current,
        title: area.area_name,
        icon: {
          url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="${markerColor}"/>
            </svg>
          `)}`,
          scaledSize: new google.maps.Size(32, 32),
          anchor: new google.maps.Point(16, 32)
        }
      });

      // Add info window
      const infoWindow = new google.maps.InfoWindow({
        content: createInfoWindowContent(area)
      });

      marker.addListener('click', () => {
        infoWindow.open(googleMapRef.current, marker);
      });

      markersRef.current.push(marker);
    });
  };

  const getMarkerColor = (status: string): string => {
    switch (status) {
      case 'delivered':
        return '#10b981'; // Green
      case 'verified':
        return '#f59e0b'; // Yellow
      case 'reported':
      default:
        return '#ef4444'; // Red
    }
  };

  const createInfoWindowContent = (area: MapArea): string => {
    const statusText = area.status === 'delivered' ? 'Aid Delivered' :
                      area.status === 'verified' ? 'Verified (Not Delivered)' :
                      'Reported (Pending)';

    const lastUpdated = new Date(area.last_updated).toLocaleDateString();

    let content = `
      <div style="max-width: 250px; font-family: Arial, sans-serif;">
        <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: bold; color: #1f2937;">
          ${area.area_name}
        </h3>
        <div style="font-size: 14px; color: #6b7280;">
          <p style="margin: 4px 0;"><strong>Status:</strong> ${statusText}</p>
          <p style="margin: 4px 0;"><strong>Type:</strong> ${area.aid_type}</p>
          <p style="margin: 4px 0;"><strong>Last Updated:</strong> ${lastUpdated}</p>
        </div>
    `;

    if (area.images.length > 0) {
      content += `
        <div style="margin-top: 8px;">
          <p style="margin: 4px 0; font-weight: bold;">Images:</p>
          <img src="${area.images[0]}" alt="Area image" style="width: 100%; max-width: 200px; height: auto; border-radius: 4px;" />
        </div>
      `;
    }

    content += '</div>';
    return content;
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
    <div
      ref={mapRef}
      className="w-full rounded-lg overflow-hidden border border-gray-200"
      style={{ height }}
    />
  );
}