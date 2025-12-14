import { Vector3 } from "three";

export interface Point {
  x: number;
  y: number;
}

export interface IBeam {
  id: string;
  size: number;
  length: number;
  position: Vector3;
  rotation: number;
  points: [Point, Point];
}

export interface ITrussSpecification {
  topChords: IBeam[];
  verticalMembers: IBeam[];
  diagonalMembers: IBeam[];
  bottomChord: IBeam;
}
