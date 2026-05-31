import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Brain, AlertTriangle, Loader2, RefreshCw, ChevronRight,
  Activity, Target, Building2
} from "lucide-react";
import toast from "react-hot-toast";
import EmergencyCard from "../components/EmergencyCard";
import SeverityBadge from "../components/SeverityBadge";
import LoadingSpinner from "../components/LoadingSpinner";
import { analyzeAccident, getAnalysis, analyzeText } from "../services/api";
import { formatDateTime } from "../utils/helpers";

export default function AIAnalysis() {
  const { reportId } = useParams();
  const navigate = useNavigate();

  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [quickText, setQuickText] = useState("");
  const [quickLoading, setQuickLoading] = useState(false);

  useEffect(() => {
    if (reportId) {
      fetchAnalysis(reportId);
    }
  }, [reportId]);

  const fetchAnalysis = async (id) => {
    setLoading(true);
    try {
      // Try to get existing analysis first
      let data;
      try {
        data = await getAnalysis(id);
      } catch {
        // If not found, trigger analysis
        data = await analyzeAccident(id);
      }
      setAnalysis(data);
    } catch (err) {
      toast.error(err.message || "Failed to load analysis");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAnalysis = async (e) => {
    e.preventDefault();
    if (!quickText.trim()) return;
    setQuickLoading(true);
    try {
      const data = await analyzeText(quickText);
      setAnalysis(data);
      toast.success("Analysis complete");
    } catch (err) {
      toast.error(err.message || "Analysis failed");
    } finally {
      setQuickLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-slate-600 border-t-purple-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-300 font-semibold">Gemini AI is analyzing...</p>
          <p className="text-slate-500 text-sm mt-1">Assessing severity and generating guidance</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-purple-700 rounded-xl flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">AI Emergency Analysis</h1>
            <p className="text-slate-400 text-sm">
              Powered by Google Gemini AI
            </p>
          </div>
        </div>

        {/* Quick analysis form (when no reportId) */}
        {!reportId && !analysis && (
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 mb-8">
            <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-400" />
              Quick Analysis
            </h2>
            <form onSubmit={handleQuickAnalysis} className="space-y-4">
              <textarea
                value={quickText}
                onChange={(e) => setQuickText(e.target.value)}
                rows={4}
                placeholder="Describe the accident for instant AI analysis..."
                className="w-full bg-slate-700 border border-slate-600 focus:border-purple-500 rounded-xl px-4 py-3 text-white placeholder-slate-500 resize-none focus:outline-none focus:ring-1 focus:ring-purple-500"
              />
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={quickLoading || !quickText.trim()}
                  className="flex items-center gap-2 bg-purple-700 hover:bg-purple-600 disabled:bg-slate-700 disabled:text-slate-500 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
                >
                  {quickLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Brain className="w-4 h-4" />
                  )}
                  Analyze Now
                </button>
                <Link
                  to="/report"
                  className="flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
                >
                  <AlertTriangle className="w-4 h-4" />
                  Full Report
                </Link>
              </div>
            </form>
          </div>
        )}

        {/* Analysis Results */}
        {analysis && (
          <div className="space-y-6">
            {/* Severity Overview */}
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-white font-bold text-xl mb-1">
                    Analysis Result
                  </h2>
                  {analysis.created_at && (
                    <p className="text-slate-500 text-sm">
                      {formatDateTime(analysis.created_at)}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <SeverityBadge severity={analysis.severity} size="lg" />
                  {analysis.confidence && (
                    <div className="text-center">
                      <div className="text-2xl font-black text-white">
                        {analysis.confidence}%
                      </div>
                      <div className="text-slate-500 text-xs">Confidence</div>
                    </div>
                  )}
                </div>
              </div>

              {/* Confidence bar */}
              {analysis.confidence && (
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>AI Confidence</span>
                    <span>{analysis.confidence}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-red-500 to-purple-500 h-2 rounded-full transition-all"
                      style={{ width: `${analysis.confidence}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Recommended facility */}
              {analysis.recommended_facility && (
                <div className="flex items-center gap-3 bg-blue-900/30 border border-blue-700 rounded-lg px-4 py-3">
                  <Building2 className="w-5 h-5 text-blue-400 flex-shrink-0" />
                  <div>
                    <span className="text-slate-400 text-sm">Recommended Facility: </span>
                    <span className="text-blue-300 font-semibold">
                      {analysis.recommended_facility}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Emergency Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <EmergencyCard
                type="risks"
                items={analysis.risks || []}
                title="Risks Identified"
              />
              <EmergencyCard
                type="do_now"
                items={analysis.do_now || []}
                title="Do Now"
              />
              <EmergencyCard
                type="avoid"
                items={analysis.avoid || []}
                title="Do NOT Do"
              />
              {analysis.additional_notes && (
                <EmergencyCard
                  type="info"
                  items={
                    Array.isArray(analysis.additional_notes)
                      ? analysis.additional_notes
                      : [analysis.additional_notes]
                  }
                  title="Additional Notes"
                />
              )}
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3">
              <Link
                to="/guidance"
                state={{ analysis }}
                className="flex items-center gap-2 bg-yellow-700 hover:bg-yellow-600 text-white px-5 py-3 rounded-xl font-semibold transition-colors"
              >
                <Target className="w-4 h-4" />
                Full Guidance Screen
              </Link>
              <Link
                to="/sos"
                state={{ analysis }}
                className="flex items-center gap-2 bg-green-700 hover:bg-green-600 text-white px-5 py-3 rounded-xl font-semibold transition-colors"
              >
                <AlertTriangle className="w-4 h-4" />
                Generate SOS
              </Link>
              <Link
                to="/services"
                className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
                Find Services
              </Link>
              {reportId && (
                <button
                  onClick={() => fetchAnalysis(reportId)}
                  className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-5 py-3 rounded-xl font-semibold transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  Re-analyze
                </button>
              )}
            </div>
          </div>
        )}

        {/* Empty state */}
        {!analysis && !loading && !reportId && (
          <div className="text-center py-16">
            <Brain className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 text-lg mb-2">No analysis yet</p>
            <p className="text-slate-500 text-sm mb-6">
              Submit a report or use quick analysis above
            </p>
            <Link
              to="/report"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
            >
              <AlertTriangle className="w-4 h-4" />
              Report an Accident
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
