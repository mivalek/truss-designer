import { Box, ShapeProps } from "@react-three/drei";
import { BoxGeometry, ColorRepresentation, Vector3 } from "three";

export type TBeamProps = ShapeProps<typeof BoxGeometry> & {
  color?: ColorRepresentation;
  length: number;
  width: number;
  position: Vector3;
};

function Beam(props: TBeamProps) {
  const { color, position, length, width, rotation, ...rest } = props;
  const groupPos = new Vector3(position.x, 0, 0);
  const boxPos = new Vector3(0, length / 2, 0);
  return (
    <group position={groupPos} rotation={rotation}>
      <Box position={boxPos} scale={[width, length, width]} {...rest}>
        <meshStandardMaterial color={color ? color : "#fff"} />
      </Box>
    </group>
  );
}

export default Beam;
