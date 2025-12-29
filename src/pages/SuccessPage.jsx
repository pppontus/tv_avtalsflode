import React from "react";
import { useNavigate } from "react-router-dom";
import AppShell from "../components/AppShell";
import Button from "../components/Button";
import TopBar from "../components/TopBar";
import { useFlowState } from "../state/FlowStateContext";
import { resolveAddressFull } from "../state/flowState";
import { formatDate } from "../state/formatters";

export default function SuccessPage() {
  const navigate = useNavigate();
  const { flowState } = useFlowState();

  return (
    <AppShell
      header={
        <TopBar
          title=""
          right={
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
              onClick={() => navigate("/")}
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          }
        />
      }
      contentClassName="px-6 pb-8"
    >
      <div className="flex flex-col items-center text-center gap-6 mt-4">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
          <span className="material-symbols-outlined text-primary text-[48px]">check_circle</span>
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-slate-900">Tack! Ditt elavtal är tecknat.</h1>
          <p className="text-slate-500">En bekräftelse har skickats till din e-post.</p>
        </div>
      </div>

      <div className="mt-10 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Sammanfattning
        </h3>
        <div>
          <p className="text-sm font-medium text-slate-500">Avtal</p>
          <p className="text-base font-semibold text-slate-900">{flowState.planName}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-slate-500">Leveransadress</p>
          <p className="text-base font-semibold text-slate-900">{resolveAddressFull(flowState)}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-slate-500">Startdatum</p>
          <p className="text-base font-semibold text-slate-900">
            {formatDate(flowState.moveInDate)}
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-xl bg-blue-50 p-4 text-sm text-slate-600">
        Ibland kan det ta några minuter innan mailet kommer fram. Kolla även din skräppost.
      </div>

      <div className="mt-10 space-y-3">
        <Button className="w-full" onClick={() => navigate("/")}>
          Till startsidan
        </Button>
        <button
          type="button"
          className="w-full text-center text-sm font-semibold text-primary"
          onClick={() => navigate("/contact")}
        >
          Kontakta oss
        </button>
      </div>
    </AppShell>
  );
}
