// Severity color mapping
export const getSeverityColor = (severity) => {
  const map = {
    Critical: { bg: "bg-red-600", text: "text-red-400", border: "border-red-500", hex: "#DC2626" },
    High:     { bg: "bg-orange-600", text: "text-orange-400", border: "border-orange-500", hex: "#EA580C" },
    Moderate: { bg: "bg-yellow-600", text: "text-yellow-400", border: "border-yellow-500", hex: "#D97706" },
    Low:      { bg: "bg-green-600", text: "text-green-400", border: "border-green-500", hex: "#16A34A" },
  };
  return map[severity] || map["Moderate"];
};

// Format date/time
export const formatDateTime = (isoString) => {
  if (!isoString) return "N/A";
  const date = new Date(isoString);
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// Format relative time
export const timeAgo = (isoString) => {
  if (!isoString) return "";
  const now = new Date();
  const past = new Date(isoString);
  const diffMs = now - past;
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
};

// Get user's GPS location
export const getUserLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported by your browser"));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });
      },
      (error) => {
        reject(new Error(`Location error: ${error.message}`));
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  });
};

// Reverse geocode using Nominatim (OpenStreetMap)
export const reverseGeocode = async (lat, lng) => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
    );
    const data = await response.json();
    return data.display_name || `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
  } catch {
    return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
  }
};

// Copy text to clipboard
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback
    const el = document.createElement("textarea");
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand("copy");
    document.body.removeChild(el);
    return true;
  }
};

// Generate SOS message
export const generateSOSMessage = (analysis, location, description) => {
  const severity = analysis?.severity || "Unknown";
  const locationStr = location?.address || (location ? `${location.lat?.toFixed(4)}, ${location.lng?.toFixed(4)}` : "Unknown Location");
  const risks = analysis?.risks?.join(", ") || "Unknown";
  const actions = analysis?.do_now?.slice(0, 3).join("; ") || "";

  return `🚨 EMERGENCY ROAD ACCIDENT ALERT 🚨

Severity: ${severity}
Location: ${locationStr}
Time: ${new Date().toLocaleString("en-IN")}

Incident: ${description || "Road accident reported"}
Identified Risks: ${risks}

Immediate Actions Required:
${actions}

⚠️ IMMEDIATE MEDICAL ASSISTANCE REQUIRED ⚠️

Recommended Facility: ${analysis?.recommended_facility || "Nearest Hospital"}

— Sent via RoadSoS AI Emergency Copilot`;
};

// Truncate text
export const truncate = (text, maxLength = 100) => {
  if (!text) return "";
  return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
};
