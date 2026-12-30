import React, { useState, useEffect } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=~<>{}[]|;:,.<>?/";

export default function DecryptedText({
  text,
  speed = 35,
  maxIterations = 10,
  sequential = true,
  className = "",
  parentClassName = ""
}) {
  const [displayText, setDisplayText] = useState(text);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    let interval;
    let iteration = 0;

    const runDecryption = () => {
      interval = setInterval(() => {
        setDisplayText((prev) =>
          text
            .split("")
            .map((char, index) => {
              if (char === " ") return " ";
              if (sequential) {
                if (index < iteration) return text[index];
                return CHARS[Math.floor(Math.random() * CHARS.length)];
              } else {
                if (iteration >= maxIterations) return text[index];
                return CHARS[Math.floor(Math.random() * CHARS.length)];
              }
            })
            .join("")
        );

        if (sequential) {
          iteration += 1 / 2;
          if (iteration >= text.length) {
            clearInterval(interval);
            setDisplayText(text);
          }
        } else {
          iteration++;
          if (iteration >= maxIterations) {
            clearInterval(interval);
            setDisplayText(text);
          }
        }
      }, speed);
    };

    runDecryption();

    return () => clearInterval(interval);
  }, [text, speed, maxIterations, sequential, isHovered]);

  return (
    <span
      className={`inline-block font-mono tracking-tight cursor-default ${parentClassName}`}
      onMouseEnter={() => setIsHovered((prev) => !prev)}
    >
      <span className={className}>{displayText}</span>
    </span>
  );
}
