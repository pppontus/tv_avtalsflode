import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import { createMockApi, type ApiLogEntry, type MockApi } from "../api/mock";
import { initialFlowState, type FlowState } from "./flowState";

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Array<infer _U>
    ? Array<_U>
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

type FlowStatePatch = DeepPartial<FlowState>;

type FlowAction =
  | { type: "patch"; payload: FlowStatePatch }
  | { type: "reset"; payload?: FlowState };

type FlowContextValue = {
  flowState: FlowState;
  updateFlowState: (patch: FlowStatePatch) => void;
  apiLog: ApiLogEntry[];
  api: MockApi;
};

declare global {
  interface Window {
    __flowLog?: ApiLogEntry[];
  }
}

const STORAGE_KEY = "elavtal-flow-state";
const FlowStateContext = createContext<FlowContextValue | null>(null);

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  Object.prototype.toString.call(value) === "[object Object]";

const mergeDeep = <T,>(target: T, patch: DeepPartial<T>): T => {
  if (!isPlainObject(target) || !isPlainObject(patch)) {
    return patch as T;
  }

  const result = { ...target } as Record<string, unknown>;
  Object.entries(patch as Record<string, unknown>).forEach(([key, patchValue]) => {
    const targetValue = (target as Record<string, unknown>)[key];
    if (isPlainObject(patchValue) && isPlainObject(targetValue)) {
      result[key] = mergeDeep(targetValue, patchValue);
      return;
    }
    result[key] = patchValue;
  });

  return result as T;
};

const flowStateReducer = (state: FlowState, action: FlowAction): FlowState => {
  switch (action.type) {
    case "patch":
      return mergeDeep(state, action.payload);
    case "reset":
      return action.payload ? { ...action.payload } : { ...initialFlowState };
    default:
      return state;
  }
};

const loadStoredState = (fallback: FlowState) => {
  if (typeof window === "undefined") {
    return { ...fallback };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { ...fallback };
    }
    const parsed = JSON.parse(raw);
    if (!isPlainObject(parsed)) {
      return { ...fallback };
    }
    return mergeDeep(fallback, parsed as FlowStatePatch);
  } catch {
    return { ...fallback };
  }
};

export const FlowProvider = ({ children }: { children: React.ReactNode }) => {
  const [flowState, dispatch] = useReducer(flowStateReducer, initialFlowState, loadStoredState);
  const [apiLog, setApiLog] = useState<ApiLogEntry[]>([]);
  const stateRef = useRef(flowState);

  useEffect(() => {
    stateRef.current = flowState;
  }, [flowState]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(flowState));
  }, [flowState]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    window.__flowLog = apiLog;
  }, [apiLog]);

  const updateFlowState = useCallback((patch: FlowStatePatch) => {
    dispatch({ type: "patch", payload: patch });
  }, []);

  const logApiCall = useCallback((entry: ApiLogEntry) => {
    setApiLog((prev) => [entry, ...prev]);
  }, []);

  const getState = useCallback(() => stateRef.current, []);

  const api = useMemo(
    () =>
      createMockApi({
        log: logApiCall,
        getState,
      }),
    [getState, logApiCall]
  );

  const value = useMemo(
    () => ({
      flowState,
      updateFlowState,
      apiLog,
      api,
    }),
    [flowState, updateFlowState, apiLog, api]
  );

  return <FlowStateContext.Provider value={value}>{children}</FlowStateContext.Provider>;
};

export const useFlowState = () => {
  const context = useContext(FlowStateContext);
  if (!context) {
    throw new Error("useFlowState must be used within FlowProvider");
  }
  return context;
};
