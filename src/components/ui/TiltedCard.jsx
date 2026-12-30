import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

export default function TiltedCard({
  children,
  className = "",
  maxTilt = 12,
  glare = true
}) {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });
  const [glareOpacity, setGlareOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const rX = ((mouseY / height) - 0.5) * -maxTilt * 2;
    const rY = ((mouseX / width) - 0.5) * maxTilt * 2;

    setRotateX(rX);
    setRotateY(rY);

    if (glare) {
      setGlarePosition({
        x: (mouseX / width) * 100,
        y: (mouseY / height) * 100
      });
      setGlareOpacity(0.4);
    }
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlareOpacity(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX,
        rotateY
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 25
      }}
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000
      }}
      className={`relative rounded-2xl ${className}`}
    >
      <div style={{ transform: "translateZ(20px)" }} className="relative z-10">
        {children}
      </div>

      {glare && (
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 z-20"
          style={{
            opacity: glareOpacity,
            background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 60%)`
          }}
        />
      )}
    </motion.div>
  );
}
