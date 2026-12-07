"use client";

import { useEffect, useRef, useState } from "react";

const MODEL_SRC = "/models/frame.glb";

type ModelViewerElement = HTMLElement & {
  activateAR: () => Promise<void>;
  canActivateAR: boolean;
  loaded: boolean;
};

type ModelViewerAttributes = React.DetailedHTMLProps<
  React.HTMLAttributes<ModelViewerElement>,
  ModelViewerElement
> & {
  src?: string;
  alt?: string;
  ar?: boolean;
  "ar-modes"?: string;
  "ar-placement"?: "floor" | "wall";
  "ar-scale"?: "auto" | "fixed";
  "camera-controls"?: boolean;
  "touch-action"?: string;
  "shadow-intensity"?: string;
  "environment-image"?: string;
};

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerAttributes;
    }
  }
}

export default function RoomViewAR() {
  const viewerRef = useRef<ModelViewerElement>(null);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState("Loading model…");

  useEffect(() => {
    let cancelled = false;

    import("@google/model-viewer/dist/model-viewer.min.js")
      .then(() => customElements.whenDefined("model-viewer"))
      .then(() => {
        if (!cancelled) setReady(true);
      })
      .catch(() => {
        if (!cancelled) setStatus("Could not load model-viewer.");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!ready || !viewer) return;

    const onLoad = () => setStatus("Aim at a wall to place this piece.");
    const onError = () => setStatus("The model failed to load.");

    viewer.addEventListener("load", onLoad);
    viewer.addEventListener("error", onError);
    if (viewer.loaded) onLoad();

    return () => {
      viewer.removeEventListener("load", onLoad);
      viewer.removeEventListener("error", onError);
    };
  }, [ready]);

  async function placeOnWall() {
    const viewer = viewerRef.current;
    if (!viewer) return;
  
    if (!viewer.canActivateAR) {
      setStatus(
        "AR is unavailable. Try Chrome on an ARCore-supported Android device."
      );
      return;
    }
  
    try {
      setStatus("Opening augmented reality...");
      await viewer.activateAR();
    } catch (error) {
      console.error("AR activation failed:", error);
      setStatus("Could not start AR. Please check your device compatibility.");
    }
  }

  return (
    <main
      style={{
        position: "fixed",
        inset: 0,
        background: "#211810",
        color: "white",
      }}
    >
      {ready ? (
        <model-viewer
        ref={viewerRef}
        src={MODEL_SRC}
        alt="Kaaliva wall clock"
        ar
        ar-modes="scene-viewer webxr quick-look"
        ar-placement="wall"
        ar-scale="fixed"
        camera-controls
        touch-action="pan-y"
        shadow-intensity="1"
        environment-image="neutral"
        style={{
          width: "100%",
          height: "100%",
          background: "#211810",
        }}
      />
      ) : null}

      <div
        style={{
          position: "absolute",
          top: 25,
          left: 16,
          right: 16,
          textAlign: "center",
          pointerEvents: "none",
        }}
      >
        <h1>Kaaliva RoomView</h1>
        <p>{status}</p>
      </div>

      <button
        onClick={placeOnWall}
        disabled={!ready}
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
          cursor: ready ? "pointer" : "default",
          opacity: ready ? 1 : 0.6,
        }}
      >
        Place on wall
      </button>
    </main>
  );
}
//made a comment