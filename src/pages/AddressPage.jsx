import React from "react";
import { useNavigate } from "react-router-dom";
import AppShell from "../components/AppShell";
import Button from "../components/Button";
import FormRow from "../components/FormRow";
import TopBar from "../components/TopBar";
import { useFlowState } from "../state/FlowStateContext";

export default function AddressPage() {
  const navigate = useNavigate();
  const { flowState, updateFlowState, api } = useFlowState();
  const [isLoading, setIsLoading] = React.useState(false);

  const handleContinue = async () => {
    if (!flowState.addressLine) {
      return;
    }

    setIsLoading(true);
    const response = await api.searchAddress({ query: flowState.addressLine });
    updateFlowState({
      addressLine: response.addressLine,
      addressCity: response.addressCity,
      area: response.area,
    });
    setIsLoading(false);
    navigate("/plan");
  };

  return (
    <AppShell
      header={<TopBar title="Steg 1 av 3" onBack={() => navigate("/")} />}
      contentClassName="px-6 pb-8"
    >
      <div className="flex items-center justify-center gap-2 py-4">
        <div className="h-1.5 flex-1 rounded-full bg-primary shadow-glow"></div>
        <div className="h-1.5 flex-1 rounded-full bg-slate-200"></div>
        <div className="h-1.5 flex-1 rounded-full bg-slate-200"></div>
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <h1 className="text-[32px] font-extrabold leading-tight text-slate-900">
            Var ska du ha el?
          </h1>
          <p className="text-slate-500">
            Sök på din adress för att se vilka elavtal som passar dig bäst.
          </p>
        </div>

        <div className="space-y-4">
          <FormRow label="Gatuadress" htmlFor="addressLine">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary">
                location_on
              </span>
              <input
                id="addressLine"
                type="text"
                className="h-14 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-lg font-medium text-slate-900 focus:border-primary focus:ring-primary"
                placeholder="t.ex. Sveavägen 1..."
                value={flowState.addressLine}
                onChange={(event) => updateFlowState({ addressLine: event.target.value })}
              />
            </div>
          </FormRow>

          <FormRow label="Postnummer & ort" htmlFor="addressCity">
            <input
              id="addressCity"
              type="text"
              className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-base text-slate-900 focus:border-primary focus:ring-primary"
              placeholder="t.ex. 111 57 Stockholm"
              value={flowState.addressCity}
              onChange={(event) => updateFlowState({ addressCity: event.target.value })}
            />
          </FormRow>
        </div>

        <div className="pt-6 space-y-3">
          <Button
            className="w-full text-base"
            onClick={handleContinue}
            disabled={!flowState.addressLine || isLoading}
          >
            {isLoading ? "Hämtar elavtal..." : "Se elavtal"}
            <span className="material-symbols-outlined">arrow_forward</span>
          </Button>
          <button type="button" className="w-full text-center text-sm font-medium text-slate-500">
            Jag vet inte min adress än
          </button>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center gap-2 border-t border-slate-100 pt-6">
        <div className="flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-3 py-1.5">
          <span className="material-symbols-outlined text-green-600">verified_user</span>
          <span className="text-xs font-semibold text-green-700">Tryggt med BankID</span>
        </div>
        <p className="text-center text-[10px] text-slate-400 max-w-[240px]">
          Vi använder säker kryptering för att skydda dina personuppgifter.
        </p>
      </div>
    </AppShell>
  );
}
