import React, { Dispatch, SetStateAction } from "react";
import { Canvas, ThreeEvent } from "@react-three/fiber";
import {
  Grid,
  MeshDiscardMaterial,
  OrbitControls,
  Plane,
} from "@react-three/drei";
import { Vector3 } from "three";

export default function CanvasSetup({
  children,
  beamWidth,
  dragging,
  setCameraMoving,
  handlePointerMove,
  handlePointerUp,
}: {
  children?: React.ReactNode;
  beamWidth: number;
  dragging: boolean;
  setCameraMoving: Dispatch<SetStateAction<boolean>>;
  handlePointerMove: (e: ThreeEvent<PointerEvent>) => void;
  handlePointerUp: () => void;
}) {
  return (
    <Canvas
      camera={{
        position: [0.5, 4, 20],
        fov: 50,
      }}
      frameloop="demand"
    >
      <OrbitControls
        enabled={!dragging}
        maxPolarAngle={Math.PI / 2}
        target={[0, 3, 0]}
        onStart={() => setCameraMoving(true)}
        onEnd={() => setCameraMoving(false)}
      />
      <directionalLight position={[50, 2, 3]} intensity={10} />
      <ambientLight intensity={0.5} />
      {/* invisible plane for interacting with the truss */}
      <Plane
        args={[1000, 1000]}
        name="drag-plane"
        material-side="DoubleSide"
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        <MeshDiscardMaterial />
      </Plane>
      <Grid
        // infiniteGrid={true}
        args={[50, 50]}
        sectionSize={5}
        sectionColor={"#666"}
        cellSize={1}
        cellColor={"#777"}
        position={new Vector3(0, -beamWidth, 0)}
      />
      {children}
    </Canvas>
  );
}
