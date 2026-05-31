import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  AlertTriangle, Copy, Share2, Download, CheckCircle,
  MapPin, Navigation, Loader2, RefreshCw
} from "lucide-react";
import toast from "react-hot-toast";
import { generateSOSMessage, copyToClipboard, getUserLocation, reverseGeocode } from "../utils/helpers";
import SeverityBadge from "../components/SeverityBadge";

export default function SOSGenerator() {
  const location = useLocation();
  const passedAnalysis = location.state?.analysis || null;

  const [analysis, setAnalysis] = useState(passedAnalysis);
  const [userLocation, setUserLocation] = useState(null);
  const [description, setDescription] = useState("");
  const [sosMessage, setSosMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [locating, setLocating] = useState(false);

  useEffect(() => {
    if (analysis || description) {
      setSosMessage(generateSOSMessage(analysis, userLocation, description));
    }
  }, [analysis, userLocation, description]);

  const handleGetLocation = async () => {
    setLocating(true);
    try {
      const loc = await getUserLocation();
      const address = await reverseGeocode(loc.lat, loc.lng);
      setUserLocation({ ...loc, address });
      toast.success("Location captured");
    } catch (err) {
      toast.error("Could not get location");
    } finally {
      setLocating(false);
    }
  };

  const handleGenerate = () => {
    if (!description.trim() && !analysis) {
      toast.error("Please enter a description or run AI analysis first");
      return;
    }
    setSosMessage(generateSOSMessage(analysis, userLocation, description));
    toast.success("SOS message generated");
  };

  const handleCopy = async () => {
    if (!sosMessage) return;
    await copyToClipboard(sosMessage);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (!sosMessage) return;
    if (navigator.share) {
      try {
        await navigator.share({ title: "🚨 Emergency Road Accident", text: sosMessage });
      } catch {
        await handleCopy();
      }
    } else {
      await handleCopy();
      toast.success("Copied for sharing (Web Share not supported)");
    }
  };

  const handleDownloadPDF = () => {
    if (!sosMessage) return;
    try {
      // Simple text download as fallback (jsPDF optional)
      const blob = new Blob([sosMessage], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `RoadSoS-Emergency-${Date.now()}.txt`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Downloaded successfully");
    } catch {
      toast.error("Download failed");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-green-700 rounded-xl flex items-center justify-center emergency-pulse">
            <AlertTriangle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">SOS Generator</h1>
            <p className="text-slate-400 text-sm">Generate, copy, share, or download emergency message</p>
          </div>
        </div>

        {/* Input section */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 mb-6 space-y-4">
          <h2 className="text-white font-semibold">Incident Details</h2>

          {/* Analysis badge if available */}
          {analysis && (
            <div className="flex items-center gap-3 bg-slate-700 rounded-lg px-4 py-3">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span className="text-slate-300 text-sm">AI Analysis loaded:</span>
              <SeverityBadge severity={analysis.severity} size="sm" />
            </div>
          )}

          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">
              Incident Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Describe the accident... e.g., 'Bike rider unconscious after collision with car'"
              className="w-full bg-slate-700 border border-slate-600 focus:border-green-500 rounded-xl px-4 py-3 text-white placeholder-slate-500 resize-none focus:outline-none focus:ring-1 focus:ring-green-500"
            />
          </div>

          {/* Location */}
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <p className="text-slate-400 text-sm">
                {userLocation?.address
                  ? `📍 ${userLocation.address.substring(0, 60)}...`
                  : "No location set"}
              </p>
            </div>
            <button
              onClick={handleGetLocation}
              disabled={locating}
              className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
            >
              {locating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Navigation className="w-4 h-4" />}
              Get GPS
            </button>
          </div>

          <button
            onClick={handleGenerate}
            className="flex items-center gap-2 bg-green-700 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Generate SOS Message
          </button>
        </div>

        {/* SOS Message Preview */}
        {sosMessage && (
          <div className="bg-slate-800 border-2 border-red-600 rounded-xl overflow-hidden mb-6">
            {/* Header bar */}
            <div className="bg-red-700 px-5 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-white animate-pulse" />
                <span className="text-white font-bold">EMERGENCY SOS MESSAGE</span>
              </div>
              {analysis?.severity && <SeverityBadge severity={analysis.severity} size="sm" />}
            </div>

            {/* Message content */}
            <div className="p-5">
              <pre className="text-slate-100 text-sm leading-relaxed whitespace-pre-wrap font-mono bg-slate-900 rounded-lg p-4 border border-slate-700">
                {sosMessage}
              </pre>
            </div>

            {/* Action buttons */}
            <div className="px-5 pb-5 flex flex-wrap gap-3">
              <button
                onClick={handleCopy}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold transition-colors ${
                  copied
                    ? "bg-green-700 text-white"
                    : "bg-slate-700 hover:bg-slate-600 text-white"
                }`}
              >
                {copied ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied!" : "Copy"}
              </button>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold transition-colors"
              >
                <Share2 className="w-4 h-4" />
                Share
              </button>
              <button
                onClick={handleDownloadPDF}
                className="flex items-center gap-2 bg-purple-700 hover:bg-purple-600 text-white px-5 py-3 rounded-xl font-semibold transition-colors"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>
          </div>
        )}

        {/* WhatsApp quick share */}
        {sosMessage && (
          <div className="bg-green-900/30 border border-green-700 rounded-xl p-4">
            <p className="text-green-300 text-sm font-medium mb-3">Quick Share via WhatsApp</p>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(sosMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-5 py-3 rounded-xl font-semibold transition-colors"
            >
              <Share2 className="w-4 h-4" />
              Share on WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
