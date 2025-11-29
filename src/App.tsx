import React from "react";
import CalculatorProvider from "./context/CalculatorProvider";
import Calculator from "./components/Calculator/Calculator";
import HistoryPanel from "./components/History/HistoryPanel";

export default function App() {
  return (
    <div className="app-container">
      <CalculatorProvider>
        <Calculator />
        <HistoryPanel />
      </CalculatorProvider>
    </div>
  );
}
