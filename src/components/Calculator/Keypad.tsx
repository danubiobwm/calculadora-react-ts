import React from "react";
import { useCalculator } from "../../context/CalculatorProvider";
import Key from "./Key";

export default function Keypad() {
  const { append, clear, backspace, compute } = useCalculator();

  return (
    <div className="keypad">
      <Key label="CE" type="clear" onClick={clear} />
      <Key label="C" type="clear" onClick={backspace} />
      <Key label="÷" type="operation" onClick={() => append("÷")} />
      <Key label="×" type="operation" onClick={() => append("×")} />

      <Key label="7" onClick={() => append("7")} />
      <Key label="8" onClick={() => append("8")} />
      <Key label="9" onClick={() => append("9")} />
      <Key label="-" type="operation" onClick={() => append("-")} />

      <Key label="4" onClick={() => append("4")} />
      <Key label="5" onClick={() => append("5")} />
      <Key label="6" onClick={() => append("6")} />
      <Key label="+" type="operation" onClick={() => append("+")} />

      <Key label="1" onClick={() => append("1")} />
      <Key label="2" onClick={() => append("2")} />
      <Key label="3" onClick={() => append("3")} />
      <Key label="=" type="equals" onClick={compute} />

      <Key label="0" onClick={() => append("0")} />
      <Key label="," onClick={() => append(".")} />
    </div>
  );
}
