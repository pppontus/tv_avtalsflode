import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppShell from "../components/AppShell";
import Button from "../components/Button";
import Card from "../components/Card";
import TopBar from "../components/TopBar";
import { useFlowState } from "../state/FlowStateContext";

export default function PlanPage() {
  const navigate = useNavigate();
  const { flowState, updateFlowState, api } = useFlowState();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    api.getPlans({ area: flowState.area }).then((response) => {
      if (!active) {
        return;
      }
      setPlans(response.plans || []);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [api, flowState.area]);

  const handleSelectPlan = (plan) => {
    updateFlowState({
      planName: plan.name,
      planPrice: plan.price,
      planFee: plan.fee,
    });
    navigate("/bankid");
  };

  return (
    <AppShell
      header={<TopBar title="Välj elavtal" onBack={() => navigate("/address")} />}
      contentClassName="px-4 pb-8"
    >
      <div className="pt-4 pb-6 space-y-2">
        <h1 className="text-[28px] font-bold text-slate-900">Välj ditt elavtal</h1>
        <div className="space-y-1 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">location_on</span>
            <p>
              Baserat på ditt postnummer tillhör du{" "}
              <span className="font-semibold text-slate-900">{flowState.area}</span>.
            </p>
          </div>
          <p className="text-xs text-slate-400">
            Adress: <span className="font-medium text-slate-600">{flowState.addressLine}</span>
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {loading ? (
          <Card className="p-5 animate-pulse">
            <div className="h-5 w-1/3 rounded bg-slate-200"></div>
            <div className="mt-3 h-4 w-2/3 rounded bg-slate-200"></div>
            <div className="mt-6 h-10 w-full rounded bg-slate-200"></div>
          </Card>
        ) : (
          plans.map((plan) => (
            <Card
              key={plan.id}
              className={`overflow-hidden ${plan.recommended ? "border-primary/30" : ""}`}
            >
              {plan.recommended ? (
                <div className="flex items-center gap-2 border-b border-primary/10 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary">
                  <span className="material-symbols-outlined text-base">verified</span>
                  Populärast just nu
                </div>
              ) : null}
              <div className="space-y-4 p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                    <p className="text-sm text-slate-500 mt-1">{plan.description}</p>
                  </div>
                  <div className="rounded-full bg-slate-100 p-2">
                    <span className="material-symbols-outlined text-slate-600">electric_bolt</span>
                  </div>
                </div>
                <div className="border-y border-slate-100 py-3">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-slate-900">
                      {plan.price.split(" ")[0]}
                    </span>
                    <span className="text-sm text-slate-500">
                      {plan.price.split(" ").slice(1).join(" ")}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">{plan.fee} månadsavgift</p>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-green-600">check_circle</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  variant={plan.recommended ? "primary" : "secondary"}
                  onClick={() => handleSelectPlan(plan)}
                >
                  Välj {plan.name}
                </Button>
              </div>
            </Card>
          ))
        )}
      </div>

      <div className="mt-8 rounded-2xl bg-white p-5 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50">
            <span className="material-symbols-outlined text-primary">support_agent</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-slate-900">Behöver du hjälp?</p>
            <p className="text-xs text-slate-500">
              Våra energiexperter hjälper dig att välja rätt.
            </p>
          </div>
          <button
            type="button"
            className="text-sm font-semibold text-primary"
            onClick={() => navigate("/contact")}
          >
            Kontakta oss
          </button>
        </div>
      </div>
    </AppShell>
  );
}
