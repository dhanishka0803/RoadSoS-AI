import React from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Phone, Mail, Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-700 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-4 h-4 text-white" />
              </div>
              <span className="text-white font-bold text-lg">
                RoadSoS <span className="text-red-400">AI</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              AI-powered emergency copilot helping citizens make correct decisions
              during the critical first five minutes after a road accident.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Phone className="w-4 h-4 text-red-400" />
                <span>Emergency: 112</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Phone className="w-4 h-4 text-orange-400" />
                <span>Ambulance: 108</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { to: "/report", label: "Report Accident" },
                { to: "/analysis", label: "AI Analysis" },
                { to: "/guidance", label: "Emergency Guidance" },
                { to: "/services", label: "Emergency Services" },
                { to: "/sos", label: "SOS Generator" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-400 hover:text-red-400 text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Emergency Numbers */}
          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">
              Emergency Numbers
            </h3>
            <ul className="space-y-2">
              {[
                { label: "National Emergency", number: "112" },
                { label: "Ambulance", number: "108" },
                { label: "Police", number: "100" },
                { label: "Fire Brigade", number: "101" },
                { label: "Road Accident", number: "1033" },
              ].map((item) => (
                <li key={item.number} className="flex justify-between">
                  <span className="text-slate-400 text-sm">{item.label}</span>
                  <a
                    href={`tel:${item.number}`}
                    className="text-red-400 font-semibold text-sm hover:text-red-300"
                  >
                    {item.number}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} RoadSoS AI. Built for road safety.
          </p>
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <Shield className="w-4 h-4 text-green-400" />
            <span>Anonymous reporting. Your privacy is protected.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
