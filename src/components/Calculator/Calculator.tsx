import React from "react";
import Display from "./Display";
import Keypad from "./Keypad";

export default function Calculator() {
  return (
    <div className="calculator">
      <Display />
      <Keypad />
    </div>
  );
}
