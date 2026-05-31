import React from "react";
import { getSeverityColor } from "../utils/helpers";

export default function SeverityBadge({ severity, size = "md" }) {
  const colors = getSeverityColor(severity);
  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
    lg: "px-4 py-2 text-base font-bold",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full font-semibold ${colors.bg} text-white ${sizeClasses[size]}`}
    >
      {severity}
    </span>
  );
}
