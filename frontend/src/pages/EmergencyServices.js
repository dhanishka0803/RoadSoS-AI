import React, { useState, useEffect } from "react";
import { MapPin, Phone, Navigation, Loader2, AlertTriangle, Building2, Shield, Ambulance } from "lucide-react";
import toast from "react-hot-toast";
import MapView from "../components/MapView";
import { getUserLocation, reverseGeocode } from "../utils/helpers";
import { getNearbyServices } from "../services/api";

const SERVICE_TYPES = [
  { key: "all", label: "All", icon: "🗺️" },
  { key: "hospital", label: "Hospitals", icon: "🏥" },
  { key: "ambulance", label: "Ambulance", icon: "🚑" },
  { key: "police", label: "Police", icon: "👮" },
];

// Fallback demo services when API/location unavailable
const DEMO_SERVICES = [
  { id: 1, name: "City General Hospital", type: "hospital", address: "MG Road, City Center", phone: "044-12345678", lat: 13.0827, lng: 80.2707, distance: 1.2 },
  { id: 2, name: "Apollo Trauma Center", type: "hospital", address: "Anna Salai, Chennai", phone: "044-28290200", lat: 13.0569, lng: 80.2425, distance: 2.8 },
  { id: 3, name: "Government Ambulance", type: "ambulance", address: "Central Dispatch", phone: "108", lat: 13.0900, lng: 80.2800, distance: 0.9 },
  { id: 4, name: "City Police Station", type: "police", address: "Police HQ, Park Town", phone: "100", lat: 13.0750, lng: 80.2600, distance: 1.5 },
  { id: 5, name: "St. Thomas Hospital", type: "hospital", address: "Nungambakkam, Chennai", phone: "044-43434343", lat: 13.0650, lng: 80.2500, distance: 3.1 },
  { id: 6, name: "Traffic Police Control", type: "police", address: "Egmore, Chennai", phone: "103", lat: 13.0800, lng: 80.2650, distance: 2.0 },
];

export default function EmergencyServices() {
  const [userLocation, setUserLocation] = useState(null);
  const [services, setServices] = useState(DEMO_SERVICES);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [mapCenter, setMapCenter] = useState([13.0827, 80.2707]);

  const handleGetLocation = async () => {
    setLocating(true);
    try {
      const loc = await getUserLocation();
      setUserLocation(loc);
      setMapCenter([loc.lat, loc.lng]);
      await fetchServices(loc.lat, loc.lng);
    } catch (err) {
      toast.error("Could not get location. Showing demo services.");
    } finally {
      setLocating(false);
    }
  };

  const fetchServices = async (lat, lng) => {
    setLoading(true);
    try {
      const data = await getNearbyServices(lat, lng);
      if (data && data.length > 0) setServices(data);
    } catch {
      // Keep demo services
    } finally {
      setLoading(false);
    }
  };

  const filtered = filter === "all" ? services : services.filter((s) => s.type === filter);

  const mapMarkers = filtered.map((s) => ({
    lat: s.lat,
    lng: s.lng,
    name: s.name,
    type: s.type,
    address: s.address,
    phone: s.phone,
    distance: s.distance,
  }));

  return (
    <div className="min-h-screen bg-slate-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-blue-700 rounded-xl flex items-center justify-center">
            <MapPin className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Emergency Services</h1>
            <p className="text-slate-400 text-sm">Find nearest hospitals, ambulances & police</p>
          </div>
        </div>

        {/* Emergency numbers */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: "Emergency", number: "112", color: "bg-red-700", icon: AlertTriangle },
            { label: "Ambulance", number: "108", color: "bg-orange-700", icon: Building2 },
            { label: "Police", number: "100", color: "bg-blue-700", icon: Shield },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.number}
                href={`tel:${item.number}`}
                className={`${item.color} hover:opacity-90 text-white rounded-xl p-4 text-center transition-opacity`}
              >
                <Icon className="w-5 h-5 mx-auto mb-1" />
                <div className="font-black text-2xl">{item.number}</div>
                <div className="text-xs opacity-80">{item.label}</div>
              </a>
            );
          })}
        </div>

        {/* Location button */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-white font-medium">Find Services Near You</p>
            <p className="text-slate-400 text-sm">
              {userLocation
                ? `📍 ${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}`
                : "Enable location to find nearest emergency services"}
            </p>
          </div>
          <button
            onClick={handleGetLocation}
            disabled={locating}
            className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold transition-colors disabled:opacity-50"
          >
            {locating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Navigation className="w-4 h-4" />}
            {locating ? "Locating..." : "Use My Location"}
          </button>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {SERVICE_TYPES.map((t) => (
            <button
              key={t.key}
              onClick={() => setFilter(t.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                filter === t.key
                  ? "bg-blue-700 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-600"
              }`}
            >
              <span>{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Map */}
          <div>
            <MapView
              center={mapCenter}
              zoom={13}
              markers={mapMarkers}
              userLocation={userLocation}
              height="450px"
              showRadius={!!userLocation}
              radiusMeters={5000}
            />
          </div>

          {/* Services list */}
          <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-blue-400" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-12 text-slate-400">No services found</div>
            ) : (
              filtered.map((service) => (
                <div
                  key={service.id}
                  className="bg-slate-800 border border-slate-700 hover:border-blue-600 rounded-xl p-4 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">
                        {service.type === "hospital" ? "🏥" : service.type === "ambulance" ? "🚑" : "👮"}
                      </span>
                      <div>
                        <h3 className="text-white font-semibold">{service.name}</h3>
                        <p className="text-slate-400 text-sm">{service.address}</p>
                        {service.distance && (
                          <p className="text-blue-400 text-xs mt-1">
                            📍 {service.distance.toFixed(1)} km away
                          </p>
                        )}
                      </div>
                    </div>
                    {service.phone && (
                      <a
                        href={`tel:${service.phone}`}
                        className="flex items-center gap-1 bg-green-700 hover:bg-green-600 text-white px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex-shrink-0"
                      >
                        <Phone className="w-3 h-3" />
                        {service.phone}
                      </a>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
