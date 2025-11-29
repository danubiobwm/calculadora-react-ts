import React from "react";
import { useCalculator } from "../../context/CalculatorProvider";

export default function HistoryPanel() {
  const { history } = useCalculator();

  return (
    <div className="history-panel">
      <h2 className="history-title">Histórico de Operações</h2>

      {history.map((item) => (
        <div key={item.id} className="history-item">
          {item.expression} = {item.result}
        </div>
      ))}
    </div>
  );
}
