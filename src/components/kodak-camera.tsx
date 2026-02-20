"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function KodakCamera({ className }: { className?: string }) {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animationId: number;
    let t = 0;
    const scene = sceneRef.current;
    if (!scene) return;

    function animate() {
      t += 0.008;
      if (scene) {
        const swivel = Math.sin(t) * 30;
        const tilt = -12 + Math.sin(t * 0.7) * 4;
        const float = Math.sin(t * 1.3) * 4;
        scene.style.transform = `rotateX(${tilt}deg) rotateY(${swivel}deg) translateY(${float}px)`;
      }
      animationId = requestAnimationFrame(animate);
    }
    animate();
    return () => cancelAnimationFrame(animationId);
  }, []);

  const W = 280;
  const H = 148;
  const D = 58;

  return (
    <div className={`${className ?? ""} flex items-center justify-center`}>
      <div
        style={{ perspective: "1100px", perspectiveOrigin: "50% 42%" }}
        className="flex items-center justify-center"
      >
        <div
          ref={sceneRef}
          className="relative"
          style={{
            transformStyle: "preserve-3d",
            transform: "rotateX(-12deg) rotateY(0deg)",
            width: `${W}px`,
            height: `${H}px`,
          }}
        >
          {/* Front face - actual camera photo */}
          <div
            className="absolute overflow-hidden rounded-[3px]"
            style={{
              width: `${W}px`,
              height: `${H}px`,
              transform: `translateZ(${D / 2}px)`,
              backfaceVisibility: "hidden",
            }}
          >
            <Image
              src="/kodak-charmera.png"
              alt="Kodak Charmera"
              width={800}
              height={600}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ transform: "scale(1.35)" }}
              priority
            />
          </div>

          {/* Back face - yellow with subtle detail */}
          <div
            className="absolute"
            style={{
              width: `${W}px`,
              height: `${H}px`,
              transform: `translateZ(${-D / 2}px) rotateY(180deg)`,
              background: "linear-gradient(160deg, #E8AD00, #D49E00)",
              borderRadius: "3px",
              backfaceVisibility: "hidden",
            }}
          >
            <div
              className="absolute"
              style={{
                width: "55%",
                height: "78%",
                background: "#D09500",
                border: "1px solid rgba(0,0,0,0.08)",
                borderRadius: "2px",
                top: "11%",
                left: "22%",
              }}
            />
            <div
              className="absolute rounded-sm"
              style={{
                width: "14px",
                height: "10px",
                background: "#1a1a2a",
                border: "1px solid #333",
                top: "14%",
                left: "8%",
              }}
            />
          </div>

          {/* Top face */}
          <div
            className="absolute"
            style={{
              width: `${W}px`,
              height: `${D}px`,
              transform: `rotateX(90deg) translateZ(0px)`,
              transformOrigin: "center top",
              background: "linear-gradient(180deg, #EDBA00, #E0AE00)",
              borderRadius: "3px 3px 0 0",
            }}
          >
            {/* Shutter button */}
            <div
              className="absolute rounded-full"
              style={{
                width: "12px",
                height: "12px",
                background: "linear-gradient(135deg, #ccc, #888)",
                border: "2px solid #999",
                top: `${D / 2 - 6}px`,
                left: "48%",
                boxShadow: "0 1px 2px rgba(0,0,0,0.3)",
              }}
            />
            {/* Film advance */}
            <div
              className="absolute rounded-full"
              style={{
                width: "22px",
                height: "22px",
                background: "radial-gradient(circle, #555, #3a3a3a)",
                border: "2px solid #4a4a4a",
                top: `${D / 2 - 11}px`,
                right: "12%",
              }}
            />
            {/* Second button */}
            <div
              className="absolute rounded-full"
              style={{
                width: "10px",
                height: "10px",
                background: "linear-gradient(135deg, #bbb, #777)",
                border: "1.5px solid #888",
                top: `${D / 2 - 5}px`,
                left: "38%",
              }}
            />
          </div>

          {/* Bottom face */}
          <div
            className="absolute"
            style={{
              width: `${W}px`,
              height: `${D}px`,
              transform: `rotateX(-90deg) translateZ(${H}px)`,
              transformOrigin: "center top",
              background: "#C89B00",
              borderRadius: "0 0 3px 3px",
            }}
          />

          {/* Right face */}
          <div
            className="absolute"
            style={{
              width: `${D}px`,
              height: `${H}px`,
              transform: `rotateY(90deg) translateZ(${W}px)`,
              transformOrigin: "left center",
              background: "linear-gradient(180deg, #EDBA00, #D9A500)",
              borderRadius: "0 3px 3px 0",
            }}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="absolute"
                style={{
                  width: "60%",
                  height: "1.5px",
                  background: "rgba(0,0,0,0.06)",
                  top: `${35 + i * 10}%`,
                  left: "20%",
                  borderRadius: "1px",
                }}
              />
            ))}
          </div>

          {/* Left face */}
          <div
            className="absolute"
            style={{
              width: `${D}px`,
              height: `${H}px`,
              transform: `rotateY(-90deg) translateZ(0px)`,
              transformOrigin: "left center",
              background: "linear-gradient(180deg, #EDBA00, #D9A500)",
              borderRadius: "3px 0 0 3px",
            }}
          >
            {/* Yellow flash bump */}
            <div
              className="absolute"
              style={{
                width: "18px",
                height: "8px",
                background: "#F5C400",
                border: "1px solid rgba(0,0,0,0.06)",
                borderRadius: "2px",
                top: "10%",
                left: "50%",
                transform: "translateX(-50%)",
              }}
            />
          </div>

          {/* Shadow underneath */}
          <div
            className="absolute"
            style={{
              width: `${W * 0.85}px`,
              height: `${D * 0.8}px`,
              transform: `rotateX(-90deg) translateZ(${H + 20}px)`,
              transformOrigin: "center top",
              background: "radial-gradient(ellipse, rgba(0,0,0,0.3) 0%, transparent 70%)",
              left: `${W * 0.075}px`,
              filter: "blur(10px)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
