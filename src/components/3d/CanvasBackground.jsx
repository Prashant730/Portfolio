import React from "react";
import Topography from "../ui/Topography";

export default function CanvasBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* React Bits Topography Ambient WebGL Background */}
      <div className="absolute inset-0 pointer-events-auto opacity-45">
        <Topography
          lowColor="#ff3b69"
          midColor="#8b5cf6"
          highColor="#00f0ff"
          speed={0.25}
          morphAmount={2.8}
          morphSpeed={0.04}
          bands={2.2}
          thickness={0.012}
          scale={1.1}
          pixelSize={1.0}
          glow={0.55}
          colorMode="elevation"
          contrast={2.8}
          brightness={1.0}
          fillBands={false}
          opacity={0.7}
          grain={true}
          grainIntensity={0.04}
          mouseInteraction={true}
          mouseRadius={0.35}
          mouseStrength={0.4}
        />
      </div>

      {/* Subtle radial gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#06080e]/40 via-transparent to-[#06080e]/70 pointer-events-none" />
    </div>
  );
}
