import { IBeam, ITrussSpecification } from "../types/ITrussSpecification";
import { Euler } from "three";
import Beam from "./Beam";
import { Dispatch, SetStateAction } from "react";

export function TrussPreview({
  trussSpecs,
  showColour,
  hoveredID,
  setHoveredBeam,
  handleBeamHover,
}: {
  trussSpecs: ITrussSpecification;
  showColour: boolean;
  hoveredID?: string;
  setHoveredBeam: Dispatch<SetStateAction<IBeam | null>>;
  handleBeamHover(beam: IBeam): void;
}) {
  return (
    <>
      {/* scale to prevent z-fighting */}
      <group scale={[1, 1, 1.015]}>
        <Beam
          name={trussSpecs.bottomChord.id}
          length={trussSpecs.bottomChord.length}
          width={trussSpecs.bottomChord.size}
          position={trussSpecs.bottomChord.position}
          rotation={new Euler(0, 0, trussSpecs.bottomChord.rotation)}
          color={
            showColour || hoveredID === trussSpecs.bottomChord.id
              ? "yellow"
              : undefined
          }
        />
      </group>
      <group scale={[1, 1, 1.01]}>
        {trussSpecs.topChords?.map((beam) => (
          <Beam
            name={beam.id}
            key={beam.id}
            length={beam.length}
            width={beam.size}
            position={beam.position}
            rotation={new Euler(0, 0, beam.rotation)}
            color={showColour || hoveredID === beam.id ? "red" : undefined}
            onPointerOver={() => handleBeamHover(beam)}
            onPointerOut={() => setHoveredBeam(null)}
          />
        ))}
      </group>
      <group scale={[1, 1, 1.005]}>
        {trussSpecs.verticalMembers?.map((beam) => (
          <Beam
            key={beam.id}
            name={beam.id}
            length={beam.length}
            width={beam.size}
            position={beam.position}
            rotation={new Euler(0, 0, beam.rotation)}
            color={showColour || hoveredID === beam.id ? "green" : undefined}
            onPointerOver={() => handleBeamHover(beam)}
            onPointerOut={() => setHoveredBeam(null)}
          />
        ))}
      </group>
      <group>
        {trussSpecs.diagonalMembers?.map((beam) => (
          <Beam
            key={beam.id}
            name={beam.id}
            length={beam.length}
            width={beam.size}
            position={beam.position}
            rotation={new Euler(0, 0, beam.rotation)}
            color={showColour || hoveredID === beam.id ? "blue" : undefined}
            onPointerOver={() => handleBeamHover(beam)}
            onPointerOut={() => setHoveredBeam(null)}
          />
        ))}
      </group>
    </>
  );
}
