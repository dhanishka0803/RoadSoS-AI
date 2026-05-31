import React from "react";
import { CheckCircle, XCircle, AlertTriangle, Info } from "lucide-react";

const cardTypes = {
  do_now: {
    title: "DO NOW",
    icon: CheckCircle,
    bg: "bg-green-900/40",
    border: "border-green-500",
    iconColor: "text-green-400",
    titleColor: "text-green-400",
    itemBg: "bg-green-900/30",
  },
  avoid: {
    title: "DO NOT",
    icon: XCircle,
    bg: "bg-red-900/40",
    border: "border-red-500",
    iconColor: "text-red-400",
    titleColor: "text-red-400",
    itemBg: "bg-red-900/30",
  },
  risks: {
    title: "RISKS IDENTIFIED",
    icon: AlertTriangle,
    bg: "bg-orange-900/40",
    border: "border-orange-500",
    iconColor: "text-orange-400",
    titleColor: "text-orange-400",
    itemBg: "bg-orange-900/30",
  },
  info: {
    title: "INFORMATION",
    icon: Info,
    bg: "bg-blue-900/40",
    border: "border-blue-500",
    iconColor: "text-blue-400",
    titleColor: "text-blue-400",
    itemBg: "bg-blue-900/30",
  },
};

export default function EmergencyCard({ type = "info", items = [], title, className = "" }) {
  const config = cardTypes[type] || cardTypes.info;
  const Icon = config.icon;
  const displayTitle = title || config.title;

  return (
    <div
      className={`rounded-xl border-2 ${config.border} ${config.bg} p-5 ${className}`}
      role="region"
      aria-label={displayTitle}
    >
      <div className="flex items-center gap-2 mb-4">
        <Icon className={`w-5 h-5 ${config.iconColor}`} aria-hidden="true" />
        <h3 className={`font-bold text-sm uppercase tracking-wider ${config.titleColor}`}>
          {displayTitle}
        </h3>
      </div>
      <ul className="space-y-2">
        {items.map((item, idx) => (
          <li
            key={idx}
            className={`flex items-start gap-3 ${config.itemBg} rounded-lg px-3 py-2`}
          >
            <span className={`mt-0.5 w-5 h-5 flex-shrink-0 ${config.iconColor} font-bold text-sm`}>
              {idx + 1}.
            </span>
            <span className="text-slate-100 text-sm leading-relaxed">{item}</span>
          </li>
        ))}
        {items.length === 0 && (
          <li className="text-slate-500 text-sm italic">No items available</li>
        )}
      </ul>
    </div>
  );
}
