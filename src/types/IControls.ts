// import { Vector3 } from "@react-three/fiber";

import { Vector3 } from "three";
import { TLimit } from "./ILimits";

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
