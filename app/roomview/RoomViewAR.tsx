
"use client";

import { useState } from "react";
import {
  ZapparCanvas,
  ZapparCamera,
  InstantTracker,
} from "@zappar/zappar-react-three-fiber";

export default function RoomViewAR() {
  const [placementMode, setPlacementMode] = useState(true);

  return (
    <main
      style={{
        position: "fixed",
        inset: 0,
        background: "#211810",
        color: "white",
      }}
    >
      <ZapparCanvas>
        <ZapparCamera />

        <InstantTracker placementMode={placementMode}>
          <mesh position={[0, 0, -5]}>
            <boxGeometry args={[0.5, 0.5, 0.5]} />
            <meshStandardMaterial color="#c87943" />
          </mesh>
        </InstantTracker>

        <ambientLight intensity={1.5} />
        <directionalLight position={[2, 4, 5]} intensity={2} />
      </ZapparCanvas>

      <div
        style={{
          position: "absolute",
          top: 25,
          left: 0,
          right: 0,
          textAlign: "center",
          pointerEvents: "none",
        }}
      >
        <h1>Kaaliva RoomView</h1>
        <p>
          {placementMode
            ? "Move your camera to choose a position"
            : "Object placement confirmed"}
        </p>
      </div>

      <button
        onClick={() => setPlacementMode(false)}
        disabled={!placementMode}
        style={{
          position: "absolute",
          bottom: 35,
          left: "50%",
          transform: "translateX(-50%)",
          padding: "15px 28px",
          borderRadius: 30,
          border: "none",
          background: "#c87943",
          color: "white",
          fontSize: 16,
          cursor: "pointer",
        }}
      >
        {placementMode ? "Confirm Placement" : "Placement Confirmed"}
      </button>
    </main>
  );
}
