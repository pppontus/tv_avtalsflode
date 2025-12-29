import React from "react";

export default function TopBar({ title, onBack, right }) {
  return (
    <div className="flex items-center justify-between bg-background-light px-4 py-3">
      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          className="flex h-10 w-10 items-center justify-center rounded-full text-slate-900 transition-colors hover:bg-slate-100"
          aria-label="Tillbaka"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
      ) : (
        <div className="h-10 w-10" />
      )}
      <h2 className="text-base font-semibold text-slate-900 flex-1 text-center">{title}</h2>
      <div className="h-10 w-10 flex items-center justify-center">{right || null}</div>
    </div>
  );
}
