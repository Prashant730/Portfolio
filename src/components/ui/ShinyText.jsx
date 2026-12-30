import React from "react";

export default function ShinyText({
  text,
  disabled = false,
  speed = 3,
  className = ""
}) {
  const animationDuration = `${speed}s`;

  return (
    <span
      className={`inline-block bg-clip-text text-transparent ${
        disabled
          ? "text-slate-300"
          : "bg-[linear-gradient(110deg,#93c5fd,45%,#ffffff,55%,#93c5fd)] bg-[length:250%_100%]"
      } ${className}`}
      style={{
        animation: disabled ? "none" : `shine ${animationDuration} linear infinite`,
        WebkitBackgroundClip: "text"
      }}
    >
      <style>{`
        @keyframes shine {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
      {text}
    </span>
  );
}
