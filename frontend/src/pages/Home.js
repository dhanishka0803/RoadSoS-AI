import React from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle, Brain, MapPin, MessageSquare,
  BarChart2, Shield, Clock, ChevronRight, Phone,
  Activity, Zap
} from "lucide-react";

const features = [
  {
    icon: AlertTriangle,
    color: "text-red-400",
    bg: "bg-red-900/30",
    border: "border-red-700",
    title: "Report Accident",
    desc: "Quickly report road accidents with text, voice, or image. Every second counts.",
    link: "/report",
  },
  {
    icon: Brain,
    color: "text-purple-400",
    bg: "bg-purple-900/30",
    border: "border-purple-700",
    title: "AI Analysis",
    desc: "Gemini AI analyzes severity, identifies risks, and provides immediate action steps.",
    link: "/analysis",
  },
  {
    icon: Clock,
    color: "text-yellow-400",
    bg: "bg-yellow-900/30",
    border: "border-yellow-700",
    title: "5-Minute Guidance",
    desc: "Step-by-step emergency guidance designed for quick reading under stress.",
    link: "/guidance",
  },
  {
    icon: MapPin,
    color: "text-blue-400",
    bg: "bg-blue-900/30",
    border: "border-blue-700",
    title: "Emergency Services",
    desc: "Find nearest hospitals, trauma centers, ambulances, and police stations.",
    link: "/services",
  },
  {
    icon: MessageSquare,
    color: "text-green-400",
    bg: "bg-green-900/30",
    border: "border-green-700",
    title: "SOS Generator",
    desc: "Generate, copy, share, or download a complete emergency SOS message.",
    link: "/sos",
  },
  {
    icon: BarChart2,
    color: "text-orange-400",
    bg: "bg-orange-900/30",
    border: "border-orange-700",
    title: "Analytics Dashboard",
    desc: "Road safety intelligence with heatmaps, trends, and AI-generated insights.",
    link: "/dashboard",
  },
];

const stats = [
  { value: "5 min", label: "Golden Window", icon: Clock },
  { value: "AI", label: "Powered Analysis", icon: Brain },
  { value: "24/7", label: "Always Available", icon: Shield },
  { value: "Free", label: "For Everyone", icon: Zap },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-red-950/20 to-slate-900 py-20 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(220,38,38,0.15),_transparent_60%)]" />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-red-900/40 border border-red-700 rounded-full px-4 py-2 mb-6">
            <Activity className="w-4 h-4 text-red-400 animate-pulse" />
            <span className="text-red-300 text-sm font-medium">
              AI-Powered Emergency Response
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            RoadSoS{" "}
            <span className="text-red-500">AI</span>
            <br />
            <span className="text-3xl sm:text-4xl md:text-5xl text-slate-300">
              Golden 5-Minute Emergency Copilot
            </span>
          </h1>

          <p className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Make the right decisions in the critical first five minutes after a road
            accident. AI-guided emergency response for victims, bystanders, and
            first responders.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/report"
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all emergency-pulse shadow-lg shadow-red-900/50"
            >
              <AlertTriangle className="w-5 h-5" />
              Report Emergency Now
            </Link>
            <Link
              to="/guidance"
              className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-colors"
            >
              <Clock className="w-5 h-5 text-yellow-400" />
              5-Minute Guide
            </Link>
          </div>

          {/* Emergency numbers */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            {[
              { label: "Emergency", number: "112" },
              { label: "Ambulance", number: "108" },
              { label: "Police", number: "100" },
            ].map((item) => (
              <a
                key={item.number}
                href={`tel:${item.number}`}
                className="flex items-center gap-2 bg-slate-800 border border-slate-600 hover:border-red-500 rounded-lg px-4 py-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-red-400" />
                <span className="text-slate-300 text-sm">{item.label}:</span>
                <span className="text-white font-bold">{item.number}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-slate-800/50 border-y border-slate-700 py-10 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="text-center">
                <Icon className="w-6 h-6 text-red-400 mx-auto mb-2" />
                <div className="text-3xl font-black text-white">{stat.value}</div>
                <div className="text-slate-400 text-sm">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">
              Complete Emergency Response System
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Every module is designed to save lives during the critical golden window
              after a road accident.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={feature.title}
                  to={feature.link}
                  className={`card-hover block rounded-xl border ${feature.border} ${feature.bg} p-6 group`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0">
                      <Icon className={`w-5 h-5 ${feature.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-semibold mb-2 group-hover:text-red-300 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {feature.desc}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition-colors flex-shrink-0 mt-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-slate-800/30 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Report the Accident",
                desc: "Describe the accident using text or voice. Attach a photo if possible.",
                color: "text-red-400",
              },
              {
                step: "02",
                title: "AI Analyzes Instantly",
                desc: "Gemini AI assesses severity, identifies risks, and generates action steps.",
                color: "text-purple-400",
              },
              {
                step: "03",
                title: "Act with Confidence",
                desc: "Follow clear guidance, contact emergency services, and share the SOS message.",
                color: "text-green-400",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className={`text-5xl font-black ${item.color} mb-4 opacity-60`}>
                  {item.step}
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-4">
            Every Second Matters
          </h2>
          <p className="text-slate-400 mb-8">
            In a road accident, the first five minutes are critical. RoadSoS AI
            ensures you always know what to do.
          </p>
          <Link
            to="/report"
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-xl text-lg font-bold transition-all shadow-lg shadow-red-900/50"
          >
            <AlertTriangle className="w-5 h-5" />
            Start Emergency Report
          </Link>
        </div>
      </section>
    </div>
  );
}
