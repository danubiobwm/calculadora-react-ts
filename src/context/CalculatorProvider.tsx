import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import useCalculatorLogic from "../hooks/useCalculatorLogic";

type Ctx = ReturnType<typeof useCalculatorLogic>;
const CalculatorContext = createContext<Ctx | null>(null);

export function useCalculator() {
  const ctx = useContext(CalculatorContext);
  if (!ctx) throw new Error("useCalculator must be used within Provider");
  return ctx;
}

export default function CalculatorProvider({
  children,
}: {
  children: ReactNode;
}) {
  const api = useCalculatorLogic();

  useEffect(() => {
    localStorage.setItem("calc_history", JSON.stringify(api.history));
  }, [api.history]);

  useEffect(() => {
    const saved = localStorage.getItem("calc_history");
    if (saved) {
      try {
        api.setHistory(JSON.parse(saved));
      } catch {}
    }
  }, []);

  const value = useMemo(() => api, [api]);

  return (
    <CalculatorContext.Provider value={value}>
      {children}
    </CalculatorContext.Provider>
  );
}
