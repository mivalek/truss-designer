import { Box } from "@react-three/drei";
import React, { Dispatch, ForwardedRef, SetStateAction } from "react";
import { IControl } from "../types/IControls";

function ControlHandle({
  ref,
  control,
  dragging,
  setDragging,
  setHoveredCtrl,
}: {
  ref: ForwardedRef<null>;
  control: IControl;
  dragging: boolean;
  setDragging: Dispatch<SetStateAction<boolean>>;
  setHoveredCtrl: Dispatch<SetStateAction<string | null>>;
}) {
  return (
    <Box
      ref={ref}
      name={control.id}
      args={
        [0, 1, 2].map(() => Math.max(0.25, control.maxSize)) as [
          number,
          number,
          number
        ]
      }
      position={control.position}
      material-color={"#0f0"}
      onPointerOver={(e) => {
        if (dragging) return;
        e.stopPropagation();
        setHoveredCtrl(control.id);
      }}
      onPointerOut={() => {
        if (!dragging) setHoveredCtrl(null);
      }}
      onPointerDown={(e) => {
        e.stopPropagation();
        setDragging(true);
      }}
      userData={{
        axis: control.axis,
        limits: control.limits,
        handleDrag: control.handleDrag,
      }}
    />
  );
}

export default ControlHandle;
