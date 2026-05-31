import React from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle, Brain, Clock, MapPin, MessageSquare,
  BarChart2, Shield, Phone, ChevronRight, Zap, Users
} from "lucide-react";

const team = [
  { role: "Emergency Response AI", desc: "Powered by Google Gemini for real-time accident analysis" },
  { role: "Mapping & Location", desc: "OpenStreetMap + Leaflet for accurate emergency service location" },
  { role: "Road Safety Intelligence", desc: "Anonymous data aggregation for government road safety insights" },
];

const modules = [
  { icon: AlertTriangle, color: "text-red-400", title: "Emergency Reporting", desc: "Text, voice, and image-based accident reporting" },
  { icon: Brain, color: "text-purple-400", title: "AI Analysis", desc: "Gemini AI severity assessment and risk identification" },
  { icon: Clock, color: "text-yellow-400", title: "5-Minute Guidance", desc: "Stress-optimized emergency action guidance" },
  { icon: MapPin, color: "text-blue-400", title: "Emergency Services", desc: "Real-time nearest hospital and ambulance finder" },
  { icon: MessageSquare, color: "text-green-400", title: "SOS Generator", desc: "Shareable emergency message with GPS location" },
  { icon: BarChart2, color: "text-orange-400", title: "Analytics Dashboard", desc: "Road safety intelligence for authorities" },
];

export default function About() {
  return (
    <div className="min-h-screen bg-slate-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 emergency-pulse">
            <AlertTriangle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-black text-white mb-4">
            RoadSoS <span className="text-red-500">AI</span>
          </h1>
          <p className="text-xl text-slate-300 mb-2">Golden 5-Minute Emergency Copilot</p>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            An AI-powered road accident emergency assistant that helps citizens make correct
            decisions during the first five minutes after an accident, while simultaneously
            generating anonymous road-safety intelligence for authorities.
          </p>
        </div>

        {/* Mission */}
        <div className="bg-red-900/30 border border-red-700 rounded-xl p-6 mb-8">
          <h2 className="text-red-400 font-bold uppercase tracking-wider text-sm mb-3">Our Mission</h2>
          <p className="text-slate-200 leading-relaxed">
            Every year, thousands of lives are lost in road accidents because bystanders and
            victims don't know what to do in the critical first five minutes. RoadSoS AI bridges
            this gap by providing instant, AI-powered emergency guidance to anyone at the scene
            of a road accident — completely free, available 24/7.
          </p>
        </div>

        {/* Target Users */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 mb-8">
          <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-400" />
            Who Is This For?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { emoji: "🚗", label: "Accident Victims" },
              { emoji: "👥", label: "Bystanders" },
              { emoji: "👮", label: "Police Officers" },
              { emoji: "🏛️", label: "Road Authorities" },
            ].map((user) => (
              <div key={user.label} className="text-center bg-slate-700 rounded-xl p-4">
                <div className="text-3xl mb-2">{user.emoji}</div>
                <div className="text-slate-200 text-sm font-medium">{user.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Modules */}
        <div className="mb-8">
          <h2 className="text-white font-semibold mb-4 text-lg">Core Modules</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {modules.map((mod) => {
              const Icon = mod.icon;
              return (
                <div key={mod.title} className="bg-slate-800 border border-slate-700 rounded-xl p-4 flex items-start gap-3">
                  <Icon className={`w-5 h-5 ${mod.color} flex-shrink-0 mt-0.5`} />
                  <div>
                    <h3 className="text-white font-medium text-sm">{mod.title}</h3>
                    <p className="text-slate-400 text-xs mt-1">{mod.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 mb-8">
          <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-400" />
            Technology Stack
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { label: "Frontend", value: "React + Tailwind CSS" },
              { label: "Backend", value: "FastAPI (Python)" },
              { label: "Database", value: "PostgreSQL" },
              { label: "AI Engine", value: "Google Gemini API" },
              { label: "Maps", value: "OpenStreetMap + Leaflet" },
              { label: "Deployment", value: "Vercel + Render" },
            ].map((tech) => (
              <div key={tech.label} className="bg-slate-700 rounded-lg p-3">
                <div className="text-slate-400 text-xs">{tech.label}</div>
                <div className="text-white text-sm font-medium mt-1">{tech.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Privacy */}
        <div className="bg-green-900/30 border border-green-700 rounded-xl p-6 mb-8">
          <div className="flex items-start gap-3">
            <Shield className="w-6 h-6 text-green-400 flex-shrink-0" />
            <div>
              <h2 className="text-green-400 font-semibold mb-2">Privacy & Anonymity</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                All accident reports are stored anonymously. No personal identification is
                required or collected. Location data is used only for emergency service
                recommendations and road safety analytics. Your privacy is our priority.
              </p>
            </div>
          </div>
        </div>

        {/* Emergency numbers */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 mb-8">
          <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
            <Phone className="w-5 h-5 text-red-400" />
            Emergency Contacts (India)
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { label: "National Emergency", number: "112" },
              { label: "Ambulance", number: "108" },
              { label: "Police", number: "100" },
              { label: "Fire Brigade", number: "101" },
              { label: "Road Accident Helpline", number: "1033" },
              { label: "Women Helpline", number: "1091" },
            ].map((item) => (
              <a
                key={item.number}
                href={`tel:${item.number}`}
                className="flex items-center justify-between bg-slate-700 hover:bg-slate-600 rounded-lg px-4 py-3 transition-colors"
              >
                <span className="text-slate-300 text-sm">{item.label}</span>
                <span className="text-red-400 font-bold">{item.number}</span>
              </a>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            to="/report"
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl text-lg font-bold transition-colors emergency-pulse"
          >
            <AlertTriangle className="w-5 h-5" />
            Report an Emergency
          </Link>
        </div>
      </div>
    </div>
  );
}
