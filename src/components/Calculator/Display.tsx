import React from "react";
import { useCalculator } from "../../context/CalculatorProvider";

export default function Display() {
  const { expression, result } = useCalculator();

  return (
    <div className="display">
      <div className="display-expression">{expression || "0"}</div>
      <div className="display-result">{result || ""}</div>
    </div>
  );
}
