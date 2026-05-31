import React, { useState, useEffect } from "react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import { BarChart2, TrendingUp, MapPin, Brain, RefreshCw, Loader2, AlertTriangle } from "lucide-react";
import toast from "react-hot-toast";
import LoadingSpinner from "../components/LoadingSpinner";
import MapView from "../components/MapView";
import {
  getDashboardStats, getSeverityDistribution,
  getDailyTrends, getMonthlyTrends, getHotspots, getAIInsights
} from "../services/api";

// Demo data fallbacks
const DEMO_STATS = { total: 247, critical: 38, high: 72, moderate: 91, low: 46, today: 12 };
const DEMO_SEVERITY = [
  { name: "Critical", value: 38, color: "#DC2626" },
  { name: "High", value: 72, color: "#EA580C" },
  { name: "Moderate", value: 91, color: "#D97706" },
  { name: "Low", value: 46, color: "#16A34A" },
];
const DEMO_DAILY = Array.from({ length: 14 }, (_, i) => ({
  date: new Date(Date.now() - (13 - i) * 86400000).toLocaleDateString("en-IN", { month: "short", day: "numeric" }),
  accidents: Math.floor(Math.random() * 15) + 3,
  critical: Math.floor(Math.random() * 4),
}));
const DEMO_MONTHLY = [
  { month: "Jul", accidents: 42 }, { month: "Aug", accidents: 38 },
  { month: "Sep", accidents: 51 }, { month: "Oct", accidents: 47 },
  { month: "Nov", accidents: 35 }, { month: "Dec", accidents: 34 },
];
const DEMO_HOTSPOTS = [
  { lat: 13.0827, lng: 80.2707, name: "MG Road Junction", count: 18, type: "accident" },
  { lat: 13.0569, lng: 80.2425, name: "Anna Salai Flyover", count: 14, type: "accident" },
  { lat: 13.0900, lng: 80.2800, name: "NH-44 Stretch", count: 22, type: "accident" },
  { lat: 13.0650, lng: 80.2500, name: "Nungambakkam Signal", count: 9, type: "accident" },
];
const DEMO_INSIGHTS = [
  "Most accidents occur during evening rush hours (5 PM – 8 PM).",
  "NH-44 stretch shows highest accident frequency — 22 incidents this month.",
  "Critical severity cases increased by 12% compared to last month.",
  "Motorcycle accidents account for 43% of all reported incidents.",
  "Weekends show 30% fewer accidents than weekdays.",
];

const COLORS = { Critical: "#DC2626", High: "#EA580C", Moderate: "#D97706", Low: "#16A34A" };

function StatCard({ label, value, color, icon: Icon }) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-slate-400 text-sm">{label}</span>
        {Icon && <Icon className={`w-5 h-5 ${color}`} />}
      </div>
      <div className={`text-3xl font-black ${color}`}>{value}</div>
    </div>
  );
}

export default function AnalyticsDashboard() {
  const [stats, setStats] = useState(DEMO_STATS);
  const [severity, setSeverity] = useState(DEMO_SEVERITY);
  const [daily, setDaily] = useState(DEMO_DAILY);
  const [monthly, setMonthly] = useState(DEMO_MONTHLY);
  const [hotspots, setHotspots] = useState(DEMO_HOTSPOTS);
  const [insights, setInsights] = useState(DEMO_INSIGHTS);
  const [loading, setLoading] = useState(false);
  const [insightsLoading, setInsightsLoading] = useState(false);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const [statsData, sevData, dailyData, monthlyData, hotspotsData] = await Promise.allSettled([
        getDashboardStats(),
        getSeverityDistribution(),
        getDailyTrends(14),
        getMonthlyTrends(6),
        getHotspots(),
      ]);
      if (statsData.status === "fulfilled") setStats(statsData.value);
      if (sevData.status === "fulfilled") setSeverity(sevData.value);
      if (dailyData.status === "fulfilled") setDaily(dailyData.value);
      if (monthlyData.status === "fulfilled") setMonthly(monthlyData.value);
      if (hotspotsData.status === "fulfilled") setHotspots(hotspotsData.value);
    } catch {
      // Keep demo data
    } finally {
      setLoading(false);
    }
  };

  const loadInsights = async () => {
    setInsightsLoading(true);
    try {
      const data = await getAIInsights();
      if (data?.insights) setInsights(data.insights);
      toast.success("AI insights refreshed");
    } catch {
      toast.error("Could not load AI insights");
    } finally {
      setInsightsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-700 rounded-xl flex items-center justify-center">
              <BarChart2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Accident Intelligence Dashboard</h1>
              <p className="text-slate-400 text-sm">Road safety analytics & AI insights</p>
            </div>
          </div>
          <button
            onClick={loadDashboard}
            disabled={loading}
            className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            Refresh
          </button>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <StatCard label="Total Reports" value={stats.total} color="text-white" icon={BarChart2} />
          <StatCard label="Today" value={stats.today} color="text-blue-400" icon={TrendingUp} />
          <StatCard label="Critical" value={stats.critical} color="text-red-400" icon={AlertTriangle} />
          <StatCard label="High" value={stats.high} color="text-orange-400" icon={AlertTriangle} />
          <StatCard label="Moderate" value={stats.moderate} color="text-yellow-400" icon={AlertTriangle} />
          <StatCard label="Low" value={stats.low} color="text-green-400" icon={AlertTriangle} />
        </div>

        {/* Charts row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Daily trend */}
          <div className="lg:col-span-2 bg-slate-800 border border-slate-700 rounded-xl p-5">
            <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              Daily Accident Trend (Last 14 Days)
            </h2>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={daily}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" tick={{ fill: "#94A3B8", fontSize: 11 }} />
                <YAxis tick={{ fill: "#94A3B8", fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ background: "#1E293B", border: "1px solid #334155", borderRadius: "8px" }}
                  labelStyle={{ color: "#F8FAFC" }}
                />
                <Legend />
                <Line type="monotone" dataKey="accidents" stroke="#3B82F6" strokeWidth={2} dot={{ r: 3 }} name="Total" />
                <Line type="monotone" dataKey="critical" stroke="#DC2626" strokeWidth={2} dot={{ r: 3 }} name="Critical" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Severity pie */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
            <h2 className="text-white font-semibold mb-4">Severity Distribution</h2>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={severity}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {severity.map((entry, index) => (
                    <Cell key={index} fill={entry.color || COLORS[entry.name] || "#64748B"} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: "#1E293B", border: "1px solid #334155", borderRadius: "8px" }}
                />
                <Legend formatter={(value) => <span style={{ color: "#CBD5E1" }}>{value}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Monthly bar */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
            <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-orange-400" />
              Monthly Trends
            </h2>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="month" tick={{ fill: "#94A3B8", fontSize: 12 }} />
                <YAxis tick={{ fill: "#94A3B8", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ background: "#1E293B", border: "1px solid #334155", borderRadius: "8px" }}
                  labelStyle={{ color: "#F8FAFC" }}
                />
                <Bar dataKey="accidents" fill="#EA580C" radius={[4, 4, 0, 0]} name="Accidents" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Hotspot map */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
            <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-red-400" />
              Accident Hotspots
            </h2>
            <MapView
              center={[13.0827, 80.2707]}
              zoom={12}
              markers={hotspots.map((h) => ({ ...h, type: "accident" }))}
              height="220px"
            />
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-white font-semibold flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-400" />
              AI-Generated Road Safety Insights
            </h2>
            <button
              onClick={loadInsights}
              disabled={insightsLoading}
              className="flex items-center gap-2 bg-purple-700 hover:bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
            >
              {insightsLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Brain className="w-4 h-4" />}
              Refresh Insights
            </button>
          </div>
          <div className="space-y-3">
            {insights.map((insight, i) => (
              <div
                key={i}
                className="flex items-start gap-3 bg-purple-900/20 border border-purple-800 rounded-lg px-4 py-3"
              >
                <span className="text-purple-400 font-bold text-sm flex-shrink-0">{i + 1}.</span>
                <p className="text-slate-200 text-sm leading-relaxed">{insight}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
