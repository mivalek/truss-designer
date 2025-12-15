import { Vector3 } from "three";
import { TLimit } from "./ILimits";
import { ITrussSpecification } from "./ITrussSpecification";

export interface IControl {
  id: string;
  position: Vector3;
  axis: "x" | "y" | "z";
  limits: TLimit;
  maxSize: number;
  handleDrag: (value: number, ctrlKey: boolean, shiftKey: boolean) => void;
}
export interface IControls {
  width: IControl;
  pitch: IControl;
  distance: IControl;
}

export interface IData {
  specs: ITrussSpecification;
  ctrl: IControls;
}
