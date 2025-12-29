export type AddressType = "registered" | "other";
export type SignupMethod = "bankid" | "manual";
export type FacilityMethod = "auto" | "manual";
export type BinaryChoice = "ja" | "nej" | null;

export type FlowState = {
  addressLine: string;
  addressCity: string;
  area: string;
  planName: string;
  planPrice: string;
  planFee: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  moveInDate: string;
  signupMethod: SignupMethod;
  addressType: AddressType;
  hasContract: BinaryChoice;
  gridContract: BinaryChoice;
  facilityMethod: FacilityMethod;
  addOnSelected: boolean;
  addOnArea: string;
  consentAccepted: boolean;
  bankIdOrderRef: string | null;
};

export const initialFlowState: FlowState = {
  addressLine: "Storgatan 1",
  addressCity: "123 45 Stockholm",
  area: "elområde SE3 (Stockholm)",
  planName: "Timpris",
  planPrice: "54 öre/kWh",
  planFee: "39 kr",
  contactName: "Anna Andersson",
  contactPhone: "070 123 45 67",
  contactEmail: "namn@exempel.se",
  moveInDate: "2023-11-01",
  signupMethod: "bankid",
  addressType: "registered",
  hasContract: null,
  gridContract: null,
  facilityMethod: "auto",
  addOnSelected: true,
  addOnArea: "",
  consentAccepted: false,
  bankIdOrderRef: null,
};

export const resolveAddressFull = (state: FlowState) => {
  const parts = [state.addressLine, state.addressCity].filter(Boolean);
  return parts.join(", ");
};
