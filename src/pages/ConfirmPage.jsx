import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import AppShell from "../components/AppShell";
import Button from "../components/Button";
import FooterActions from "../components/FooterActions";
import FormRow from "../components/FormRow";
import TopBar from "../components/TopBar";
import { useFlowState } from "../state/FlowStateContext";
import { resolveAddressFull } from "../state/flowState";

const viewOptions = [
  { value: 1, label: "Bas" },
  { value: 2, label: "Frågor" },
  { value: 3, label: "Summering" },
];

export default function ConfirmPage() {
  const navigate = useNavigate();
  const { flowState, updateFlowState, api } = useFlowState();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialView = Number(searchParams.get("view")) || 1;
  const [view, setView] = useState(initialView);
  const [submitting, setSubmitting] = useState(false);
  const [facilityFetched, setFacilityFetched] = useState(false);

  useEffect(() => {
    setSearchParams({ view: String(view) });
  }, [setSearchParams, view]);

  useEffect(() => {
    if (view < 2 || facilityFetched) {
      return;
    }
    api.fetchFacility().then(() => setFacilityFetched(true));
  }, [api, facilityFetched, view]);

  const handleNext = async () => {
    if (view < 3) {
      setView(view + 1);
      return;
    }

    setSubmitting(true);
    await api.submitAgreement({ payload: flowState });
    setSubmitting(false);
    navigate("/success");
  };

  return (
    <AppShell
      header={<TopBar title="Bekräfta uppgifter" onBack={() => navigate("/bankid")} />}
      contentClassName="px-5 pb-28"
      footer={
        <FooterActions>
          <Button className="w-full" onClick={handleNext} disabled={submitting}>
            {view < 3 ? (
              <>
                {view === 1 ? "Gå vidare" : "Fortsätt"}
                <span className="material-symbols-outlined">arrow_forward</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined">lock</span>
                {submitting ? "Signerar..." : "Signera med BankID"}
              </>
            )}
          </Button>
        </FooterActions>
      }
    >
      <div className="flex items-center justify-center gap-2 py-4">
        {[1, 2, 3, 4].map((step, index) => (
          <div
            key={step}
            className={`h-1.5 w-8 rounded-full ${index < view ? "bg-primary" : "bg-slate-200"}`}
          ></div>
        ))}
      </div>

      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs">
        <span className="font-semibold uppercase tracking-wider text-slate-500">Demo-läge</span>
        <div className="flex gap-2">
          {viewOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setView(option.value)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                view === option.value
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-slate-200 bg-slate-100 text-slate-500"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <section className="mt-6 space-y-3">
        <h3 className="flex items-center gap-2 text-lg font-bold">
          <span className="material-symbols-outlined text-primary">badge</span>
          Avtalstecknare
        </h3>
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Namn</p>
          <p className="text-base font-semibold text-slate-900">{flowState.contactName}</p>
          <div className="mt-4 h-px bg-slate-200"></div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Personnummer
          </p>
          <div className="flex items-center gap-2">
            <p className="text-base font-mono tracking-widest text-slate-900">19901020-••••</p>
            <span className="material-symbols-outlined text-green-600">check_circle</span>
          </div>
        </div>
      </section>

      <section className="mt-6 space-y-3">
        <h3 className="flex items-center gap-2 text-lg font-bold">
          <span className="material-symbols-outlined text-primary">contact_mail</span>
          Kontaktuppgifter
        </h3>
        <div className="space-y-4">
          <FormRow label="Mobilnummer" htmlFor="contactPhone">
            <input
              id="contactPhone"
              type="tel"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 focus:border-primary focus:ring-primary"
              value={flowState.contactPhone}
              onChange={(event) => updateFlowState({ contactPhone: event.target.value })}
            />
          </FormRow>
          <FormRow label="E-postadress" htmlFor="contactEmail" helper="Vi skickar avtalet hit.">
            <input
              id="contactEmail"
              type="email"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 focus:border-primary focus:ring-primary"
              value={flowState.contactEmail}
              onChange={(event) => updateFlowState({ contactEmail: event.target.value })}
            />
          </FormRow>
        </div>
      </section>

      <section className="mt-6 space-y-3">
        <h3 className="flex items-center gap-2 text-lg font-bold">
          <span className="material-symbols-outlined text-primary">home_pin</span>
          Leveransadress
        </h3>
        <div className="space-y-3">
          <label className="flex items-start gap-3 rounded-xl border-2 border-primary bg-primary/5 p-4">
            <input
              type="radio"
              name="addressType"
              checked={flowState.addressType === "registered"}
              onChange={() => updateFlowState({ addressType: "registered" })}
              className="mt-1"
            />
            <div className="flex-1">
              <p className="text-sm font-semibold text-slate-900">Folkbokförd adress</p>
              <p className="text-sm text-slate-500">{resolveAddressFull(flowState)}</p>
            </div>
            <span className="material-symbols-outlined text-primary">check_circle</span>
          </label>
          <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <input
              type="radio"
              name="addressType"
              checked={flowState.addressType === "other"}
              onChange={() => updateFlowState({ addressType: "other" })}
              className="mt-1"
            />
            <span className="text-sm font-medium text-slate-900">Annan adress</span>
          </label>
        </div>
      </section>

      {view >= 2 ? (
        <section className="mt-6 space-y-4 rounded-xl border border-blue-100 bg-blue-50/50 p-5">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <span className="material-symbols-outlined text-primary">help</span>
            Vi behöver veta en sak till
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-slate-900">Har du elavtal på adressen idag?</p>
              <div className="mt-2 flex gap-2">
                {["Ja", "Nej"].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => updateFlowState({ hasContract: option.toLowerCase() })}
                    className={`flex-1 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                      flowState.hasContract === option.toLowerCase()
                        ? "border-primary bg-primary text-white"
                        : "border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-blue-100 pt-4">
              <p className="text-sm font-medium text-slate-900">Står du på elnätsavtalet?</p>
              <div className="mt-2 flex gap-2">
                {["Ja", "Nej", "Osäker"].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => updateFlowState({ gridContract: option.toLowerCase() })}
                    className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                      flowState.gridContract === option.toLowerCase()
                        ? "border-primary bg-primary text-white"
                        : "border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-blue-100 pt-4">
              <p className="text-sm font-medium text-slate-900">När får du tillträde?</p>
              <input
                type="date"
                className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm"
                value={flowState.moveInDate}
                onChange={(event) => updateFlowState({ moveInDate: event.target.value })}
              />
            </div>
          </div>
        </section>
      ) : null}

      <section className="mt-6 space-y-3">
        <h3 className="flex items-center gap-2 text-lg font-bold">
          <span className="material-symbols-outlined text-primary">electric_meter</span>
          Anläggning
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => updateFlowState({ facilityMethod: "auto" })}
            className={`flex h-32 flex-col items-center justify-center rounded-xl border-2 p-4 text-center ${
              flowState.facilityMethod === "auto"
                ? "border-primary bg-primary/5"
                : "border-slate-200 bg-white"
            }`}
          >
            <span className="material-symbols-outlined text-primary">magic_button</span>
            <span className="mt-2 text-sm font-semibold">Hämta automatiskt</span>
          </button>
          <button
            type="button"
            onClick={() => updateFlowState({ facilityMethod: "manual" })}
            className={`flex h-32 flex-col items-center justify-center rounded-xl border p-4 text-center ${
              flowState.facilityMethod === "manual"
                ? "border-primary bg-primary/5"
                : "border-slate-200 bg-white"
            }`}
          >
            <span className="material-symbols-outlined text-slate-500">edit_document</span>
            <span className="mt-2 text-sm font-medium">Fyll i manuellt</span>
          </button>
        </div>
        <div className="rounded-lg bg-blue-50 p-3 text-xs text-slate-600">
          Vi hämtar dina anläggningsuppgifter automatiskt via fullmakt.
        </div>
      </section>

      {view >= 3 ? (
        <>
          <section className="mt-6 space-y-3">
            <h3 className="flex items-center gap-2 text-lg font-bold">
              <span className="material-symbols-outlined text-primary">list_alt</span>
              Summering
            </h3>
            <div className="rounded-xl border border-slate-100 bg-slate-50 text-sm">
              <div className="border-b border-slate-200 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Avtal
                </p>
                <p className="font-semibold text-slate-900">{flowState.planName}</p>
                <p className="text-slate-500">{flowState.planPrice}</p>
              </div>
              <div className="border-b border-slate-200 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Kontakt
                </p>
                <p className="font-semibold text-slate-900">{flowState.contactName}</p>
                <p className="text-slate-500">{flowState.contactPhone}</p>
                <p className="text-slate-500">{flowState.contactEmail}</p>
              </div>
              <div className="p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Adress
                </p>
                <p className="font-semibold text-slate-900">{flowState.addressLine}</p>
                <p className="text-slate-500">{flowState.addressCity}</p>
              </div>
            </div>
          </section>

          <section className="mt-6 space-y-3">
            <h3 className="flex items-center gap-2 text-lg font-bold">
              <span className="material-symbols-outlined text-primary">add_circle</span>
              Tillval
            </h3>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-base font-bold text-slate-900">Bixia Nära</p>
                  <p className="text-sm text-slate-500">Välj el från en lokal producent</p>
                  <p className="text-xs font-semibold text-primary mt-1">+19 kr/mån</p>
                </div>
                <label className="inline-flex cursor-pointer items-center">
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={flowState.addOnSelected}
                    onChange={(event) => updateFlowState({ addOnSelected: event.target.checked })}
                  />
                  <span
                    className={`h-6 w-11 rounded-full transition-colors ${
                      flowState.addOnSelected ? "bg-green-600" : "bg-slate-200"
                    }`}
                  ></span>
                </label>
              </div>
              <div className="mt-4">
                <label className="text-sm font-medium text-slate-900">Välj område</label>
                <select
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                  value={flowState.addOnArea}
                  onChange={(event) => updateFlowState({ addOnArea: event.target.value })}
                >
                  <option value="">Välj...</option>
                  <option value="Södermanland">Södermanland</option>
                  <option value="Östergötland">Östergötland</option>
                  <option value="Västra Götaland">Västra Götaland</option>
                </select>
              </div>
            </div>
          </section>

          <section className="mt-6 rounded-xl border border-orange-200 bg-orange-50 p-4">
            <label className="flex items-start gap-3 text-sm text-slate-600">
              <input
                type="checkbox"
                className="mt-1"
                checked={flowState.consentAccepted}
                onChange={(event) => updateFlowState({ consentAccepted: event.target.checked })}
              />
              Jag godkänner allmänna villkor och ger fullmakt till Bixia.
            </label>
          </section>
        </>
      ) : null}
    </AppShell>
  );
}
