"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Navigation } from "lucide-react";

// Fix for default marker icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

interface MapPickerProps {
  onLocationSelect: (lat: number, lng: number) => void;
  initialLat?: number;
  initialLng?: number;
}

// 1. New Helper: Triggers location fetch on load
function AutoLocate() {
  const map = useMap();
  useEffect(() => {
    map.locate({ setView: true, maxZoom: 16 });
  }, [map]);
  return null;
}

function LocationMarker({ onLocationSelect }: { onLocationSelect: (lat: number, lng: number) => void }) {
  const [position, setPosition] = useState<L.LatLng | null>(null);
  const map = useMap();

  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      onLocationSelect(e.latlng.lat, e.latlng.lng);
    },
    locationfound(e) {
      setPosition(e.latlng);
      onLocationSelect(e.latlng.lat, e.latlng.lng);
      map.flyTo(e.latlng, 16); // Zoom in closer when found
    },
    locationerror() {
      console.warn("Location access denied.");
    }
  });

  return position === null ? null : <Marker position={position} />;
}

function LocateButton() {
  const map = useMap();
  const [loading, setLoading] = useState(false);

  const handleLocate = () => {
    setLoading(true);
    map.locate({ setView: true, maxZoom: 16 });
    map.once("locationfound", () => setLoading(false));
    map.once("locationerror", () => setLoading(false));
  };

  return (
    <div className="leaflet-top leaflet-right !mt-20 !mr-3" style={{ zIndex: 1000 }}>
      <div className="leaflet-control">
        <button
          onClick={handleLocate}
          type="button"
          className="bg-white p-2 rounded-md shadow-md border-2 border-black/20 hover:bg-gray-100 transition-colors"
        >
          <Navigation className={`w-5 h-5 ${loading ? 'animate-pulse text-blue-500' : 'text-gray-700'}`} />
        </button>
      </div>
    </div>
  );
}

export function MapPicker({ onLocationSelect, initialLat = 27.7172, initialLng = 85.324 }: MapPickerProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full h-[400px] bg-gray-100 rounded-lg animate-pulse" />;

  return (
    <div className="relative w-full h-[400px] rounded-lg overflow-hidden border border-gray-300">
      <MapContainer
        center={[initialLat, initialLng]}
        zoom={13}
        className="w-full h-full"
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <AutoLocate />
        <LocationMarker onLocationSelect={onLocationSelect} />
        <LocateButton />
      </MapContainer>
    </div>
  );
}