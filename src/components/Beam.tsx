import { Box, ShapeProps } from "@react-three/drei";
import { BoxGeometry, ColorRepresentation } from "three";

export type TBeamProps = ShapeProps<typeof BoxGeometry> & {
  color?: ColorRepresentation;
};

function Beam(props: TBeamProps) {
  const { color, ...rest } = props;
  return (
    <Box {...rest}>
      <meshStandardMaterial color={color ? color : "#fff"} />
    </Box>
  );
}

export default Beam;
