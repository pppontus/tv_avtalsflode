import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import DataFlowPanel from "./components/DataFlowPanel";
import { FlowProvider } from "./state/FlowStateContext";
import AddressPage from "./pages/AddressPage";
import AssistPage from "./pages/AssistPage";
import BankIdPage from "./pages/BankIdPage";
import ConfirmPage from "./pages/ConfirmPage";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import PlanPage from "./pages/PlanPage";
import SuccessPage from "./pages/SuccessPage";

export default function App() {
  return (
    <FlowProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/address" element={<AddressPage />} />
        <Route path="/plan" element={<PlanPage />} />
        <Route path="/bankid" element={<BankIdPage />} />
        <Route path="/confirm" element={<ConfirmPage />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/assist" element={<AssistPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <DataFlowPanel />
    </FlowProvider>
  );
}
