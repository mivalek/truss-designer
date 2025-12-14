import React, { useEffect, useState } from "react";

type TInputProps = {
  label: string;
  value: number;
  limits: [number, number];
  step: number;
  setter: (value: React.SetStateAction<number>) => void;
};
export default function Input(props: TInputProps) {
  const [inputValue, setInputValue] = useState(props.value.toString());
  const [isValid, setIsValid] = useState(true);

  useEffect(() => {
    setInputValue(props.value.toString());
  }, [props.value]);
  return (
    <div className="input">
      <label>{props.label}</label>
      <input
        type="text"
        className={isValid ? "" : "invalid"}
        value={inputValue}
        onChange={(e) => {
          let userValue = e.target.value;
          if (userValue === ".") userValue = "0.";
          if (userValue.endsWith(".")) {
            setInputValue(userValue);
            return;
          }
          let numValue = Number(userValue);
          if (isNaN(numValue)) return;
          setInputValue(userValue);
          if (numValue < props.limits[0] || numValue > props.limits[1]) {
            setIsValid(false);
            return;
          }
          setIsValid(true);
          props.setter(numValue);
        }}
        onKeyDown={(e) => {
          if (!e.code.startsWith("Arrow")) return;
          const prevValue = Number(props.value);
          const arrowDir = e.code.toLowerCase().replace("arrow", "");
          if (["left", "right"].includes(arrowDir)) return;
          if (
            (prevValue >= props.limits[1] && arrowDir === "up") ||
            (prevValue <= props.limits[0] && arrowDir === "down")
          )
            return;
          const factor = arrowDir === "up" ? 1 : -1;
          const newValue =
            Math.round((prevValue + props.step * factor) * 100) / 100;
          props.setter(newValue);
        }}
      />
    </div>
  );
}
