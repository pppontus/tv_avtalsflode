import React from "react";

export default function FormRow({ label, htmlFor, helper, className = "", children }) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label ? (
        <label htmlFor={htmlFor} className="text-sm font-medium text-slate-900">
          {label}
        </label>
      ) : null}
      {children}
      {helper ? <p className="text-xs text-slate-500">{helper}</p> : null}
    </div>
  );
}
