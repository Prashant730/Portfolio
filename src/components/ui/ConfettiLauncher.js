import confetti from "canvas-confetti";

export const launchConfetti = () => {
  // Burst 1: Left angle
  confetti({
    particleCount: 50,
    angle: 60,
    spread: 55,
    origin: { x: 0, y: 0.8 },
    colors: ["#ff3b69", "#00f0ff", "#8b5cf6", "#10b981", "#fbbf24"]
  });

  // Burst 2: Right angle
  confetti({
    particleCount: 50,
    angle: 120,
    spread: 55,
    origin: { x: 1, y: 0.8 },
    colors: ["#ff3b69", "#00f0ff", "#8b5cf6", "#10b981", "#fbbf24"]
  });

  // Center star burst
  setTimeout(() => {
    confetti({
      particleCount: 70,
      spread: 100,
      origin: { y: 0.6 },
      colors: ["#ff3b69", "#ff758c", "#00f0ff", "#ffffff"]
    });
  }, 180);
};
