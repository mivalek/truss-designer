import { IBeam, Point } from "../types/ITrussSpecification";

export const degToRad = (angle: number) => (Math.PI * angle) / 180;

export const radToDeg = (rad: number) => (rad * 180) / Math.PI;

export const getY = (xLength: number, angle: number) =>
  xLength * Math.tan(angle);

export const trussLength = (point: Point) =>
  Math.sqrt(point.x * point.x + point.y * point.y);

export const getBoxSize = (beam: IBeam): [number, number, number] => [
  beam.size,
  beam.length,
  beam.size,
];

export function printAngle(rad: number) {
  let deg = Math.abs(90 - radToDeg(rad));
  if (deg > 90) deg = deg - 180;
  let min = (deg % 1) * 60;
  const sec = (min % 1) * 60;
  return `${Math.round(deg)}° ${Math.round(min)}' ${Math.round(sec)}"`;
}
