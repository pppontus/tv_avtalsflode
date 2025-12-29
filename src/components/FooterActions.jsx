import React from "react";

export default function FooterActions({ children, className = "" }) {
  return (
    <div
      className={`sticky bottom-0 z-20 border-t border-slate-100 bg-white/90 backdrop-blur-md ${className}`}
    >
      <div className="mx-auto flex max-w-md flex-col gap-3 p-4 pb-6">{children}</div>
    </div>
  );
}
