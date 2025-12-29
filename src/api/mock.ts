import type { FlowState } from "../state/flowState";

export type ApiLogEntry = {
  id: string;
  name: string;
  request: unknown;
  response: unknown;
  timestamp: string;
};

type ApiOptions = {
  log: (entry: ApiLogEntry) => void;
  getState: () => FlowState;
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const createId = () => Math.random().toString(36).slice(2, 10);

const basePlans = [
  {
    id: "timpris",
    name: "Timpris",
    description: "Styr din förbrukning och spara pengar.",
    price: "54 öre/kWh",
    fee: "39 kr",
    recommended: true,
    features: ["Ingen bindningstid", "100% förnybar energi"],
  },
  {
    id: "rorligt",
    name: "Rörligt Månadspris",
    description: "Ett tryggt val som följer marknaden.",
    price: "62 öre/kWh",
    fee: "49 kr",
    recommended: false,
    features: ["Ingen bindningstid", "Månadsvis debitering"],
  },
];

export const createMockApi = ({ log, getState }: ApiOptions) => {
  const record = (name: string, request: unknown, response: unknown) => {
    log({
      id: createId(),
      name,
      request,
      response,
      timestamp: new Date().toISOString(),
    });
  };

  const respond = async (name: string, request: unknown, response: unknown) => {
    await delay(250);
    record(name, request, response);
    return response;
  };

  return {
    searchAddress: async ({ query }: { query: string }) => {
      const response = {
        addressLine: query || getState().addressLine,
        addressCity: getState().addressCity,
        area: getState().area,
      };
      return respond("searchAddress", { query }, response);
    },
    getPlans: async ({ area }: { area: string }) => {
      const response = {
        area,
        plans: basePlans,
      };
      return respond("getPlans", { area }, response);
    },
    startBankId: async ({ method }: { method: string }) => {
      const response = {
        status: "started",
        orderRef: `order_${createId()}`,
        autoStartToken: `auto_${createId()}`,
        method,
      };
      return respond("startBankId", { method }, response);
    },
    confirmBankId: async ({ orderRef }: { orderRef: string }) => {
      const response = {
        status: "complete",
        orderRef,
      };
      return respond("confirmBankId", { orderRef }, response);
    },
    fetchFacility: async () => {
      const response = {
        facilityId: "7359991099991234",
        status: "available",
      };
      return respond("fetchFacility", {}, response);
    },
    submitAgreement: async ({ payload }: { payload: Record<string, unknown> }) => {
      const response = {
        status: "signed",
        agreementId: `agr_${createId()}`,
      };
      return respond("submitAgreement", { payload }, response);
    },
    submitContact: async ({
      name,
      phone,
      email,
    }: {
      name: string;
      phone: string;
      email: string;
    }) => {
      const response = {
        status: "received",
        caseId: `case_${createId()}`,
      };
      return respond("submitContact", { name, phone, email }, response);
    },
    requestCallback: async ({
      name,
      phone,
      email,
    }: {
      name: string;
      phone: string;
      email: string;
    }) => {
      const response = {
        status: "queued",
        caseId: `call_${createId()}`,
      };
      return respond("requestCallback", { name, phone, email }, response);
    },
  };
};

export type MockApi = ReturnType<typeof createMockApi>;
