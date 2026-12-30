import React from "react";

export default function HaikeiDivider({
  type = "wave1",
  color = "#ff3b69",
  secondaryColor = "#00f0ff",
  flip = false,
  className = ""
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none ${
        flip ? "rotate-180" : ""
      } ${className}`}
    >
      {type === "wave1" && (
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-12 md:h-20 lg:h-24 block preserve-3d"
        >
          <path
            d="M0,32L48,48C96,64,192,96,288,96C384,96,480,64,576,48C672,32,768,32,864,48C960,64,1056,96,1152,90.7C1248,85,1344,43,1392,21.3L1440,0L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            fill="url(#haikei-grad-1)"
            fillOpacity="0.15"
          />
          <path
            d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,53.3C672,53,768,75,864,80C960,85,1056,75,1152,64C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            fill="url(#haikei-grad-2)"
            fillOpacity="0.08"
          />
          <defs>
            <linearGradient id="haikei-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={color} />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor={secondaryColor} />
            </linearGradient>
            <linearGradient id="haikei-grad-2" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor={secondaryColor} />
              <stop offset="100%" stopColor={color} />
            </linearGradient>
          </defs>
        </svg>
      )}

      {type === "curve" && (
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-10 md:h-16 block"
        >
          <path
            d="M0,40 C320,80 420,0 720,40 C1020,80 1120,0 1440,40 L1440,80 L0,80 Z"
            fill="url(#haikei-curve-grad)"
            fillOpacity="0.12"
          />
          <defs>
            <linearGradient id="haikei-curve-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={color} />
              <stop offset="100%" stopColor={secondaryColor} />
            </linearGradient>
          </defs>
        </svg>
      )}
    </div>
  );
}
