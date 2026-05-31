import React, { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import {
  Clock, CheckCircle, XCircle, AlertTriangle, Building2,
  ChevronDown, ChevronUp, Phone, ArrowLeft
} from "lucide-react";
import SeverityBadge from "../components/SeverityBadge";
import { getSeverityColor } from "../utils/helpers";

// Default guidance when no analysis is available
const DEFAULT_GUIDANCE = {
  severity: "Unknown",
  confidence: null,
  risks: ["Head Injury", "Spinal Injury", "Internal Bleeding", "Airway Obstruction"],
  do_now: [
    "Call emergency services immediately (112 / 108)",
    "Ensure scene safety – turn off ignition, use hazard lights",
    "Check victim's consciousness – call their name, tap shoulder",
    "Check breathing – look, listen, feel for 10 seconds",
    "If not breathing, start CPR if trained",
    "Control visible bleeding with firm pressure",
    "Keep victim warm and still",
  ],
  avoid: [
    "Do NOT move the victim unless in immediate danger",
    "Do NOT remove helmet if worn",
    "Do NOT give water or food",
    "Do NOT leave victim alone",
    "Do NOT pull out embedded objects",
  ],
  recommended_facility: "Nearest Trauma Center",
};

const GENERAL_STEPS = [
  {
    step: 1,
    title: "Ensure Your Safety First",
    desc: "Park safely, turn on hazard lights, wear reflective vest if available. Do not become a second victim.",
    color: "border-yellow-500",
    icon: "⚠️",
  },
  {
    step: 2,
    title: "Call Emergency Services",
    desc: "Call 112 (National Emergency) or 108 (Ambulance). Stay on the line and follow dispatcher instructions.",
    color: "border-red-500",
    icon: "📞",
  },
  {
    step: 3,
    title: "Assess the Victim",
    desc: "Check consciousness, breathing, and visible injuries. Do not move the victim unless in immediate danger.",
    color: "border-orange-500",
    icon: "🔍",
  },
  {
    step: 4,
    title: "Provide Basic First Aid",
    desc: "Control bleeding with firm pressure. If not breathing and you are trained, start CPR.",
    color: "border-blue-500",
    icon: "🩺",
  },
  {
    step: 5,
    title: "Keep Victim Calm & Warm",
    desc: "Talk to the victim, keep them still and warm. Reassure them help is on the way.",
    color: "border-green-500",
    icon: "🤝",
  },
];

export default function EmergencyGuidance() {
  const location = useLocation();
  const analysis = location.state?.analysis || DEFAULT_GUIDANCE;
  const [expandedStep, setExpandedStep] = useState(null);
  const colors = getSeverityColor(analysis.severity);

  return (
    <div className="min-h-screen bg-slate-900 py-6 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Back */}
        <Link
          to="/analysis"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Analysis
        </Link>

        {/* Header */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-yellow-700 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white">
                Golden 5-Minute Guide
              </h1>
              <p className="text-slate-400 text-sm">
                Follow these steps immediately
              </p>
            </div>
          </div>

          {/* Severity + timer */}
          <div className="flex flex-wrap items-center gap-4">
            <SeverityBadge severity={analysis.severity} size="lg" />
            {analysis.confidence && (
              <span className="text-slate-400 text-sm">
                AI Confidence: <strong className="text-white">{analysis.confidence}%</strong>
              </span>
            )}
            <div className="flex items-center gap-2 bg-red-900/40 border border-red-700 rounded-lg px-3 py-1">
              <Clock className="w-4 h-4 text-red-400 animate-pulse" />
              <span className="text-red-300 text-sm font-semibold">
                Act within 5 minutes
              </span>
            </div>
          </div>
        </div>

        {/* Emergency numbers bar */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: "Emergency", number: "112", color: "bg-red-700" },
            { label: "Ambulance", number: "108", color: "bg-orange-700" },
            { label: "Police", number: "100", color: "bg-blue-700" },
          ].map((item) => (
            <a
              key={item.number}
              href={`tel:${item.number}`}
              className={`${item.color} hover:opacity-90 text-white rounded-xl p-3 text-center transition-opacity`}
            >
              <Phone className="w-5 h-5 mx-auto mb-1" />
              <div className="font-black text-xl">{item.number}</div>
              <div className="text-xs opacity-80">{item.label}</div>
            </a>
          ))}
        </div>

        {/* Risks */}
        {analysis.risks?.length > 0 && (
          <div className="bg-orange-900/30 border-2 border-orange-500 rounded-xl p-5 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-orange-400" />
              <h2 className="text-orange-400 font-bold uppercase tracking-wider text-sm">
                Identified Risks
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {analysis.risks.map((risk, i) => (
                <span
                  key={i}
                  className="bg-orange-900/50 border border-orange-600 text-orange-200 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {risk}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* DO NOW */}
        <div className="bg-green-900/30 border-2 border-green-500 rounded-xl p-5 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <h2 className="text-green-400 font-bold uppercase tracking-wider text-sm">
              Do Now — Immediate Actions
            </h2>
          </div>
          <ol className="space-y-3">
            {(analysis.do_now || []).map((action, i) => (
              <li
                key={i}
                className="flex items-start gap-3 bg-green-900/30 rounded-lg px-4 py-3"
              >
                <span className="w-7 h-7 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {i + 1}
                </span>
                <span className="text-slate-100 leading-relaxed">{action}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* DO NOT */}
        <div className="bg-red-900/30 border-2 border-red-500 rounded-xl p-5 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <XCircle className="w-5 h-5 text-red-400" />
            <h2 className="text-red-400 font-bold uppercase tracking-wider text-sm">
              Do NOT — Avoid These Actions
            </h2>
          </div>
          <ol className="space-y-3">
            {(analysis.avoid || []).map((action, i) => (
              <li
                key={i}
                className="flex items-start gap-3 bg-red-900/30 rounded-lg px-4 py-3"
              >
                <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-100 leading-relaxed">{action}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Recommended facility */}
        {analysis.recommended_facility && (
          <div className="bg-blue-900/30 border-2 border-blue-500 rounded-xl p-5 mb-6">
            <div className="flex items-center gap-3">
              <Building2 className="w-6 h-6 text-blue-400" />
              <div>
                <p className="text-blue-400 text-sm font-semibold uppercase tracking-wider">
                  Recommended Facility
                </p>
                <p className="text-white text-xl font-bold">
                  {analysis.recommended_facility}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* General steps accordion */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden mb-6">
          <div className="px-5 py-4 border-b border-slate-700">
            <h2 className="text-white font-semibold">General Emergency Steps</h2>
          </div>
          {GENERAL_STEPS.map((step) => (
            <div key={step.step} className={`border-l-4 ${step.color} border-b border-slate-700 last:border-b-0`}>
              <button
                onClick={() =>
                  setExpandedStep(expandedStep === step.step ? null : step.step)
                }
                className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-700/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{step.icon}</span>
                  <span className="text-white font-medium">
                    Step {step.step}: {step.title}
                  </span>
                </div>
                {expandedStep === step.step ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </button>
              {expandedStep === step.step && (
                <div className="px-5 pb-4 text-slate-300 text-sm leading-relaxed">
                  {step.desc}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-3">
          <Link
            to="/sos"
            state={{ analysis }}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-xl font-semibold transition-colors"
          >
            <AlertTriangle className="w-4 h-4" />
            Generate SOS Message
          </Link>
          <Link
            to="/services"
            className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold transition-colors"
          >
            <Building2 className="w-4 h-4" />
            Find Nearby Services
          </Link>
        </div>
      </div>
    </div>
  );
}
