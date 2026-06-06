import React, { useEffect, useState } from "react";

interface HeartItem {
  id: string;
  x: number;
  y: number;
  size: number;
  rotation: number;
  drift: number;
}

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<HeartItem[]>([]);

  // Periodically generate a random ambient heart rising from the bottom safely
  useEffect(() => {
    const interval = setInterval(() => {
      const id = Math.random().toString();
      const newHeart: HeartItem = {
        id,
        x: Math.random() * 90 + 5, // random percentage layout
        y: 100, // starts at bottom
        size: Math.random() * 16 + 12, // 12px to 28px
        rotation: Math.random() * 60 - 30, // random tilt
        drift: Math.random() * 40 - 20, // drift left or right
      };
      setHearts((prev) => [...prev.slice(-30), newHeart]); // Keep at most 30 to stay highly performant
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  // Handle click on body to generate a heart burst where the user clicks
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      // Don't spawn if clicking interactive inputs or buttons to prevent UI disruption
      const target = e.target as HTMLElement;
      if (
        target.tagName === "BUTTON" || 
        target.tagName === "INPUT" || 
        target.tagName === "TEXTAREA" ||
        target.closest("button") ||
        target.closest("a")
      ) {
        return;
      }

      // Convert coordinates to percentages of the screen
      const xPercent = (e.clientX / window.innerWidth) * 100;
      const yPercent = (e.clientY / window.innerHeight) * 100;

      // Spawn 3 hearts around the click location
      const newHearts: HeartItem[] = Array.from({ length: 3 }).map((_, idx) => ({
        id: `click-${Date.now()}-${idx}-${Math.random()}`,
        x: xPercent + (Math.random() * 6 - 3),
        y: yPercent + (Math.random() * 4 - 2),
        size: Math.random() * 20 + 16,
        rotation: Math.random() * 80 - 40,
        drift: Math.random() * 60 - 30,
      }));

      setHearts((prev) => [...prev.slice(-40), ...newHearts]);
    };

    window.addEventListener("click", handleGlobalClick);
    return () => window.removeEventListener("click", handleGlobalClick);
  }, []);

  // Clean stale hearts that have floated away
  useEffect(() => {
    const interval = setTimeout(() => {
      // Hearts last roughly 4 seconds under the CSS animations
      setHearts((prev) => prev.filter((h) => !h.id.startsWith("click-") || Date.now() - Number(h.id.split("-")[1]) < 4000));
    }, 3000);
    return () => clearTimeout(interval);
  }, [hearts]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-20">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute text-hamster-pink select-none transition-all duration-1000 ease-linear animate-float opacity-0 pointer-events-none"
          style={{
            left: `${heart.x}%`,
            top: `${heart.y}%`,
            fontSize: `${heart.size}px`,
            transform: `rotate(${heart.rotation}deg)`,
            "--drift": `${heart.drift}px`,
            animation: "floatUp 4s forwards cubic-bezier(0.1, 0.8, 0.3, 1)",
          } as React.CSSProperties}
        >
          ❤️
        </div>
      ))}
      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0) rotate(var(--drift) / 4) scale(0.6);
            opacity: 0;
          }
          10% {
            opacity: 0.85;
            transform: translateY(-20px) scale(1.1);
          }
          100% {
            transform: translateY(-120vh) translateX(var(--drift)) rotate(calc(var(--drift) * 2deg)) scale(0.7);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
