import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppShell from "../components/AppShell";
import Button from "../components/Button";
import FormRow from "../components/FormRow";
import TopBar from "../components/TopBar";
import { useFlowState } from "../state/FlowStateContext";

export default function AssistPage() {
  const navigate = useNavigate();
  const { flowState, updateFlowState, api } = useFlowState();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCallback = async () => {
    setIsSubmitting(true);
    await api.requestCallback({
      name: flowState.contactName,
      phone: flowState.contactPhone,
      email: flowState.contactEmail,
    });
    setIsSubmitting(false);
    navigate("/");
  };

  return (
    <AppShell
      header={<TopBar title="Hjälp med tecknande" onBack={() => navigate(-1)} />}
      contentClassName="px-4 pb-10"
    >
      <div className="pt-4 space-y-4">
        <h1 className="text-[32px] font-bold text-slate-900">Vi hjälper dig att teckna</h1>
        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-5">
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary">info</span>
            <div>
              <p className="text-base font-bold text-slate-900">Problem att hitta uppgifter</p>
              <p className="text-sm text-slate-600">
                Det verkar som att vi inte hittar ditt anläggnings-ID automatiskt. Vi hjälper dig
                manuellt för att slutföra ditt avtal.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Ring oss direkt</h2>
        <a
          className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-sm transition-colors hover:border-primary"
          href="tel:0771123456"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-primary">
              <span className="material-symbols-outlined">phone_in_talk</span>
            </div>
            <div>
              <p className="text-base font-bold text-slate-900">Ring kundservice</p>
              <p className="text-sm text-slate-500">0771-123 456 (Vardagar 08-17)</p>
            </div>
          </div>
          <span className="material-symbols-outlined text-slate-400">arrow_forward_ios</span>
        </a>

        <div className="flex items-center gap-4 py-2">
          <div className="h-px flex-1 bg-slate-200"></div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Eller
          </span>
          <div className="h-px flex-1 bg-slate-200"></div>
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-900">Bli uppringd</h2>
          <div className="mt-4 space-y-3">
            <FormRow label="Namn" htmlFor="assistName">
              <input
                id="assistName"
                type="text"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm"
                value={flowState.contactName}
                onChange={(event) => updateFlowState({ contactName: event.target.value })}
              />
            </FormRow>
            <FormRow label="Mobilnummer" htmlFor="assistPhone">
              <input
                id="assistPhone"
                type="tel"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm"
                value={flowState.contactPhone}
                onChange={(event) => updateFlowState({ contactPhone: event.target.value })}
              />
            </FormRow>
            <FormRow label="E-post" htmlFor="assistEmail">
              <input
                id="assistEmail"
                type="email"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm"
                value={flowState.contactEmail}
                onChange={(event) => updateFlowState({ contactEmail: event.target.value })}
              />
            </FormRow>
          </div>
          <Button className="mt-4 w-full" onClick={handleCallback} disabled={isSubmitting}>
            {isSubmitting ? "Skickar..." : "Ring upp mig"}
          </Button>
          <p className="mt-2 text-center text-xs text-slate-500">
            Genom att klicka på knappen godkänner du vår datapolicy.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
