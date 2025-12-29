import React, { useState } from "react";
import { useFlowState } from "../state/FlowStateContext";

export default function DataFlowPanel() {
  const { apiLog } = useFlowState();
  const [open, setOpen] = useState(false);
  const entries = apiLog.slice(0, 5);

  return (
    <div className="fixed bottom-4 right-4 z-50 w-[320px] max-w-[90vw]">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-lg"
      >
        <span>Data Flow</span>
        <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">{apiLog.length}</span>
      </button>
      {open ? (
        <div className="mt-2 max-h-[50vh] overflow-y-auto rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
          {entries.length === 0 ? (
            <p className="text-xs text-slate-500">Inga API-anrop än.</p>
          ) : (
            <div className="space-y-3">
              {entries.map((entry) => (
                <div key={entry.id} className="rounded-lg border border-slate-100 bg-slate-50 p-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                    <span>{entry.name}</span>
                    <span className="text-[10px] text-slate-400">
                      {new Date(entry.timestamp).toLocaleTimeString("sv-SE")}
                    </span>
                  </div>
                  <div className="mt-2 text-[11px] text-slate-600">
                    <p className="font-semibold">Request</p>
                    <pre className="whitespace-pre-wrap text-[10px] text-slate-500">
                      {JSON.stringify(entry.request, null, 2)}
                    </pre>
                    <p className="mt-2 font-semibold">Response</p>
                    <pre className="whitespace-pre-wrap text-[10px] text-slate-500">
                      {JSON.stringify(entry.response, null, 2)}
                    </pre>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
