import { RefObject, useRef, useState } from "react";
import CanvasSetup from "./CanvasSetup";
import { IBeam, ITrussSpecification } from "../types/ITrussSpecification";
import { IControls } from "../types/IControls";
import ControlHandle from "./ControlHandle";
import { ISettings } from "../types/ISettings";
import { TrussPreview } from "./Truss.Preview";
import { printAngle } from "../lib/utils";
import { useCursor } from "@react-three/drei";
import { ThreeEvent } from "@react-three/fiber";

function Viewer({
  data,
  settings,
}: {
  data: {
    specs: ITrussSpecification;
    ctrl: IControls;
  };
  settings: ISettings;
}) {
  const [hoveredCtrl, setHoveredCtrl] = useState<string | null>(null);
  const [cameraMoving, setCameraMoving] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [hoveredBeam, setHoveredBeam] = useState<IBeam | null>(null);

  let controlRefs: { [key: string]: RefObject<any> } = {
    pitch: useRef<any>(null),
    width: useRef<any>(null),
    distance: useRef<any>(null),
  };

  useCursor(hoveredCtrl != null || hoveredBeam !== null);

  function handleBeamHover(beam: IBeam) {
    if (!dragging && !cameraMoving) {
      setHoveredBeam(beam);
    }
  }

  // for truss interaction handles
  function handlePointerUp() {
    setDragging(false);
    setHoveredCtrl(null);
  }

  // for truss interaction handles
  function handlePointerMove(e: ThreeEvent<PointerEvent>) {
    if (!dragging || !hoveredCtrl) return;
    const plane = e.intersections.find(
      (el) => el.eventObject.name === "drag-plane"
    );
    if (!plane) return;
    const ctrl = controlRefs[hoveredCtrl].current;
    const limits: [number, number] = ctrl.userData.limits;
    const axis = ctrl.userData.axis as "x" | "y" | "z";
    const pointOnPlane = plane?.point;
    let value = Math.round(pointOnPlane[axis] * 100) / 100;
    if (value < limits[0]) value = limits[0];
    if (value > limits[1]) value = limits[1];
    ctrl.userData.handleDrag(value, e.ctrlKey, e.shiftKey);
  }

  return (
    <>
      {hoveredBeam && (
        <div id="beam-details">
          <div>
            {Math.round(1000 * hoveredBeam?.length).toLocaleString("en-GB", {
              style: "unit",
              unit: "millimeter",
              unitDisplay: "narrow",
            })}
          </div>
          <div>{printAngle(hoveredBeam?.rotation)}</div>
        </div>
      )}
      <CanvasSetup
        beamWidth={data.specs.bottomChord.size}
        dragging={dragging}
        setCameraMoving={setCameraMoving}
        handlePointerMove={handlePointerMove}
        handlePointerUp={handlePointerUp}
      >
        <TrussPreview
          trussSpecs={data.specs}
          hoveredID={hoveredBeam?.id}
          showColour={settings.colour}
          setHoveredBeam={setHoveredBeam}
          handleBeamHover={handleBeamHover}
        />
        {Object.entries(data.ctrl).map(([key, ctrl]) => (
          <ControlHandle
            ref={controlRefs[key]}
            key={key}
            control={ctrl}
            dragging={dragging}
            setDragging={setDragging}
            setHoveredCtrl={setHoveredCtrl}
          />
        ))}
      </CanvasSetup>
    </>
  );
}

export default Viewer;
