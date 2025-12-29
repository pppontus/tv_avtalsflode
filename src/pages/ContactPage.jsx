import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import FormRow from "../components/FormRow";
import { useFlowState } from "../state/FlowStateContext";

export default function ContactPage() {
  const navigate = useNavigate();
  const { flowState, updateFlowState, api } = useFlowState();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await api.submitContact({
      name: flowState.contactName,
      phone: flowState.contactPhone,
      email: flowState.contactEmail,
    });
    setIsSubmitting(false);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-black/40 backdrop-blur-sm flex items-end justify-center">
      <div className="w-full max-w-md rounded-t-2xl bg-background-light shadow-2xl">
        <div className="flex items-center justify-between px-5 pt-6">
          <h2 className="text-2xl font-bold text-slate-900">Behöver du hjälp?</h2>
          <button
            type="button"
            className="rounded-full p-2 text-slate-500 hover:bg-slate-100"
            onClick={() => navigate(-1)}
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="px-5 pb-8 pt-4 space-y-6">
          <a
            className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-colors hover:border-primary"
            href="tel:0771123456"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <span className="material-symbols-outlined">call</span>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Ring oss direkt
                </p>
                <p className="text-lg font-bold text-slate-900">0771-123 456</p>
                <p className="text-sm text-slate-500">Öppet vardagar 09-17</p>
              </div>
            </div>
          </a>

          <div>
            <h3 className="text-lg font-bold text-slate-900">Eller bli uppringd</h3>
            <p className="text-sm text-slate-500">
              Lämna dina uppgifter så kontaktar vi dig inom kort.
            </p>
          </div>

          <div className="space-y-4">
            <FormRow label="Namn" htmlFor="contactName">
              <input
                id="contactName"
                type="text"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
                value={flowState.contactName}
                onChange={(event) => updateFlowState({ contactName: event.target.value })}
              />
            </FormRow>
            <FormRow label="Telefonnummer" htmlFor="contactPhone">
              <input
                id="contactPhone"
                type="tel"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
                value={flowState.contactPhone}
                onChange={(event) => updateFlowState({ contactPhone: event.target.value })}
              />
            </FormRow>
            <FormRow label="E-post" htmlFor="contactEmail">
              <input
                id="contactEmail"
                type="email"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
                value={flowState.contactEmail}
                onChange={(event) => updateFlowState({ contactEmail: event.target.value })}
              />
            </FormRow>
          </div>

          <Button className="w-full" onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? "Skickar..." : "Skicka"}
            <span className="material-symbols-outlined">send</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
