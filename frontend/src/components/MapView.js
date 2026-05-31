import React, { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from "react-leaflet";
import L from "leaflet";

// Fix default marker icons for webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Custom icons
const createIcon = (color, emoji) =>
  L.divIcon({
    html: `<div style="background:${color};width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;border:2px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.4)">${emoji}</div>`,
    className: "",
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16],
  });

const icons = {
  accident:  createIcon("#DC2626", "🚨"),
  hospital:  createIcon("#1D4ED8", "🏥"),
  police:    createIcon("#1E40AF", "👮"),
  ambulance: createIcon("#16A34A", "🚑"),
  user:      createIcon("#7C3AED", "📍"),
};

function RecenterMap({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

export default function MapView({
  center = [20.5937, 78.9629],
  zoom = 13,
  markers = [],
  userLocation = null,
  height = "400px",
  showRadius = false,
  radiusMeters = 5000,
}) {
  return (
    <div style={{ height }} className="rounded-xl overflow-hidden border border-slate-600">
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <RecenterMap center={center} />

        {/* User location */}
        {userLocation && (
          <>
            <Marker position={[userLocation.lat, userLocation.lng]} icon={icons.user}>
              <Popup>
                <div className="text-sm font-semibold">Your Location</div>
              </Popup>
            </Marker>
            {showRadius && (
              <Circle
                center={[userLocation.lat, userLocation.lng]}
                radius={radiusMeters}
                pathOptions={{ color: "#7C3AED", fillColor: "#7C3AED", fillOpacity: 0.05 }}
              />
            )}
          </>
        )}

        {/* Service / accident markers */}
        {markers.map((marker, idx) => (
          <Marker
            key={idx}
            position={[marker.lat, marker.lng]}
            icon={icons[marker.type] || icons.hospital}
          >
            <Popup>
              <div className="min-w-[160px]">
                <div className="font-semibold text-sm">{marker.name}</div>
                {marker.address && (
                  <div className="text-xs text-gray-600 mt-1">{marker.address}</div>
                )}
                {marker.phone && (
                  <a
                    href={`tel:${marker.phone}`}
                    className="text-blue-600 text-xs mt-1 block hover:underline"
                  >
                    📞 {marker.phone}
                  </a>
                )}
                {marker.distance && (
                  <div className="text-xs text-gray-500 mt-1">
                    {marker.distance.toFixed(1)} km away
                  </div>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
