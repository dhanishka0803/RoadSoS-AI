import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AlertTriangle, Menu, X, Activity } from "lucide-react";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/report", label: "Report" },
  { path: "/analysis", label: "AI Analysis" },
  { path: "/guidance", label: "Guidance" },
  { path: "/services", label: "Services" },
  { path: "/sos", label: "SOS" },
  { path: "/dashboard", label: "Dashboard" },
  { path: "/about", label: "About" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <nav className="bg-slate-900 border-b border-slate-700 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-red-600 rounded-lg flex items-center justify-center emergency-pulse">
              <AlertTriangle className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <span className="text-white font-bold text-lg leading-none">RoadSoS</span>
              <span className="text-red-400 font-bold text-lg leading-none"> AI</span>
              <div className="text-slate-400 text-xs leading-none">Emergency Copilot</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? "bg-red-600 text-white"
                    : "text-slate-300 hover:text-white hover:bg-slate-700"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Emergency button + mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/report"
              className="hidden sm:flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors emergency-pulse"
            >
              <Activity className="w-4 h-4" />
              Report Now
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-slate-300 hover:text-white p-2 rounded-md"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-slate-800 border-t border-slate-700 px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive(link.path)
                  ? "bg-red-600 text-white"
                  : "text-slate-300 hover:text-white hover:bg-slate-700"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/report"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md text-sm font-semibold mt-2"
          >
            <Activity className="w-4 h-4" />
            Report Emergency Now
          </Link>
        </div>
      )}
    </nav>
  );
}
