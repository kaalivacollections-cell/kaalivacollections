
"use client";

import dynamic from "next/dynamic";

const RoomViewAR = dynamic(() => import("./RoomViewAR"), {
  ssr: false,
  loading: () => <p style={{ color: "white" }}>Loading RoomView...</p>,
});

export default function RoomViewPage() {
  return <RoomViewAR />;
}
