import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import AppShell from "../components/AppShell";
import Button from "../components/Button";
import TopBar from "../components/TopBar";
import { useFlowState } from "../state/FlowStateContext";

export default function BankIdPage() {
  const navigate = useNavigate();
  const { flowState, updateFlowState, api } = useFlowState();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialStep = searchParams.get("step") === "sign" ? "sign" : "start";
  const [step, setStep] = useState(initialStep);
  const [isLoading, setIsLoading] = useState(false);

  const goToStep = (nextStep) => {
    setStep(nextStep);
    setSearchParams(nextStep === "sign" ? { step: "sign" } : {});
  };

  const handleStartBankId = async () => {
    setIsLoading(true);
    const response = await api.startBankId({ method: "bankid" });
    updateFlowState({ signupMethod: "bankid", bankIdOrderRef: response.orderRef });
    setIsLoading(false);
    goToStep("sign");
  };

  const handleManual = () => {
    updateFlowState({ signupMethod: "manual" });
    navigate("/confirm?view=1");
  };

  const handleSign = async () => {
    if (!flowState.bankIdOrderRef) {
      return;
    }
    setIsLoading(true);
    await api.confirmBankId({ orderRef: flowState.bankIdOrderRef });
    setIsLoading(false);
    navigate("/confirm?view=2");
  };

  return (
    <AppShell
      header={
        <TopBar
          title={step === "sign" ? "Signering" : "Teckna elavtal"}
          onBack={() => navigate("/plan")}
          right={
            step === "sign" ? (
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
                onClick={() => navigate("/plan")}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            ) : null
          }
        />
      }
      contentClassName="px-6 pb-24"
    >
      {step === "start" ? (
        <div className="space-y-8">
          <div className="flex items-center justify-center gap-2 pt-4">
            <div className="h-2 w-8 rounded-full bg-primary"></div>
            <div className="h-2 w-2 rounded-full bg-slate-200"></div>
            <div className="h-2 w-2 rounded-full bg-slate-200"></div>
          </div>

          <div className="flex flex-col items-center text-center gap-4">
            <div className="rounded-2xl bg-blue-50 p-6">
              <span className="material-symbols-outlined text-6xl text-primary">fingerprint</span>
            </div>
            <h1 className="text-[28px] font-bold text-slate-900">Fyll i automatiskt med BankID</h1>
            <p className="text-slate-500 max-w-[320px]">
              Signera snabbt och säkert. Vi hämtar dina uppgifter direkt från folkbokföringen.
            </p>
          </div>

          <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <h3 className="text-base font-bold text-slate-900">Slipper krångel</h3>
                <p className="text-sm text-slate-500 mt-1">
                  Allt fylls i automatiskt när du använder BankID.
                </p>
              </div>
              <div className="h-12 w-12 rounded-full bg-green-50 flex items-center justify-center">
                <span className="material-symbols-outlined text-green-600 text-2xl">
                  check_circle
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
            <span className="material-symbols-outlined text-sm">lock</span>
            Krypterad och säker dataöverföring
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center text-center gap-4 pt-6">
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-primary/20 animate-ping"></div>
            <div className="relative flex h-28 w-28 items-center justify-center rounded-2xl bg-gradient-to-br from-[#137fec] to-[#0b4d8f] shadow-lg">
              <span className="material-symbols-outlined text-white text-[56px]">fingerprint</span>
            </div>
          </div>
          <h1 className="text-[28px] font-bold text-slate-900">Öppna ditt BankID</h1>
          <p className="text-slate-500 max-w-[320px]">
            Bekräfta din identitet för att slutföra elavtalet. Öppna BankID-appen och signera.
          </p>
        </div>
      )}

      <div className="mt-8 space-y-3">
        {step === "start" ? (
          <>
            <Button className="w-full" onClick={handleStartBankId} disabled={isLoading}>
              <span className="material-symbols-outlined">fingerprint</span>
              {isLoading ? "Startar..." : "Fortsätt med BankID"}
            </Button>
            <button
              type="button"
              className="w-full text-center text-sm font-semibold text-slate-500"
              onClick={handleManual}
            >
              Jag vill fylla i manuellt
            </button>
          </>
        ) : (
          <>
            <Button className="w-full" onClick={handleSign} disabled={isLoading}>
              {isLoading ? "Väntar på BankID..." : "Öppna BankID"}
            </Button>
            <button
              type="button"
              className="w-full text-center text-sm font-semibold text-primary"
              onClick={() => navigate("/confirm?view=2")}
            >
              Jag har BankID på en annan enhet
            </button>
          </>
        )}
      </div>
    </AppShell>
  );
}
