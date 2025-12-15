import { useMemo, useState } from "react";
import "./App.css";
import { IBeam, ITrussSpecification, Point } from "./types/ITrussSpecification";
import { Vector3 } from "three";
import { IControls } from "./types/IData";
import { ILimits, TLimit } from "./types/ILimits";
import Input from "./Input";
import Palette from "./icons/Palette";
import { getY, trussLength } from "./lib/utils";
import { degToRad, radToDeg } from "three/src/math/MathUtils";
import Viewer from "./components/Viewer";

function App() {
  const [trussWidth, setTrussWidth] = useState(20);
  const [pitch, setPitch] = useState(20);
  const [beamWidth, setBeamWidth] = useState(10);
  const [useColour, setUseColour] = useState(false);
  const [maxPanelSpacing, setMaxPanelSpacing] = useState(1.5);

  const halfWidth = trussWidth / 2;
  const angleInRad = degToRad(pitch);
  const trussHeight = getY(halfWidth, angleInRad);
  const beamWidthInMetres = beamWidth / 100;
  const nPanels = Math.ceil(halfWidth / maxPanelSpacing);
  const panelSpacing = halfWidth / nPanels;

  const settings = useMemo(() => ({ colour: useColour }), [useColour]);

  // parameter value limits
  const limits: ILimits = useMemo(() => {
    const pitch: TLimit = [17, 45];
    const halfWidth: TLimit = [2.5, 20];
    const pitchRatio = pitch.map((x) =>
      getY(trussWidth / 2, degToRad(x))
    ) as TLimit;
    const spacing: TLimit = [0.5, trussWidth / 4];
    const beamWidth: TLimit = [3.8, 11.5];
    return {
      halfWidth,
      pitch,
      pitchRatio,
      spacing,
      beamWidth,
    };
  }, [trussWidth]);

  const specs: ITrussSpecification = useMemo(() => {
    const apexPoint: Point = { x: 0, y: trussHeight };
    const heightFactor = getY(panelSpacing, angleInRad);
    const bottomChord: IBeam = {
      length: trussWidth,
      position: new Vector3(halfWidth),
      rotation: degToRad(90),
      size: beamWidthInMetres,
      id: "bottom-chord",
      points: [
        { x: -trussWidth, y: 0 },
        { x: trussWidth, y: 0 },
      ],
    };
    const topChords: IBeam[] = [
      {
        id: "top-right-chord",
        length: trussLength({ x: halfWidth, y: trussHeight }),
        position: new Vector3(halfWidth),
        rotation: degToRad(90 - pitch),
        size: beamWidthInMetres,
        points: [{ x: halfWidth, y: 0 }, apexPoint],
      },
      {
        id: "top-left-chord",
        length: trussLength({ x: halfWidth, y: trussHeight }),
        position: new Vector3(-halfWidth),
        rotation: degToRad(pitch - 90),
        size: beamWidthInMetres,
        points: [
          {
            x: -halfWidth,
            y: 0,
          },
          apexPoint,
        ],
      },
    ];

    // initialise with middle (axial) member
    const verticalMembers: IBeam[] = [
      {
        id: "axial-member",
        length: trussHeight,
        position: new Vector3(0),
        rotation: 0,
        size: beamWidthInMetres,
        points: [{ x: 0, y: 0 }, apexPoint],
      },
    ];
    const diagonalMembers: IBeam[] = [];
    for (let i = 1; i < nPanels; i++) {
      // add members and their mirrors
      for (let j of [-1, 1]) {
        // vertical members
        let verticalX = i * panelSpacing * j;
        const yCoord = (nPanels - i) * heightFactor;
        const endPoint: Point = { x: verticalX, y: yCoord };
        verticalMembers.push({
          id: (j > 0 ? "right" : "left") + "-vertical-member" + i,
          length: yCoord,
          position: new Vector3(verticalX),
          rotation: 0,
          size: beamWidthInMetres,
          points: [{ x: verticalX, y: 0 }, endPoint],
        });
        // diagonal members
        const diagonalX = (i - 1) * panelSpacing * j;
        const length = trussLength({ x: panelSpacing, y: yCoord });
        const theta = Math.atan2(yCoord, panelSpacing) - degToRad(90);
        const diagonalMember: IBeam = {
          id: (j > 0 ? "right" : "left") + "-diagonal-member" + i,
          length,
          position: new Vector3(diagonalX),
          rotation: theta * j,
          size: beamWidthInMetres,
          points: [{ x: diagonalX, y: 0 }, endPoint],
        };
        diagonalMembers.push(diagonalMember);
      }
    }

    return {
      topChords,
      diagonalMembers,
      verticalMembers,
      bottomChord,
    };
  }, [
    trussWidth,
    halfWidth,
    trussHeight,
    beamWidthInMetres,
    pitch,
    angleInRad,
    nPanels,
    panelSpacing,
  ]);

  const controls: IControls = useMemo(
    () => ({
      width: {
        id: "width",
        position: new Vector3(halfWidth, 0, 0),
        axis: "x",
        limits: limits.halfWidth,
        maxSize: beamWidthInMetres * 1.1,
        handleDrag: (
          newHalfWidth: number,
          ctrlKey: boolean,
          shiftKey: boolean
        ) => {
          if (shiftKey) newHalfWidth = Math.round(newHalfWidth);

          if (ctrlKey) {
            const scale = newHalfWidth / halfWidth;
            const newPanelSpacing = panelSpacing * scale;
            if (
              limits.spacing[0] < newPanelSpacing &&
              newPanelSpacing < limits.spacing[1]
            ) {
              setMaxPanelSpacing((prev) => prev * scale);
              setTrussWidth(newHalfWidth * 2);
            }
          } else setTrussWidth(newHalfWidth * 2);
        },
      },
      pitch: {
        id: "pitch",
        position: new Vector3(0, trussHeight, 0),
        axis: "y",
        limits: limits.pitchRatio,
        maxSize: beamWidthInMetres * 1.1,
        handleDrag: (apex: number, ctrlKey: boolean, shiftKey: boolean) => {
          let newPitch = radToDeg(Math.atan2(apex, halfWidth));
          if (shiftKey) {
            newPitch = Math.round(newPitch);
          } else {
            newPitch = Math.round(newPitch * 10) / 10;
          }

          setPitch(newPitch);
        },
      },
      distance: {
        id: "distance",
        position: new Vector3(panelSpacing, 0, 0),
        axis: "x",
        limits: limits.spacing,
        maxSize: beamWidthInMetres * 1.1,
        handleDrag: (dist: number, ctrlKey: boolean, shiftKey: boolean) => {
          if (shiftKey) dist = Math.round(dist);
          setMaxPanelSpacing(dist);
        },
      },
    }),
    [halfWidth, trussHeight, beamWidthInMetres, panelSpacing, limits]
  );
  return (
    <div className="App">
      <header className="App-header">
        <Input
          value={trussWidth}
          label="Truss width (m)"
          limits={limits.halfWidth.map((x) => x * 2) as [number, number]}
          setter={setTrussWidth}
          step={0.01}
        />
        <Input
          value={pitch}
          label="Pitch (deg)"
          limits={limits.pitch}
          setter={setPitch}
          step={0.1}
        />
        <Input
          value={maxPanelSpacing}
          label="Max panel width (m)"
          limits={limits.spacing}
          setter={setMaxPanelSpacing}
          step={0.01}
        />
        <Input
          value={beamWidth}
          label="Beam width (cm)"
          limits={limits.beamWidth}
          setter={setBeamWidth}
          step={0.1}
        />
        <button
          id="colour-button"
          className={useColour ? "active" : ""}
          onClick={() => {
            setUseColour(!useColour);
          }}
        >
          <Palette />
        </button>
      </header>
      <Viewer data={{ specs, ctrl: controls }} settings={settings} />
    </div>
  );
}

export default App;
