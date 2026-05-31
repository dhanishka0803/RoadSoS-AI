import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  AlertTriangle, MapPin, Camera, Send, Loader2, X, Navigation
} from "lucide-react";
import toast from "react-hot-toast";
import VoiceInput from "../components/VoiceInput";
import { submitReport } from "../services/api";
import { getUserLocation, reverseGeocode } from "../utils/helpers";

const ACCIDENT_TYPES = [
  "Vehicle Collision",
  "Pedestrian Accident",
  "Motorcycle Accident",
  "Truck/Bus Accident",
  "Hit and Run",
  "Multi-vehicle Pileup",
  "Single Vehicle Crash",
  "Other",
];

const EXAMPLE_DESCRIPTIONS = [
  "Bike rider unconscious and bleeding after collision with car",
  "Car overturned on highway, smoke visible from engine",
  "Pedestrian hit by vehicle, lying on road, not responding",
  "Two vehicles collided, one driver trapped inside",
];

export default function ReportAccident() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    description: "",
    accident_type: "",
    location_address: "",
    latitude: null,
    longitude: null,
  });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleVoiceTranscript = (text) => {
    setForm((prev) => ({
      ...prev,
      description: prev.description ? prev.description + " " + text : text,
    }));
    toast.success("Voice input added");
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5 MB");
      return;
    }
    setImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleGetLocation = async () => {
    setLocating(true);
    try {
      const loc = await getUserLocation();
      const address = await reverseGeocode(loc.lat, loc.lng);
      setForm((prev) => ({
        ...prev,
        latitude: loc.lat,
        longitude: loc.lng,
        location_address: address,
      }));
      toast.success("Location captured");
    } catch (err) {
      toast.error(err.message || "Could not get location");
    } finally {
      setLocating(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.description.trim()) {
      toast.error("Please describe the accident");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, val]) => {
        if (val !== null && val !== "") formData.append(key, val);
      });
      if (image) formData.append("image", image);

      const result = await submitReport(formData);
      toast.success("Report submitted successfully");
      navigate(`/analysis/${result.id}`);
    } catch (err) {
      toast.error(err.message || "Failed to submit report");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center emergency-pulse">
            <AlertTriangle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Report Accident</h1>
            <p className="text-slate-400 text-sm">
              Provide details for AI-powered emergency analysis
            </p>
          </div>
        </div>

        {/* Emergency banner */}
        <div className="bg-red-900/40 border border-red-600 rounded-xl p-4 mb-6 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-red-300 font-semibold text-sm">
              Life-threatening emergency?
            </p>
            <p className="text-red-400 text-sm">
              Call{" "}
              <a href="tel:112" className="font-bold underline">
                112
              </a>{" "}
              or Ambulance{" "}
              <a href="tel:108" className="font-bold underline">
                108
              </a>{" "}
              immediately, then use this form.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Description */}
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">
              Accident Description <span className="text-red-400">*</span>
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={5}
              placeholder="Describe what happened... e.g., 'Bike rider unconscious and bleeding after collision with car at junction'"
              className="w-full bg-slate-800 border border-slate-600 focus:border-red-500 rounded-xl px-4 py-3 text-white placeholder-slate-500 resize-none focus:outline-none focus:ring-1 focus:ring-red-500 transition-colors"
              required
            />
            <div className="flex items-center justify-between mt-2">
              <VoiceInput onTranscript={handleVoiceTranscript} disabled={loading} />
              <span className="text-slate-500 text-xs">
                {form.description.length} chars
              </span>
            </div>

            {/* Example descriptions */}
            <div className="mt-3">
              <p className="text-slate-500 text-xs mb-2">Quick examples:</p>
              <div className="flex flex-wrap gap-2">
                {EXAMPLE_DESCRIPTIONS.map((ex) => (
                  <button
                    key={ex}
                    type="button"
                    onClick={() => setForm((p) => ({ ...p, description: ex }))}
                    className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-3 py-1 rounded-full transition-colors"
                  >
                    {ex.substring(0, 40)}...
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Accident Type */}
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">
              Accident Type
            </label>
            <select
              name="accident_type"
              value={form.accident_type}
              onChange={handleChange}
              className="w-full bg-slate-800 border border-slate-600 focus:border-red-500 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-red-500 transition-colors"
            >
              <option value="">Select type (optional)</option>
              {ACCIDENT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">
              <MapPin className="w-4 h-4 inline mr-1 text-blue-400" />
              Location
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                name="location_address"
                value={form.location_address}
                onChange={handleChange}
                placeholder="Enter address or use GPS"
                className="flex-1 bg-slate-800 border border-slate-600 focus:border-blue-500 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
              />
              <button
                type="button"
                onClick={handleGetLocation}
                disabled={locating}
                className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 text-white px-4 py-3 rounded-xl font-medium transition-colors disabled:opacity-50"
                aria-label="Get GPS location"
              >
                {locating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Navigation className="w-4 h-4" />
                )}
                <span className="hidden sm:inline">GPS</span>
              </button>
            </div>
            {form.latitude && (
              <p className="text-slate-500 text-xs mt-1">
                📍 {form.latitude.toFixed(5)}, {form.longitude.toFixed(5)}
              </p>
            )}
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">
              <Camera className="w-4 h-4 inline mr-1 text-green-400" />
              Attach Photo (optional)
            </label>
            {imagePreview ? (
              <div className="relative inline-block">
                <img
                  src={imagePreview}
                  alt="Accident preview"
                  className="w-full max-h-48 object-cover rounded-xl border border-slate-600"
                />
                <button
                  type="button"
                  onClick={() => {
                    setImage(null);
                    setImagePreview(null);
                  }}
                  className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white rounded-full p-1 transition-colors"
                  aria-label="Remove image"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full border-2 border-dashed border-slate-600 hover:border-green-500 rounded-xl p-8 text-center transition-colors group"
              >
                <Camera className="w-8 h-8 text-slate-500 group-hover:text-green-400 mx-auto mb-2 transition-colors" />
                <p className="text-slate-400 text-sm">
                  Click to attach accident photo
                </p>
                <p className="text-slate-600 text-xs mt-1">Max 5 MB</p>
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading || !form.description.trim()}
            className="w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 disabled:bg-slate-700 disabled:text-slate-500 text-white py-4 rounded-xl text-lg font-bold transition-colors"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Submitting & Analyzing...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Submit & Get AI Analysis
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
