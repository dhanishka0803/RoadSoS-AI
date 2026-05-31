import React from "react";

export default function LoadingSpinner({ message = "Loading...", size = "md" }) {
  const sizes = { sm: "w-6 h-6", md: "w-10 h-10", lg: "w-16 h-16" };

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12">
      <div
        className={`${sizes[size]} border-4 border-slate-600 border-t-red-500 rounded-full animate-spin`}
      />
      {message && <p className="text-slate-400 text-sm animate-pulse">{message}</p>}
    </div>
  );
}
